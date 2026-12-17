// The six complete circles in the original Velare sheet are the movable handles.
// This is an interactive interpretation of the drawing. No Rhino file is modified.
(() => {
  const svg = document.querySelector(".cover-drawing");
  const dialog = document.createElement("dialog");
  dialog.id = "velare-study";
  dialog.setAttribute("aria-labelledby", "velare-heading");
  dialog.innerHTML = `
    <div class="signature-head">
      <h2 id="velare-heading">Velare</h2>
      <span>Façade study</span>
      <button type="button" class="close" aria-label="Close façade study" autofocus></button>
    </div>
    <div class="signature-body">
      <div class="signature-stage">
        <div class="signature-paper" role="group" aria-label="Façade drawing with six movable points">
          <canvas aria-hidden="true"></canvas>
        </div>
      </div>
      <div class="signature-tools">
        <p class="velare-caption">Where the fins part like a curtain, people on Tryon Street can see into the theatre.</p>
        <p id="velare-help">Drag a point, tap it and then tap a new position, or use the arrow keys.</p>
        <div class="signature-ranges">
          <label>Density <output for="fin-count"></output><input type="range" id="fin-count" min="30" max="160" step="5" value="100"></label>
          <label>Aperture <output for="fin-gap"></output><input type="range" id="fin-gap" min="45" max="175" step="5" value="100"></label>
          <label>Influence <output for="fin-reach"></output><input type="range" id="fin-reach" min="40" max="180" step="5" value="100"></label>
        </div>
        <div class="signature-links">
          <button type="button" class="restore">Restore original</button>
          <a href="project.html?work=velare&amp;page=4">View project</a>
        </div>
      </div>
    </div>`;
  document.body.append(dialog);
  const paper = dialog.querySelector(".signature-paper");
  const canvas = paper.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const sliders = [...dialog.querySelectorAll("input")];
  const W = 1584, H = 1224;
  const nodes = [];
  let curves, frame, drag, active = -1;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo,v));

  // Strokes and construction lines come from the same registered vectors as
  // the slowly animated background. Subdivide long cubic spans so that a local
  // displacement also affects the middle of a fin, not just the endpoints.
  function sample(path, subdivideLines) {
    const d = path.getAttribute("d");
    const commands = d.match(/[MLC][^MLCZ]+/g);
    const points = [];
    let x, y;
    for (const command of commands) {
      const c = command.slice(1).trim().split(/\s+/).map(Number);
      if (command[0] !== "C") {
        if (subdivideLines && command[0] === "L") {
          const n = Math.ceil(Math.hypot(c[0]-x,c[1]-y)/12);
          for (let j=1;j<n;j++) points.push(x+(c[0]-x)*j/n,y+(c[1]-y)*j/n);
        }
        [x,y] = c;
        points.push(x,y);
        continue;
      }
      for (let i=0; i<c.length; i+=6) {
        const [a,b,p,q,u,v] = c.slice(i,i+6);
        const count = Math.max(3, Math.ceil((Math.hypot(a-x,b-y)+Math.hypot(p-a,q-b)+Math.hypot(u-p,v-q))/12));
        for (let j=1;j<=count;j++) {
          const t=j/count, s=1-t;
          points.push(s*s*s*x+3*s*s*t*a+3*s*t*t*p+t*t*t*u,
                      s*s*s*y+3*s*s*t*b+3*s*t*t*q+t*t*t*v);
        }
        x=u; y=v;
      }
    }
    return {d, points, original:new Path2D(d)};
  }

  // The signature and the assembly sequence use one copy of the same drawing.
  let sheet;
  window.velareCurves = () => sheet ??= {
    folds:[...svg.querySelectorAll(".folds path")].map(p=>sample(p,true)),
    guides:[...svg.querySelectorAll(".guides path")].map(p=>sample(p,true))
  };
  function initialize() {
    const {folds,guides} = window.velareCurves();
    for (const curve of guides) {
      if (!curve.d.endsWith("Z")) continue;
      const xs = curve.points.filter((_, i) => i % 2 === 0);
      const x0 = (Math.min(...xs)+Math.max(...xs))/2, y0=curve.points[1];
      if (y0<50 || y0>H-50) continue;
      const handle = document.createElement("button");
      handle.type = "button";
      handle.className = "signature-point";
      const i = nodes.length;
      handle.setAttribute("aria-label", "Move point " + (i+1));
      handle.setAttribute("aria-describedby","velare-help");
      handle.setAttribute("aria-pressed","false");
      paper.append(handle);
      const node = {x0,y0,x:x0,y:y0,handle};
      nodes.push(node);
      curve.node = node;
      handle.addEventListener("keydown", e => {
        const shift = {ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowDown:[0,1], ArrowUp:[0,-1]}[e.key];
        if (!shift) return;
        e.preventDefault();
        select(i);
        const step = e.shiftKey ? 35 : 9;
        move(node,node.x+shift[0]*step,node.y+shift[1]*step);
      });
      handle.addEventListener("click", e => { if (e.detail === 0) select(active===i ? -1 : i); });
    }
    curves = {folds,guides};
  }
  function select(i) {
    active = i;
    nodes.forEach((p,j)=>p.handle.setAttribute("aria-pressed",String(i===j)));
  }
  function move(p,x,y) {
    p.x=clamp(x,55,W-55); p.y=clamp(y,55,H-55);
    schedule();
  }
  function schedule() {
    if (dialog.open && !frame) frame=requestAnimationFrame(draw);
  }
  function draw() {
    frame=0;
    if (!dialog.open) return;
    const ratio = Math.min(3, Math.max(2,devicePixelRatio));
    const w=Math.round(paper.clientWidth*ratio),h=Math.round(paper.clientHeight*ratio);
    if (!w || !h) return;
    if (canvas.width!==w || canvas.height!==h) {canvas.width=w; canvas.height=h;}
    ctx.setTransform(w/W,0,0,h/H,0,0);
    ctx.clearRect(0,0,W,H);
    ctx.lineCap=ctx.lineJoin="round";
    const [density, aperture, reach] = sliders.map(slider => {
      slider.previousElementSibling.value = slider.value+"%";
      return slider.valueAsNumber/100;
    });
    const radius=350*reach, radius2=radius*radius;
    const opening=aperture-1;
    const changed=opening || reach!==1 || nodes.some(p=>p.x!==p.x0 || p.y!==p.y0);
    for (const p of nodes) {
      p.handle.style.left=(100*p.x/W)+"%";
      p.handle.style.top=(100*p.y/H)+"%";
    }
    // A compact radial field pulls the original lines around each circle.
    // Pins on the edge of the source drawing stay on the edge of the sheet.
    function stroke(curve, guide) {
      if (!changed) { ctx.stroke(curve.original); return; }
      if (curve.node) {
        const p=curve.node;
        ctx.save();ctx.translate(p.x,p.y);ctx.scale(aperture,aperture);
        ctx.translate(-p.x0,-p.y0);ctx.stroke(curve.original);ctx.restore();
        return;
      }
      const points=curve.points;
      ctx.beginPath();
      for (let i=0;i<points.length;i+=2) {
        const x=points[i],y=points[i+1];
        let sx=0,sy=0,total=0;
        for (const p of nodes) {
          const dx=x-p.x0,dy=y-p.y0,d2=dx*dx+dy*dy;
          // Keep the original construction-line endpoints registered to their grips.
          if (guide && d2<100) { sx=p.x-p.x0; sy=p.y-p.y0; total=1; break; }
          if (d2>=radius2) continue;
          const f=1-d2/radius2;
          const weight=f*f*f;
          const local=guide ? 0 : opening*.92+(reach-1)*.85*d2/radius2;
          sx+=weight*(p.x-p.x0+dx*local);
          sy+=weight*(p.y-p.y0+dy*local*.32);
          total+=weight;
        }
        const strength=clamp(Math.min(x,y,W-x,H-y)/105,0,1)/Math.max(1,total);
        if (i) ctx.lineTo(x+sx*strength,y+sy*strength);
        else ctx.moveTo(x+sx*strength,y+sy*strength);
      }
      ctx.stroke();
    }
    const lw=Math.max(1,W/paper.clientWidth*.68);
    ctx.strokeStyle="rgba(24,27,27,.48)";
    ctx.lineWidth=lw;
    curves.folds.forEach((curve,i)=>{
      const sample=(i*.61803398875)%1;
      if (sample<density) stroke(curve,false);
      if (sample<density-1) {
        ctx.save();ctx.translate(2.8,0);stroke(curve,false);ctx.restore();
      }
    });
    ctx.lineWidth=lw*.88;
    ctx.strokeStyle="rgba(38,41,41,.34)";
    curves.guides.forEach(g=>stroke(g,true));
  }
  function locationInPaper(event) {
    const b=paper.getBoundingClientRect();
    return [(event.clientX-b.left)*W/b.width,(event.clientY-b.top)*H/b.height];
  }
  paper.addEventListener("pointerdown", event => {
    if (event.button!==0 || drag) return;
    const i=nodes.findIndex(p=>p.handle===event.target);
    const [x,y]=locationInPaper(event);
    if (i===-1) {
      if (active!==-1) { move(nodes[active],x,y); select(-1); }
      return;
    }
    const p=nodes[i];
    drag={id:event.pointerId, p, dx:p.x-x, dy:p.y-y, startX:event.clientX, startY:event.clientY, selected:active===i};
    select(i);
    paper.setPointerCapture(event.pointerId);
  });
  paper.addEventListener("pointermove",event=>{
    if (!drag || drag.id!==event.pointerId) return;
    if (!drag.moved && Math.hypot(event.clientX-drag.startX,event.clientY-drag.startY)<3) return;
    const [x,y]=locationInPaper(event);
    drag.moved=true;
    move(drag.p,x+drag.dx,y+drag.dy);
  });
  paper.addEventListener("lostpointercapture",()=>{
    if (drag && (drag.moved || drag.selected)) select(-1);
    drag=null;
  });
  for (const slider of sliders) slider.addEventListener("input",schedule);
  dialog.querySelector(".restore").onclick=()=>{
    sliders.forEach(input=>input.value=input.defaultValue);
    nodes.forEach(p=>{p.x=p.x0;p.y=p.y0;});
    select(-1);
    schedule();
  };
  dialog.querySelector(".close").onclick=()=>dialog.close();
  dialog.onclose=()=>{drag=null;select(-1);};
  new ResizeObserver(schedule).observe(paper);
  function open(trigger) {
    if (!curves) initialize();
    dialog.showModal();
    draw();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const start=trigger.getBoundingClientRect(),end=paper.getBoundingClientRect();
      const dx=start.x+start.width/2-end.x-end.width/2,dy=start.y+start.height/2-end.y-end.height/2;
      paper.animate([{transform:"translate("+dx+"px,"+dy+"px) scale("+start.width/end.width+")",opacity:.3},
        {transform:"none",opacity:1}],{duration:520,easing:"cubic-bezier(.22,.7,.2,1)"});
      dialog.animate([{opacity:0},{opacity:1}],{duration:260});
    }
  }
  document.addEventListener("click",e=>{
    const trigger=e.target.closest("[data-velare]");
    if (trigger) open(trigger);
  });
})();
