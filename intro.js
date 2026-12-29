"use strict";
// Opening film: the projects in motion, then the mark, then an arrow to the work.
// Plays once per visit. Open overview.html?intro=reel to see it again.
(() => {
  const root = document.documentElement, opening = document.querySelector(".opening");
  const strip = document.getElementById("triptych"), cue = document.querySelector(".scroll-cue");
  if (!cue || !strip) return;
  const settle = () => { root.classList.remove("reel-wait"); cue.classList.add("on"); };
  if (!root.classList.contains("reel-wait")) return settle();
  const box = strip.querySelectorAll(".view")[1];
  const INK = "#1c211e";
  const K = 8.6 / 720;                // Size of the mark in the last frame of the film
  const NS = "http://www.w3.org/2000/svg";
  const clamp = x => Math.min(1, Math.max(0, x)), mix = (a,b,t) => a + (b-a)*t;
  const ease = (a,b,x) => { x = clamp((x-a)/(b-a)); return x*x*(3-2*x); };
  const swift = x => x < .5 ? 4*x*x*x : 1 - (-2*x+2)**3/2;

  const film = document.createElement("video");
  film.className = "intro-film"; film.muted = film.playsInline = true; film.preload = "auto";
  film.setAttribute("muted",""); film.setAttribute("playsinline",""); film.setAttribute("aria-hidden","true");
  film.disablePictureInPicture = true; film.tabIndex = -1;
  const skip = document.createElement("button");
  skip.type = "button"; skip.className = "intro-skip"; skip.textContent = "Skip intro";
  let art = null, over = false, request = 0;

  function finish(quick) {
    if (over) return;
    over = true; cancelAnimationFrame(request); clearTimeout(late);
    art?.remove(); skip.remove(); settle();
    film.pause(); film.style.opacity = 0;
    setTimeout(() => film.remove(), quick ? 0 : 450);
    root.classList.remove("reel-on");
    for (const [target,type] of quits) target.removeEventListener(type, leave);
    try { sessionStorage.setItem("intro","seen"); } catch {}
  }
  const leave = () => finish(true);
  const quits = [[window,"wheel"],[window,"touchmove"],[window,"keydown"],[window,"resize"],[strip,"click"],[window,"popstate"]];
  for (const button of document.querySelectorAll(".opening .move")) quits.push([button,"click"]);
  for (const [target,type] of quits) target.addEventListener(type, leave, {passive:true});
  skip.onclick = leave;
  // A slow connection goes straight to the page.
  const late = setTimeout(() => { if (film.paused) finish(true); }, 6000);
  film.onerror = leave;
  film.onplaying = () => { clearTimeout(late); root.classList.remove("reel-wait"); root.classList.add("reel-on"); };
  film.onended = fly;
  // Phones show three narrow pictures, so the film takes the whole strip there.
  const wide = box.clientWidth / box.clientHeight < .72;
  film.classList.toggle("wide",wide);
  (wide ? strip : box).append(film); strip.after(skip);
  film.src = "assets/motion/intro.mp4?v=5";
  film.play().catch(leave);

  function fly() {
    if (over) return;
    if (!film.isConnected) return finish(true);
    const page = opening.getBoundingClientRect(), b = film.getBoundingClientRect(), c = cue.querySelector("svg").getBoundingClientRect();
    const W = page.width, H = page.height, u = Math.max(b.width,b.height) * K;
    const ox = b.left - page.left + b.width/2 - 32*u, oy = b.top - page.top + b.height/2 - 32*u;
    const P = (x,y) => [ox + x*u, oy + y*u];
    const land = [c.left - page.left + c.width/2, c.top - page.top + c.height/2], small = c.width/44;
    art = document.createElementNS(NS,"svg");
    art.setAttribute("class","intro-arrow"); art.setAttribute("viewBox",`0 0 ${W} ${H}`); art.setAttribute("aria-hidden","true");
    // A white edge keeps the arrow clear while it crosses the pictures.
    const [edge,line] = ["#fff",INK].map(color => {
      const path = art.appendChild(document.createElementNS(NS,"path"));
      path.setAttribute("fill","none"); path.setAttribute("stroke",color); return path;
    });
    let weight = 2.5*u, rim = 0;
    opening.append(art); skip.remove();

    // The route: out of the box to the right, round, back along the page and down into place.
    const tail = P(19,32), tip = P(47,32), y0 = tip[1], y1 = land[1];
    const right = Math.min(W - 26, Math.max(tip[0] + 60, W*.93)), r = Math.min((y1-y0)/2, right - tip[0] - 10, 150);
    const turn = Math.min(46, (y1-y0)*.22), base = y1 - turn, end = 9*small;
    const route = document.createElementNS(NS,"path");
    const q = Math.min(r, (base-y0)/2);
    route.setAttribute("d",`M${tail} L${right-q} ${y0} Q${right} ${y0} ${right} ${y0+q} L${right} ${base-q} Q${right} ${base} ${right-q} ${base} L${land[0]+turn} ${base} Q${land[0]} ${base} ${land[0]} ${base+turn} L${land[0]} ${land[1]+end}`);
    const length = route.getTotalLength(), start = tip[0]-tail[0];
    const fold = 620, travel = Math.min(1500, 900 + length*.32), total = fold + travel;
    const seg = (a,b) => `M${a[0].toFixed(2)} ${a[1].toFixed(2)}L${b[0].toFixed(2)} ${b[1].toFixed(2)}`;
    const lerp = (a,b,t) => [mix(a[0],b[0],t), mix(a[1],b[1],t)];
    const barb = (at,angle,size,spread,side) => [at[0] - size*Math.cos(angle + side*spread), at[1] - size*Math.sin(angle + side*spread)];
    const head = 11*u, spread = .72;
    let began = 0, freed = false;
    function frame(now) {
      if (over) return;
      if (!began) { began = now; film.style.objectPosition = "-9999px 0"; }   // the drawn strokes take over
      const t = now - began;
      let d = "";
      if (t < fold) {
        // The bars of the E close onto the dash. The legs of the A swing round to be its point.
        const e = ease(0,.72,t/fold), a = ease(.12,1,t/fold), mid = P(19,32);
        const top = [P(21,20),P(7,20)], low = [P(21,44),P(7,44)];
        const spine = mix(7,19,e), up = mix(20,32,e), down = mix(44,32,e), out = mix(21,20,e);
        if (e < .999) d += `M${P(out,up)}L${P(spine,up)}L${P(spine,down)}L${P(out,down)}`;
        d += seg(P(mix(7,19,e),32), P(mix(19,30,e),32));
        d += seg(P(mix(24,20,e),32), P(mix(37,47,a),32));
        const apex = lerp(P(48.5,20), tip, a), legL = 26.7*u, size = mix(legL,head,a);
        // The A points up; a quarter turn makes it point the way it is about to go.
        const angle = mix(-Math.PI/2, 0, a), open = mix(.363,spread,a);
        const f = .5*u*(1-a), n = [-Math.sin(angle)*f, Math.cos(angle)*f];
        const one = [apex[0]-n[0],apex[1]-n[1]], two = [apex[0]+n[0],apex[1]+n[1]];
        d += `M${barb(one,angle,size,open,1)}L${one}L${two}L${barb(two,angle,size,open,-1)}`;
        const bar = 1 - ease(0,.45,t/fold);
        if (bar > .01) d += seg(P(48.5-6.5*bar,mix(32,37,bar)), P(48.5+6.5*bar,mix(32,37,bar)));
        weight = 2.5*u;
      } else {
        const k = clamp((t-fold)/travel), s = mix(start, length, swift(k*.93+.07*k*k) ), g = ease(.35,1,k);
        const shaft = Math.min(s, mix(start,18*small,g) + 150*Math.sin(Math.PI*k)**2*Math.min(1,W/1100));
        const at = route.getPointAtLength(s), n = Math.max(2,Math.ceil(shaft/5));
        for (let i=0;i<=n;i++) { const p = route.getPointAtLength(s - shaft*(1-i/n)); d += (i?"L":"M") + p.x.toFixed(2) + " " + p.y.toFixed(2); }
        const back = route.getPointAtLength(Math.max(0,s-3)), angle = Math.atan2(at.y-back.y, at.x-back.x), size = mix(head,9.9*small,g);
        const tipAt = [at.x,at.y];
        d += `M${barb(tipAt,angle,size,mix(spread,Math.PI/4,g),1)}L${tipAt}L${barb(tipAt,angle,size,mix(spread,Math.PI/4,g),-1)}`;
        weight = mix(2.5*u,1.6*small,ease(.1,.95,k)); rim = 5*Math.min(1,k*12)*(1-ease(.7,.9,k));
        if (!freed && s - shaft > b.width*.3) { freed = true; film.style.opacity = 0; }
        if (k > .8) cue.classList.add("near");
      }
      line.setAttribute("d",d); edge.setAttribute("d",rim ? d : "");
      line.setAttribute("stroke-width",weight); edge.setAttribute("stroke-width",weight + rim);
      if (t >= total) return finish(false);
      request = requestAnimationFrame(frame);
    }
    request = requestAnimationFrame(frame);
  }
})();
