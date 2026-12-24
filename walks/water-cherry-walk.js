"use strict";
// First-person walk through the reconstructed house. The floor heights come from a
// grid measured off the model, so walls, posts, furniture and water stop the visitor.
(async () => {
  const $ = id => document.getElementById(id);
  const NX = 712, NZ = 475, CELL = .08, X0 = -27, Z0 = -18, NONE = -32768, EYE = 1.6;
  const canvas = $("stage"), stops = window.stops;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let floors;
  async function openNav() {
    const response = await fetch("water-cherry-nav.bin?v=1");
    const buffer = await new Response(response.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
    const all = new Int16Array(buffer);
    floors = [all.subarray(0, NX*NZ), all.subarray(NX*NZ)];
  }
  const plan = new Image();
  plan.src = "water-cherry-plan.webp";

  const me = {x:0, y:0, z:0, a:0, e:0, up:0};
  const height = (x, z, up = me.up) => {
    const i = Math.floor((x-X0)/CELL), j = Math.floor((z-Z0)/CELL);
    if (i < 0 || j < 0 || i >= NX || j >= NZ) return null;
    const v = floors[up][j*NX+i];
    return v === NONE ? null : v/100;
  };
  function settle(x, z, up) {
    // Start from the closest open cell to the requested place.
    for (let r = 0; r < 3; r += .08) for (let k = 0; k < 16; k++) {
      const u = x + r*Math.cos(k*Math.PI/8), v = z + r*Math.sin(k*Math.PI/8);
      if (height(u, v, up) !== null) return [u, v];
    }
    return [x, z];
  }
  function step(dx, dz) {
    // Small sub-steps keep thin screens solid. Slide along whatever is hit.
    const n = Math.ceil(Math.hypot(dx, dz)/.05);
    for (let k = 0; k < n; k++) {
      const now = height(me.x, me.z) ?? me.floor;
      const free = (x, z) => { const h = height(x, z); return h !== null && Math.abs(h-now) < .36; };
      const u = dx/n, v = dz/n;
      if (free(me.x+u, me.z+v)) { me.x += u; me.z += v; }
      else if (free(me.x+u, me.z)) me.x += u;
      else if (free(me.x, me.z+v)) me.z += v;
      else break;
    }
    me.floor = height(me.x, me.z) ?? me.floor;
  }

  const LIGHTS = [["Morning", 9.9], ["Late sun", 17.3], ["Dusk", 19.55], ["Night", 20.8]];
  let light = 0, house, dirty = true, time = 0, last = 0, still = 0, stop = -1, tour = 0;
  let jump = null;
  const keys = new Set();
  const stick = {x:0, y:0, id:null};

  function setLight(n) {
    light = (n+LIGHTS.length)%LIGHTS.length;
    house.light(LIGHTS[light][1]);
    $("sunName").textContent = LIGHTS[light][0];
    dirty = true;
  }
  function place(s) {
    me.up = s.up || 0;
    [me.x, me.z] = settle(s.x, s.z, me.up);
    me.floor = height(me.x, me.z) ?? 0;
    me.y = me.floor;
    me.a = s.a; me.e = s.e || 0;
    dirty = true;
  }
  function travel(where) {
    if (jump) return;
    jump = true;
    $("fade").classList.add("on");
    setTimeout(() => {
      place(where);
      requestAnimationFrame(() => requestAnimationFrame(() => { $("fade").classList.remove("on"); jump = null; }));
    }, calm ? 0 : 290);
  }
  function visit(n) {
    tour = n;
    travel(stops[n]);
  }

  // The stair is steep and narrow, so visitors change floors at either end of it.
  const stair = [{x:-8.8, z:.3, a:.35, up:0}, {x:-9.4, z:1.9, a:Math.PI, up:1}];
  function nearby() {
    let best = -1, near = 3.1;
    stops.forEach((s, i) => {
      const d = Math.hypot(s.x-me.x, s.z-me.z);
      if ((s.up || 0) === me.up && d < near) { near = d; best = i; }
    });
    if (best !== stop) {
      stop = best;
      $("story").hidden = stop < 0;
      if (stop >= 0) {
        $("speaker").textContent = stops[stop].name;
        $("words").textContent = stops[stop].text;
        tour = stop;
      }
      $("place").textContent = stop >= 0 ? stops[stop].name : me.up ? "Upper floor" : "Ground floor";
    }
    const foot = stair[me.up];
    const climb = Math.hypot(foot.x-me.x, foot.z-me.z) < 2;
    $("action").hidden = !climb;
    if (climb) $("action").textContent = me.up ? "E  Go downstairs" : "E  Go upstairs";
    $("next").textContent = "Next: " + stops[(tour+1)%stops.length].name + " →";
  }
  const climb = () => { if (!$("action").hidden) travel(stair[1-me.up]); };

  function drawPlan(target, span) {
    if (!plan.complete || !plan.naturalWidth) return;
    const pen = target.getContext("2d"), W = target.width, H = target.height;
    const px = (me.x-X0)/57, pz = (me.z-Z0)/38;
    pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.fillStyle = "#eef0e9";
    pen.fillRect(0, 0, W, H);
    let scale, ox, oy;
    if (span) { scale = W/span; ox = W/2-px*57*scale; oy = H/2-pz*38*scale; }
    else { scale = Math.min(W/57, H/38); ox = (W-57*scale)/2; oy = (H-38*scale)/2; }
    pen.drawImage(plan, ox, oy, 57*scale, 38*scale);
    if (!span) stops.forEach((s, i) => {
      const x = ox+(s.x-X0)*scale, y = oy+(s.z-Z0)*scale;
      pen.beginPath(); pen.arc(x, y, 17, 0, 7); pen.fillStyle = i === stop ? "#115452" : "#ddf5a4"; pen.fill();
      pen.fillStyle = i === stop ? "#fff" : "#093f42"; pen.font = "600 18px Helvetica Neue,Arial"; pen.textAlign = "center"; pen.textBaseline = "middle"; pen.fillText(i+1, x, y+1);
    });
    pen.translate(ox+px*57*scale, oy+pz*38*scale);
    pen.rotate(-me.a);
    pen.beginPath(); pen.moveTo(0, -15); pen.lineTo(10, 12); pen.lineTo(0, 7); pen.lineTo(-10, 12); pen.closePath();
    pen.fillStyle = "#093f42"; pen.strokeStyle = "#fff"; pen.lineWidth = 3; pen.stroke(); pen.fill();
  }

  function openPanel(sheet) {
    keys.clear();
    $("atlas").hidden = !!sheet;
    $("sheet").hidden = !sheet;
    $("title").textContent = sheet ? sheet.cap : "Places";
    if (sheet) { $("plate").src = sheet.sheet; $("plate").alt = sheet.cap; $("plate").className = ""; }
    else {
      $("places").replaceChildren(...stops.map((s, i) => {
        const button = document.createElement("button");
        button.innerHTML = "<i>"+(i+1)+"</i><b></b>";
        button.querySelector("b").textContent = s.name;
        button.classList.toggle("current", i === stop);
        button.onclick = () => { $("panel").close(); visit(i); };
        return button;
      }));
      drawPlan($("map"), 0);
    }
    $("panel").showModal();
  }
  $("tour").onclick = $("mapBtn").onclick = () => openPanel();
  $("drawing").onclick = () => openPanel(stops[stop]);
  $("plate").onclick = () => $("plate").classList.toggle("large");
  $("close").onclick = () => $("panel").close();
  $("panel").addEventListener("close", () => canvas.focus({preventScroll:true}));
  $("next").onclick = () => visit((tour+1)%stops.length);
  $("action").onclick = climb;
  $("sun").onclick = () => setLight(light+1);
  $("expand").hidden = !document.fullscreenEnabled;
  $("expand").onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();

  const moves = {KeyW:"f", ArrowUp:"f", KeyS:"b", ArrowDown:"b", KeyA:"l", KeyD:"r", ArrowLeft:"tl", ArrowRight:"tr", ShiftLeft:"run", ShiftRight:"run"};
  addEventListener("keydown", event => {
    if ($("panel").open || event.metaKey || event.ctrlKey || event.altKey) return;
    if (moves[event.code]) { keys.add(moves[event.code]); event.preventDefault(); return; }
    if (event.repeat) return;
    if (event.code === "KeyM") openPanel();
    if (event.code === "KeyN") setLight(light+1);
    if (event.code === "KeyE") climb();
  });
  addEventListener("keyup", event => keys.delete(moves[event.code]));
  addEventListener("blur", () => keys.clear());
  let look = null;
  canvas.addEventListener("pointerdown", event => {
    look = {id:event.pointerId, x:event.clientX, y:event.clientY};
    canvas.setPointerCapture(event.pointerId);
    canvas.focus({preventScroll:true});
  });
  canvas.addEventListener("pointermove", event => {
    if (look?.id !== event.pointerId) return;
    const k = event.pointerType === "touch" ? .0052 : .0036;
    me.a += (event.clientX-look.x)*k;
    me.e = Math.max(-1.1, Math.min(1.15, me.e+(event.clientY-look.y)*k));
    look.x = event.clientX; look.y = event.clientY;
    dirty = true;
  });
  for (const name of ["pointerup", "pointercancel"]) canvas.addEventListener(name, () => { look = null; });
  const pad = $("joystick"), knob = pad.firstElementChild;
  const tilt = event => {
    const r = pad.getBoundingClientRect();
    let x = (event.clientX-r.x)/r.width*2-1, y = (event.clientY-r.y)/r.height*2-1;
    const d = Math.max(1, Math.hypot(x, y));
    stick.x = x/d; stick.y = y/d;
    knob.style.transform = "translate("+stick.x*26+"px,"+stick.y*26+"px)";
  };
  pad.addEventListener("pointerdown", event => { stick.id = event.pointerId; pad.setPointerCapture(event.pointerId); tilt(event); });
  pad.addEventListener("pointermove", event => { if (stick.id === event.pointerId) tilt(event); });
  for (const name of ["pointerup", "pointercancel"]) pad.addEventListener(name, () => { stick.id = null; stick.x = stick.y = 0; knob.style.transform = ""; });
  addEventListener("resize", () => { house?.resize(); dirty = true; });

  try {
    [house] = await Promise.all([window.openHouse(canvas), openNav(), plan.decode().catch(() => {})]);
    setLight(0);
    place(stops[0]);
    nearby();
  } catch (error) {
    console.error(error);
    $("status").textContent = "The walkthrough could not start. Enable WebGL 2 or open the drawings instead.";
    return;
  }

  function view(moving) {
    const portrait = innerHeight > innerWidth;
    const lens = Math.tan((portrait ? 72 : 56)*Math.PI/360);
    const ce = Math.cos(me.e), eye = me.y+EYE;
    // The scene camera orbits a point nine metres away. Put that point ahead of the eye.
    house.draw({x:me.x-9*Math.sin(me.a)*ce, y:eye+9*Math.sin(-me.e)*1, z:me.z-9*Math.cos(me.a)*ce,
      a:me.a, e:me.e, s:18*lens, lens:1}, time, dirty, moving, time);
  }
  let shown = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    const dt = Math.min(.06, (now-last)/1000);
    if (dt < .011) return;
    last = now;
    time += dt;
    let f = (keys.has("f")?1:0)-(keys.has("b")?1:0)-stick.y, r = (keys.has("r")?1:0)-(keys.has("l")?1:0)+stick.x;
    const turn = (keys.has("tl")?1:0)-(keys.has("tr")?1:0);
    if (turn) { me.a += turn*dt*1.5; dirty = true; }
    const size = Math.hypot(f, r);
    if (size > .08 && !$("panel").open) {
      const speed = (keys.has("run") ? 4.6 : 2.3)*dt*Math.min(1, size)/size;
      const s = Math.sin(me.a), c = Math.cos(me.a);
      step((-s*f+c*r)*speed, (-c*f-s*r)*speed);
      dirty = true;
    }
    // Ease over steps and thresholds.
    const rise = me.floor-me.y;
    if (Math.abs(rise) > .001) { me.y += rise*Math.min(1, dt*9); dirty = true; }
    still = dirty ? 0 : still+1;
    view(still < 6);
    dirty = false;
    if (now-shown > 120) { shown = now; nearby(); drawPlan($("mini"), 22); }
  }
  requestAnimationFrame(frame);
  $("load").hidden = true;
  canvas.focus({preventScroll:true});
  window.walkState = () => ({x:me.x, y:me.y, z:me.z, up:me.up, stop});
  window.walkTo = n => place(typeof n === "number" ? stops[n] : n);
})();
