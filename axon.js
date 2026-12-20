"use strict";

const openAssembly=(()=>{
  const dialog=document.getElementById("axon");
  // The home section and the standalone studies share one full-screen viewer.
  dialog.innerHTML=`
    <header class="axon-head">
      <div><h2 id="axon-title"></h2><span id="axon-state"></span></div>
      <nav aria-label="Project references">
        <button id="axon-sheet">Original drawing</button>
        <a id="axon-book">Portfolio</a>
        <button class="close" autofocus aria-label="Back to Computation" title="Back to Computation"></button>
      </nav>
    </header>
    <div class="axon-stage">
      <nav class="room-views" hidden aria-label="Designed Friction studies">
        <button data-room="lobby">Lobby</button><button data-room="classroom">Classroom</button>
        <button data-room="office">Office</button><button data-room="sightlines">Sightlines</button>
      </nav>
      <canvas aria-label="Architectural assembly. Use arrow keys to orbit, Shift and arrow keys to pan, plus or minus to zoom." tabindex="0"></canvas>
      <canvas class="axon-wrap" aria-hidden="true" hidden></canvas>
      <svg aria-hidden="true" class="axon-guides"></svg>
      <button id="axon-invite" hidden>Click the tower to explode</button>
      <div id="axon-status" role="status"></div>
    </div>
    <div class="axon-notes" aria-label="Assembly parts"></div>
    <section id="design-bench" aria-label="Design variables"></section>
    <div class="axon-foot">
      <div class="axon-motion">
        <button id="axon-replay">Replay</button>
        <button id="axon-toggle">Explode</button>
        <input aria-label="Part separation" id="axon-spread" type="range" min="0" max="100" value="0">
      </div>
      <p class="axon-hint">Drag to orbit · Shift and drag to pan · Scroll to zoom</p>
      <div class="axon-view">
        <button id="axon-out" aria-label="Zoom out">−</button>
        <button id="axon-in" aria-label="Zoom in">+</button>
        <button id="axon-reset">Reset view</button>
      </div>
    </div>`;
  const q=s=>dialog.querySelector(s),stage=q(".axon-stage"),canvas=q("canvas"),notes=q(".axon-notes");
  const paper=q(".axon-wrap"),invite=q("#axon-invite");
  const svg=q("svg"),spread=q("#axon-spread"),toggle=q("#axon-toggle");
  const drawing=document.createElement("canvas");
  drawing.className="process-paper";
  drawing.setAttribute("aria-hidden","true");
  drawing.hidden=true;
  canvas.after(drawing);
  const variables=q("#design-bench"),replay=q("#axon-replay");
  let values=[];
  function updateKeys(){
    Array.from(notes.children).forEach((note,j)=>note.firstElementChild.replaceWith(studyKey(spec,j,values)));
  }
  let bench,facade;
  function setVariables(saved){
    bench?.stop();bench=null;
    variables.replaceChildren();
    dialog.classList.toggle("has-variables",!!spec.kind);
    const changed=()=>{
      if(!model)return;
      if(motion?.kind==="open")finishMotion();
      if(!notes.hidden)updateKeys();
      update();
    };
    if(spec.kind==="timber"){
      values=saved?.slice()||[];
      bench=timberStudy.mount(variables,values,changed,()=>{
        if(!model)return;
        finishMotion();motion=null;typing=0;focus=-1;markFocus();notes.hidden=true;
        state=fresh();draw();
      },draw);
    }else{
      values=(spec.controls||[]).map((c,i)=>saved?.[i]??c[3]);
      if(!spec.tower)bench=experiment.mount(variables,spec,values,changed);
    }
  }
  function setupFacade(mesh,restore){
    bench=facade=facadeLab(dialog,variables,mesh,restore?.facade,{
      redraw:update,
      edit(base){
        motion=null;typing=0;focus=-1;model=base;state=fresh();
        notes.hidden=invite.hidden=true;
        svg.replaceChildren();
        q("#axon-state").textContent="Drag a point, then wrap the façade";
        draw();
      },
      wrap(shell,run){model=shell;if(run)play()},
      compare(shell){finishMotion();model=shell;draw()}
    });
    if(!restore||restore.facade?.editing){facade.edit();return true}
    facade.wrap(false);return false;
  }
  const narrow=matchMedia("(max-width:900px), (max-height:530px)");
  const reduced=matchMedia("(prefers-reduced-motion:reduce)");
  const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
  const ease=x=>x*x*(3-2*x);
  const points=new Map();
  let engine,model,spec,work,request=0,focus=-1,pose,serial=0,typing=0,motion,arrival;
  let state;
  const fresh=()=>({yaw:facade?.angle??spec.view[0],pitch:spec.view[1],amount:0,zoom:1,dx:0,dy:0});
  const stamp=()=>performance.now();
  const noteSide=i=>spec.tower?i>1:i%2===1;
  function label() {
    const amount=state.amount;
    const wrapped=!!model&&amount===0&&!motion;
    invite.hidden=!wrapped||!!bench?.weave;
    toggle.disabled=!!motion;
    if(wrapped){
      const part=spec.tower?"tower":spec.kind.startsWith("room")?"room":"model";
      invite.textContent=(matchMedia("(pointer:coarse)").matches?"Tap":"Click")+" the "+part+" to explode";
    }
    canvas.classList.toggle("assembled",wrapped);
    spread.value=Math.round(amount*100);
    toggle.textContent=amount>.5?"Assemble":"Explode";
    q("#axon-state").textContent=amount>.99?"Exploded axon":amount>.001?"Partial assembly":studyTitles[work.slug].slice(0,2).join(" ");
    if(spec.kind){
      const data=spec.phases;
      const phase=motion?.kind==="intro"?state.phase:null;
      q("#axon-state").textContent=phase!=null?data[phase<.24?0:phase<.59?1:2]:amount>.99?spec.subject:amount>.01?"Process study":studyTitles[work.slug].slice(0,2).join(" ");
    }
    if(wrapped&&spec.kind==="timber"){
      q("#axon-state").textContent=bench.weave?.label||"Drag a timber tip";
    }else if(wrapped&&spec.kind&&!q(".model-grip").hidden){
      const tip={room:"Drag the eye point",rooms:"Drag the eye point",screen:"Drag the sun point",station:"Drag the roof point",ridge:"Drag the ridge point"};
      q("#axon-state").textContent=tip[spec.kind];
    }
    if(spec.kind==="room"){
      const n=pose.visibleThrough;
      const title=n===0?"View stops at first wall":n===1?"View through 1 opening":"View through "+n+" openings";
      const note=notes.children[1];
      note.querySelector("b").textContent=title;
      note.setAttribute("aria-label",title+". "+spec.parts[1][1]);
    }
    if(motion?.kind==="cycle")q("#axon-state").textContent=motion.elapsed<2300?"Separating the frames":motion.elapsed<4600?"Timber and tension":"Reassembling the frames";
    if(motion?.kind==="wrap")q("#axon-state").textContent=motion.elapsed<440?"Façade drawing":motion.elapsed<3690?"Wrapping the façade":"Inserting the tower";
  }
  function markFocus(){
    Array.from(notes.children).forEach((button,i)=>button.setAttribute("aria-pressed",String(i===focus)));
  }
  function createNotes(){
    notes.replaceChildren();
    spec.parts.forEach(([name,copy],i)=>{
      const button=document.createElement("button");
      button.type="button";button.className="axon-note"+(noteSide(i)?" right":"");
      button.setAttribute("aria-label",name+". "+copy);
      button.innerHTML='<small aria-hidden="true">0'+(i+1)+'</small><b>'+name+'</b><span class="script" aria-hidden="true"><em></em></span>';
      button.querySelector(".script").dataset.copy=copy;
      button.onclick=()=>{finishMotion();focus=focus===i?-1:i;markFocus();draw();};
      button.prepend(studyKey(spec,i,values));
      notes.append(button);
    });
    markFocus();
  }
  function typeNotes(time){
    if(!typing)return;
    let done=true;
    Array.from(notes.children).forEach((button,i)=>{
      const text=spec.parts[i][1],part=button.querySelector("em");
      const n=clamp(Math.floor((time-typing-i*385)/15),0,text.length);
      part.textContent=text.slice(0,n);
      part.classList.toggle("typing",n>0&&n<text.length);
      if(n<text.length)done=false;
    });
    if(done)typing=0;
  }
  function reveal(animate){
    updateKeys();notes.hidden=false;
    typing=stamp();
    typeNotes(animate&&!reduced.matches?typing:Infinity);
    if(typing)queue();
  }
  // Plan datums are sized from each component's measured extents, in model space.
  function towerDatums(){
    const {layers,basis:b,scale}=pose;
    const out=[],a=state.amount,compact=narrow.matches;
    if(motion?.kind==="wrap"||!layers)return "";
    const project=(l,x,y,z)=>[l.x+scale*(b[0]*x+b[3]*y+b[6]*z),l.y-scale*(b[1]*x+b[4]*y+b[7]*z)];
    const path=(points,level,color="#7e9099",weight=.65,dash="")=>{
      out.push('<path opacity="'+level+'" style="stroke:'+color+';stroke-width:'+weight+';stroke-dasharray:'+dash+'" d="M'+points.map(p=>p.map(x=>x.toFixed(1)).join(" ")).join(" L")+'"/>');
    };
    for(let i=0;i<layers.length;i++){
      const l=layers[i],amp=(i===0?1:a)*(focus<0||i===focus?1:.15);
      if(!amp)continue;
      const {bounds}=model[i];
      const [x0,y0,z0,x1,y1,z1]=bounds;
      const step=compact?7:12;
      const at=(x,z,y=y0-.009)=>project(l,x0-.023+(x1-x0+.046)*x,y,z0-.023+(z1-z0+.046)*z);
      for(let j=0;j<=step;j++){
        const q=j/step,edge=!j||j===step;
        path([at(q,0),at(q,1)],amp*(edge?.72:.37));
        path([at(0,q),at(1,q)],amp*(edge?.72:.37));
      }
      for(const u of [0,1])for(const v of [0,1]){
        path([at(u,v),at(u,v,y1+.023)],amp*.6,"#9ca7ad",.62,"2 5");
        const p=at(u,v,y1+.017);
        path([at(u+.077*(u?-1:1),v,y1+.017),p,at(u,v+.077*(v?-1:1),y1+.017)],amp*.85,"#e6e2d6",1.05);
        if(!compact&&i>0&&u===v)path([at(u,v),project(layers[i-1],u?x1:x0,y0,v?z1:z0)],a*.28,studyPalette.velare.accent,.62,"3 4");
      }
      if(i===0){
        for(const z of [0,1]){
          for(let j=0;j<=12;j++){
            const q=j/12;
            path([at(z,q,-.29),at(z+.042*(z?1:-1),q,-.29)],amp*.76,studyPalette.velare.accent,.85);
          }
        }
      }
    }
    return out.join("");
  }
  function guides(){
    const datum=spec.tower?towerDatums():"";
    if(notes.hidden||state.amount<.03){svg.innerHTML=datum;return;}
    const {layers,scale,w,h}=pose;
    const compact=narrow.matches;
    const elements=[datum];
    const A=layers[0],D=layers[3];
    const fade=clamp((state.amount-.08)*2.4,0,1);
    const main=(i,side)=>{
      const l=layers[i],p=l.points;
      // Leaders stay attached to a projected point on the visible outline as the model turns.
      let best=-Infinity,x=0,y=0;
      const above=spec.tower?(i%2?1:-1):0;
      for(let j=0;j<p.length;j+=2){
        const rank=side*p[j]+above*p[j+1]*.87-.46*Math.abs(p[j+1]);
        if(rank>best){x=p[j];y=p[j+1];best=rank;}
      }
      return [l.x+scale*x,l.y+scale*y];
    };
    if(!spec.kind&&!compact){
      for(const side of [-1,1]){
        const x=spec.tower?0:side*scale*.205,y=spec.tower?side*scale*.34:0;
        elements.push('<path class="register" opacity="'+(fade*.59)+'" d="M'+(A.x+x)+' '+(A.y+y)+' L'+(D.x+x)+' '+(D.y+y)+'"/>');
      }
    }
    const rect=stage.getBoundingClientRect(),bubbles={};
    for(let i=0;i<4;i++){
      const right=noteSide(i),side=compact&&spec.tower?(i%2?1:-1):(right?1:-1);
      const [x,y]=main(i,side),node=notes.children[i];
      const opacity=focus===-1||focus===i?1:.18;
      if(compact){
        const s=side;
        const u=s<0?17:w-17;
        let v=clamp(y+(i>=2?12:-12),16,h-16);
        const prev=bubbles[s];
        if(prev!=null&&Math.abs(v-prev)<31){
          v=prev+((prev+31>h-16||v<prev&&prev>=47)?-31:31);
        }
        bubbles[s]=v;
        elements.push('<g opacity="'+opacity+'"><path d="M'+x+' '+y+' L'+u+' '+v+'"/><circle cx="'+x+'" cy="'+y+'" r="2.5"/><circle cx="'+u+'" cy="'+v+'" r="12" class="bubble"/><text x="'+u+'" y="'+(v+4)+'">0'+(i+1)+'</text></g>');
      }else{
        const yRatio=spec.tower?[.18,.81,.19,.82][i]:[.14,.36,.64,.86][i];
        const margin=node.offsetHeight/2+3;
        node.style.top=clamp(h*yRatio,margin,h-margin)+"px";
        const bounds=node.getBoundingClientRect();
        const end=(right?bounds.left-12:bounds.right+12)-rect.left;
        const yEnd=node.querySelector("b").getBoundingClientRect().top-rect.top+9;
        const elbow=end+(x-end)*(spec.tower?.65:.45);
        if(x>0&&x<w&&y>0&&y<h)elements.push('<g opacity="'+opacity+'"><path d="M'+end+' '+yEnd+' H'+elbow+' L'+x+' '+y+'"/><circle cx="'+x+'" cy="'+y+'" r="3.4"/></g>');
      }
    }
    svg.innerHTML=elements.join("");
  }
  function draw(){
    if(!dialog.open||!model)return;
    const w=stage.clientWidth,h=stage.clientHeight;
    if(!w||!h)return;
    // Limit memory on high density phone screens. Draw only while the pose is changing.
    const pixel=Math.min(!spec.kind&&engine?.software?1.35:Math.max(1.65,devicePixelRatio),2.35,Math.sqrt(5300000/(w*h)));
    if(canvas.width!==Math.round(w*pixel)||canvas.height!==Math.round(h*pixel)){
      canvas.width=Math.round(w*pixel);canvas.height=Math.round(h*pixel);
    }
    if(spec.kind){
      if(drawing.width!==canvas.width)drawing.width=canvas.width;
      const collapse=narrow.matches&&matchMedia("(orientation:portrait)").matches&&notes.hidden;
      const viewport=collapse?Math.max(175,h-(notes.scrollHeight+14)*state.amount):h;
      drawing.style.height=viewport===h?"":viewport+"px";
      drawing.style.bottom="auto";
      if(drawing.height!==Math.round(viewport*pixel))drawing.height=Math.round(viewport*pixel);
      pose=processDrawing.draw(drawing,spec,{...state,values,weave:bench.weave,playing:motion?.kind==="intro"},w,viewport,narrow.matches,focus);
      const edge=Math.max(0,(w-Math.min(w*.94,h*700/1340))*.5);
      drawing.style.clipPath=state.opening?"inset(0 "+(edge*state.opening)+"px)":"";
      bench.locate(pose.grip,!!motion||focus>=0);guides();label();return;
    }
    pose=axonInk.project(model,spec,state,w,h,narrow.matches);
    if(facade?.editing){
      velareWrap.draw(paper,facade.base[0],pose,0);
      facade.locate();return;
    }
    const opening=state.opening||0;
    const edge=Math.max(0,(w-Math.min(w*.94,h*700/1340))*.5);
    canvas.style.clipPath=opening?"inset(0 "+(edge*opening)+"px)":"";
    if(spec.tower&&narrow.matches&&matchMedia("(orientation:portrait)").matches&&notes.hidden&&state.amount>0){
      // Reserve room for the annotations gradually as the four pieces separate.
      const offset=(notes.scrollHeight+14)*state.amount;
      const ratio=Math.max(220/h,(h-offset)/h);
      pose.scale*=ratio;
      for(const l of pose.layers){l.y*=ratio;l.x=w*.5+(l.x-w*.5)*ratio;}
    }
    if(motion?.kind==="wrap" && motion.elapsed<3680)velareWrap.draw(paper,facade.base[0],pose,motion.elapsed,facade.angle);
    else paper.hidden=true;
    if(motion?.kind!=="wrap"||motion.elapsed>=2930)engine.draw(model,pose,focus);
    guides();label();
  }
  function queue(){if(!request)request=requestAnimationFrame(frame);}
  function frame(time){
    request=0;
    if(!dialog.open||!model)return;
    if(motion){
      if(motion.start==null)motion.start=time;
      const elapsed=motion.elapsed=time-motion.start;
      if(motion.kind==="wrap"){
        state.shellOnly=elapsed<3690;
        const t=clamp((elapsed-3690)/1680,0,1);
        state.drop=1.6*(1-ease(t));
      }else if(motion.kind==="open"){
        const r=ease(clamp(elapsed/motion.duration,0,1));
        state.opening=motion.opening*(1-r);
        state.yaw=spec.front[0]+r*(spec.view[0]-spec.front[0]);
        state.pitch=spec.front[1]+r*(spec.view[1]-spec.front[1]);
      }else if(motion.kind==="intro"){
        state.phase=clamp(elapsed/motion.duration,0,1);
        state.amount=ease(state.phase);
        if(spec.kind==="rooms"){
          // Follow the original sight axis into the one-point drawing.
          const r=ease(clamp(state.phase/.64,0,1));
          for(const key of ["yaw","pitch","dx","dy","zoom"])state[key]=motion.before[key]+(motion.after[key]-motion.before[key])*r;
        }
      }else if(motion.kind==="cycle"){
        // The film holds the radiating pieces briefly before reversing the movement.
        state.amount=ease(clamp((elapsed-250)/2050,0,1))-ease(clamp((elapsed-4600)/1900,0,1));
      }else{
        state.amount=motion.from+(motion.target-motion.from)*ease(clamp(elapsed/motion.duration,0,1));
      }
      if(elapsed>=motion.duration)finishMotion(true);
      draw();
    }
    typeNotes(time);
    if(motion||typing)queue();
  }
  function finishMotion(type=false){
    if(!motion){
      if(typing&&!type)typeNotes(Infinity);
      return;
    }
    if(motion.kind==="open"||motion.kind==="wrap")state=fresh();
    if(motion.after)Object.assign(state,motion.after);
    delete state.phase;
    state.amount=motion.target;motion=null;
    if(state.amount>.05)reveal(type);
    else notes.hidden=true;
  }
  function play(fromCard=false){
    if(!model)return;
    if(facade&&q(".compare-design").getAttribute("aria-pressed")==="true")q(".compare-design").click();
    focus=-1;markFocus();typing=0;notes.hidden=true;
    state=fresh();
    if(spec.tower){
      state.amount=0;
      if(reduced.matches){motion=null;draw();return;}
      motion={kind:"wrap",duration:5370,target:0,elapsed:0};
      state.shellOnly=true;draw();queue();return;
    }
    if(reduced.matches||!fromCard){motion=null;draw();return;}
    if(spec.kind==="timber"){
      motion=null;bench.start();draw();return;
    }
    state.amount=0;[state.yaw,state.pitch]=spec.front;
    state.opening=fromCard===true?1:0;
    motion={kind:"open",duration:980,target:0,elapsed:0,opening:state.opening};draw();queue();
  }
  function spreadTo(target){
    if(!model)return;
    if(motion)finishMotion();
    bench?.whole?.();
    motion=null;typing=0;focus=-1;markFocus();notes.hidden=true;
    if(target===1&&state.amount===0&&spec.kind){
      const duration={station:4700,timber:3150,ridge:4030,rooms:3800,room:3680,screen:2550}[spec.kind];
      state.phase=0;
      motion={kind:"intro",duration,target,elapsed:0};
      if(spec.kind==="rooms"){
        motion.before={...state};motion.after=fresh();
        motion.before.yaw=spec.view[0]+((state.yaw-spec.view[0])%360+540)%360-180;
      }
    }else motion={kind:"slide",duration:spec.kind==="timber"?1660:1200,from:state.amount,target,elapsed:0};
    if(reduced.matches){finishMotion();draw();}else{label();queue();}
  }
  function scaleBy(amount,x=stage.clientWidth/2,y=stage.clientHeight/2){
    const z=state.zoom;
    state.zoom=clamp(z*amount,.55,5.5);
    const k=state.zoom/z;
    state.dx=state.dx*k+(x-stage.clientWidth/2)*(1-k);
    state.dy=state.dy*k+(y-stage.clientHeight/2)*(1-k);
  }
  function update(){
    state.pitch=clamp(state.pitch,-89,90);
    const lim=Math.max(1,state.zoom)*.7;
    state.dx=clamp(state.dx,-stage.clientWidth*lim,stage.clientWidth*lim);
    state.dy=clamp(state.dy,-stage.clientHeight*lim,stage.clientHeight*lim);
    if(!paint)paint=requestAnimationFrame(()=>{paint=0;draw();});
  }
  let paint=0;
  replay.onclick=()=>{
    if(spec.kind!=="timber")return play();
    if(reduced.matches){bench?.whole?.();return play()}
    if(!model)return;
    focus=-1;markFocus();typing=0;notes.hidden=true;
    bench?.whole?.();
    state={...fresh(),amount:0};
    motion={kind:"cycle",duration:6500,target:0,elapsed:0};
    draw();queue();
  };
  invite.onclick=()=>spreadTo(1);
  toggle.onclick=()=>{if(model)spreadTo(state.amount>.5?0:1);};
  spread.oninput=()=>{
    if(!model)return;
    bench?.whole?.();
    const v=Number(spread.value)/100;
    finishMotion();state.amount=v;focus=-1;markFocus();
    if(v>.1){if(notes.hidden)reveal(false);}else notes.hidden=true;
    update();
  };
  q("#axon-reset").onclick=()=>{
    if(!model)return;
    finishMotion();focus=-1;state={...fresh(),amount:state.amount};markFocus();updateKeys();
    if(state.amount>.05)reveal(false);draw();
  };
  for(const [id,amount] of [["in",1.25],["out",.8]])q("#axon-"+id).onclick=()=>{
    if(model){finishMotion();scaleBy(amount);update();}
  };
  canvas.onwheel=e=>{
    e.preventDefault();if(!model)return;
    finishMotion();const r=canvas.getBoundingClientRect();
    scaleBy(Math.exp(clamp(-e.deltaY*(e.deltaMode?.04:.0016),-.34,.34)),e.clientX-r.left,e.clientY-r.top);
    update();
  };
  canvas.oncontextmenu=e=>e.preventDefault();
  canvas.onpointerdown=e=>{
    if(!model)return;
    if(!motion&&!points.size&&bench?.pick?.(e))return;
    const tap=!motion&&state.amount===0&&!points.size&&!e.shiftKey&&e.button===0;
    if(points.size)for(const p of points.values())p.tap=false;
    finishMotion();update();
    canvas.setPointerCapture(e.pointerId);
    points.set(e.pointerId,{x:e.clientX,y:e.clientY,pan:e.shiftKey||e.button>0,tap,travel:0});
  };
  canvas.onlostpointercapture=canvas.onpointercancel=e=>{bench?.release?.(e);points.delete(e.pointerId)};
  canvas.onpointerup=e=>{
    const p=points.get(e.pointerId);
    points.delete(e.pointerId);
    if(p?.tap&&p.travel<6&&state.amount===0)spreadTo(1);
  };
  canvas.onpointermove=e=>{
    const old=points.get(e.pointerId);if(!old)return bench?.move?.(e);
    const x=e.clientX,y=e.clientY,dx=x-old.x,dy=y-old.y;
    old.travel+=Math.hypot(dx,dy);
    if(old.tap&&old.travel<6)return;
    if(points.size===2){
      const other=[...points.values()].find(p=>p!==old);
      const d=Math.hypot(old.x-other.x,old.y-other.y),r=canvas.getBoundingClientRect();
      if(d>4)scaleBy(Math.hypot(x-other.x,y-other.y)/d,(old.x+other.x)/2-r.left,(old.y+other.y)/2-r.top);
      state.dx+=dx/2;state.dy+=dy/2;
    }else if(old.pan||e.shiftKey){state.dx+=dx;state.dy+=dy;}
    else{state.yaw-=dx*360/Math.min(stage.clientWidth,850);state.pitch+=dy*.32;}
    old.x=x;old.y=y;update();
  };
  canvas.onkeydown=e=>{
    if(model&&!motion&&["Enter"," "].includes(e.key)){e.preventDefault();toggle.click();return;}
    if(!["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","+","=","-","Home"].includes(e.key)||!model)return;
    e.preventDefault();finishMotion();
    const x=Number(e.key==="ArrowRight")-Number(e.key==="ArrowLeft"),y=Number(e.key==="ArrowDown")-Number(e.key==="ArrowUp");
    if(e.key==="Home")return q("#axon-reset").click();
    if(x||y){
      if(e.shiftKey){state.dx+=x*20;state.dy+=y*20;}
      else{state.yaw+=x*10;state.pitch-=y*7;}
    }else scaleBy(e.key==="-"?.8:1.25);
    update();
  };
  q(".close").onclick=()=>dialog.close();
  q("#axon-sheet").onclick=()=>{
    bench?.stopSweep?.();finishMotion();draw();
    if(work.book){
      journey.go(spec.room?"studies.html?room="+spec.room+"#designed-friction":work.book);
      return;
    }
    const collection=dialog.classList.contains("project-study")?[work]:computationWorks.filter(p=>!p.book);
    openPlates(collection.map(work=>({work,sheet:studies[work.slug].computation})),collection.indexOf(work));
  };
  dialog.onclose=()=>{
    bench?.stop();bench=facade=null;
    serial++;cancelAnimationFrame(request);request=0;motion=null;model=null;
    points.clear();typing=0;paper.hidden=true;invite.hidden=true;velareWrap.release();arrival?.remove();arrival=null;
    engine?.clear();canvas.width=canvas.height=1;drawing.width=drawing.height=1;
  };
  new ResizeObserver(draw).observe(stage);
  const rooms=q(".room-views");
  function roomChoice(key){
    spec=frictionViews[key];
    for(const button of rooms.children)button.setAttribute("aria-pressed",String(button.dataset.room===key));
    canvas.setAttribute("aria-label","Designed Friction. "+spec.subject+". Click, tap or press Enter to explode. Drag or use arrow keys to orbit.");
  }
  rooms.onclick=e=>{
    const key=e.target.dataset.room;
    if(!model||!frictionViews[key]||spec===frictionViews[key])return;
    points.clear();motion=null;roomChoice(key);setVariables();createNotes();play();
  };
  function arriving(button){
    // Paramorphic opens directly on the bare frame, without flashing
    // the already woven cover graphic over it.
    if(reduced.matches||spec.kind==="timber")return Promise.resolve();
    const r=button.getBoundingClientRect(),bounds=stage.getBoundingClientRect();
    const box=arrival=document.createElement("div");box.className="arrival";
    box.append(button.querySelector("img").cloneNode());
    stage.append(box);
    const ratio=.6;
    const width=Math.min(bounds.width*.94,bounds.height*ratio);
    const rect=(x,y,w,h)=>({left:x+"px",top:y+"px",width:w+"px",height:h+"px"});
    const end=rect((innerWidth-width)/2,bounds.top+(bounds.height-width/ratio)/2,width,width/ratio);
    Object.assign(box.style,end);
    return box.animate([{...rect(r.left,r.top,r.width,r.height),opacity:1},{...end,opacity:0}],{duration:490,easing:"cubic-bezier(.22,.65,.2,1)"}).finished.catch(()=>{});
  }
  async function open(project,button,restore){
    const ticket=++serial;
    work=project;setStudyColor(dialog,work);spec=assemblies[work.slug];focus=-1;
    model=null;state=fresh();motion=null;notes.hidden=true;svg.replaceChildren();
    q("#axon-title").textContent=work.title;
    spread.value=0;toggle.disabled=true;toggle.textContent="Explode";invite.hidden=true;
    rooms.hidden=work.slug!=="designed-friction";
    replay.textContent=spec.kind==="timber"&&!reduced.matches?"Full cycle":"Replay";
    q("#axon-state").textContent=work.slug==="wave-station"?"Axonometric view":spec.tower?"Façade drawing":"Line drawing";
    dialog.classList.toggle("tower-view",!!spec.tower);
    q("#axon-book").href=work.book?work.link:projectLink(work)+"&page="+studies[work.slug].computation.page;
    q("#axon-book").textContent=work.book?work.linkText:"Project Book";
    q("#axon-sheet").textContent=work.book?(work.slug==="the-rise"?"Memorial book":"Room studies"):"Original drawing";
    drawing.hidden=!spec.kind;
    canvas.style.opacity=spec.kind?"0":"1";
    canvas.setAttribute("aria-label",work.title+". Click, tap or press Enter to explode. Drag to orbit. Use arrow keys to orbit, Shift and arrow keys to pan, plus or minus to zoom.");
    if(!rooms.hidden)roomChoice(restore?.room||"lobby");
    setVariables(restore?.values);
    q("#axon-status").textContent="";
    createNotes();
    dialog.showModal();dialog.scrollTop=0;
    const loading=setTimeout(()=>{if(ticket===serial)q("#axon-state").textContent="Loading geometry";},750);
    try{
      const [mesh]=await Promise.all([spec.kind?studyShapes:axonInk.load(work.slug),restore?null:arriving(button)]);
      if(ticket!==serial)return;
      arrival?.remove();arrival=null;
      if(!spec.kind)engine??=axonInk.renderer(canvas);
      model=mesh;
      if(spec.tower&&setupFacade(mesh,restore))return;
      if(!restore){play(true);return}
      state={...fresh(),...restore.camera};
      focus=restore.focus;markFocus();
      if(state.amount>.05)reveal(false);
      draw();
    }catch(error){
      if(ticket!==serial)return;
      console.error(error);
      arrival?.remove();q("#axon-state").textContent="Original drawing";
      q("#axon-status").textContent="The model could not load. Open the original drawing above.";
    }finally{clearTimeout(loading);}
  }
  open.snapshot=()=>{
    if(!dialog.open||!model)return null;
    const {yaw,pitch,amount,dx,dy,zoom}=state;
    const room=Object.keys(frictionViews).find(key=>frictionViews[key]===spec);
    return {slug:work.slug,room,facade:facade?.snapshot(),values:[...values],focus,camera:{yaw,pitch,amount,dx,dy,zoom}};
  };
  return open;
})();
