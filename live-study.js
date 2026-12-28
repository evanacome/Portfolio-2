"use strict";
// Limen's roof study, live on the page. It uses the full study's own drawing,
// so the two always match. It only draws while it is on screen.
(() => {
  const block = document.getElementById("live-study");
  if (!block) return;
  const find = s => block.querySelector(s);
  const stage = find(".live-stage"), canvas = find("canvas"), point = find(".live-point");
  const play = find(".live-play"), open = find(".live-open");
  const still = matchMedia("(prefers-reduced-motion:reduce)");
  const project = computationWorks.find(p => p.slug === "wave-station");
  const spec = {...assemblies["wave-station"], crop:[.97,-.1]};
  const start = spec.controls.map(c => c[3]), values = [...start];
  const LIMITS = {height:[20,140], crest:[14,86]};
  const clamp = (x,[a,b]) => Math.min(b, Math.max(a, x));
  let ready = false, near = false, moving = !still.matches, drag = null, tick = 0, last = 0, clock = 0;

  setStudyColor(block, project);

  function draw() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!ready || !w || !h) return;
    const pixel = Math.min(2, Math.max(1.4, devicePixelRatio), Math.sqrt(2600000 / (w * h)));
    const W = Math.round(w * pixel), H = Math.round(h * pixel);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const pose = processDrawing.draw(canvas, spec, {yaw:spec.view[0], pitch:spec.view[1], amount:0, zoom:1, dx:0, dy:0, values, playing:false}, w, h, false, -1);
    if (pose.grip) {
      point.hidden = false;
      point.style.left = pose.grip[0] + "px";
      point.style.top = pose.grip[1] + "px";
    }
    find(".live-curve").replaceChildren(studyKey(spec, 0, values));
    find(".live-values").textContent = "Height " + Math.round(values[0]) + "%   Crest " + Math.round(values[1]) + "%";
  }
  function frame(now) {
    tick = 0;
    if (!running()) return;
    if (now - last > 40) {
      clock += Math.min(80, now - (last || now));
      last = now;
      // Ease out of wherever the roof was left, then travel along the hall and back.
      const ease = Math.min(1, clock / 1600), t = clock / 9000 * 2 * Math.PI;
      const crest = 50 + 30 * Math.sin(t), height = 100 + 24 * Math.sin(t * .5);
      values[1] += (crest - values[1]) * (.04 + .5 * ease);
      values[0] += (height - values[0]) * (.04 + .5 * ease);
      draw();
    }
    tick = requestAnimationFrame(frame);
  }
  const running = () => ready && near && moving && drag === null && !document.hidden && !document.querySelector("dialog[open]");
  function wake() { last = 0; if (!tick && running()) tick = requestAnimationFrame(frame); }
  function setMoving(on) {
    moving = on;
    play.textContent = on ? "Pause" : "Play";
    play.setAttribute("aria-pressed", String(on));
    if (on) { clock = 0; wake(); }
  }
  setMoving(moving);

  play.onclick = () => setMoving(!moving);
  open.onclick = () => showAssembly(project, open);
  point.onpointerdown = event => {
    if (event.button || drag) return;
    event.preventDefault();
    point.focus({preventScroll:true});
    point.setPointerCapture(event.pointerId);
    setMoving(false);
    block.classList.add("tried");
    drag = {id:event.pointerId, x:event.clientX, y:event.clientY, height:values[0], crest:values[1]};
  };
  let queued = 0;
  function later() { queued ||= requestAnimationFrame(() => { queued = 0; draw(); }); }
  point.onpointermove = event => {
    if (!drag || drag.id !== event.pointerId) return;
    values[1] = clamp(drag.crest + (event.clientX - drag.x) / (stage.clientWidth * .55) * 100, LIMITS.crest);
    values[0] = clamp(drag.height + (drag.y - event.clientY) / (stage.clientHeight * .36) * 100, LIMITS.height);
    later();
  };
  point.onlostpointercapture = point.onpointercancel = () => { drag = null; };
  point.onkeydown = event => {
    const move = {ArrowLeft:[0,-1], ArrowRight:[0,1], ArrowUp:[1,0], ArrowDown:[-1,0]}[event.key];
    if (!move) return;
    event.preventDefault();
    setMoving(false);
    block.classList.add("tried");
    const step = event.shiftKey ? 10 : 3;
    values[0] = clamp(values[0] + move[0] * step, LIMITS.height);
    values[1] = clamp(values[1] + move[1] * step, LIMITS.crest);
    later();
  };

  async function prepare() {
    try { await loadViewer(); } catch { return; } // The still drawing stays in place.
    ready = true;
    draw();
    stage.classList.add("drawn");
    wake();
  }
  new IntersectionObserver(([entry], watch) => {
    if (!entry.isIntersecting) return;
    watch.disconnect();
    prepare();
  }, {rootMargin:"600px 0px"}).observe(block);
  new IntersectionObserver(([entry]) => { near = entry.isIntersecting; wake(); }, {threshold:.15}).observe(stage);
  new ResizeObserver(() => draw()).observe(stage);
  document.addEventListener("visibilitychange", wake);
  document.getElementById("axon")?.addEventListener("close", wake);
  still.addEventListener("change", () => { if (still.matches) setMoving(false); });
})();
