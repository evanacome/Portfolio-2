"use strict";
// Paramorphic. Retain the seat, pivot positions and section sizes from the
// installation. Reconstruct the adjustable joints and string runs in model space.
const timberStudy=(()=>{
  const {cos,sin,PI,hypot,round,min,max}=Math,rad=PI/180;
  const plus=(p,q,s=1)=>p.map((x,i)=>x+s*q[i]);
  const sub=(p,q)=>plus(p,q,-1);
  const mul=(p,s)=>p.map(x=>x*s);
  const lerp=(p,q,t)=>plus(p,sub(q,p),t);
  const clamp=(x,a,b)=>max(a,min(b,x));
  const at=(n,f)=>Array.from({length:n},(_,i)=>f(i/(n-1),i));
  const vertical=[0,1,0];
  const ids=[87,68,75,84,85,79,89,100,83,86];
  const banks=[[0,1,2,3,4,5],[6,7,8,9]];
  const bank=i=>i<6?0:1;
  const number=i=>String(banks[bank(i)].indexOf(i)+1).padStart(2,"0");
  const name=i=>i<6?"Canopy":"Display";
  const ribs=ids.map(id=>{
    const [center,d,w,h]=studyShapes.wood[id];
    const length=hypot(...d),run=hypot(d[0],d[2]),sign=Math.sign(d[2]);
    const along=[sign*d[0]/run,0,sign*d[2]/run];
    const across=[along[2],0,-along[0]];
    const pitch=round(Math.atan2(sign*d[1],run)/rad);
    return {center,along,across,pitch,length,width:hypot(...w),depth:hypot(...h)};
  });
  // Serialized in the viewer's history with the camera. Ignore the obsolete
  // four global distortion values if returning from a previous draft.
  const defaults=()=>[32,0,1,0,...ribs.map(r=>r.pitch)];
  function frame(i,pitch){
    const {center,along,across,length,width,depth}=ribs[i],a=pitch*rad;
    const arm=mul(plus(mul(along,cos(a)),vertical,sin(a)),length);
    const normal=plus(mul(vertical,cos(a)),along,-sin(a));
    const start=plus(center,arm,-1),end=plus(center,arm);
    const foot=[center[0],.015,center[2]];
    const low=plus(center,vertical,i<6?-1.58:-.94);
    return {center,start,end,low,foot,arm,box:[center,arm,mul(across,width),mul(normal,depth)]};
  }
  // The first endpoint moves up the post as the other travels along
  // the arm. These straight lines are the tangents of a quadratic Bézier.
  const tie=({low,center,end},t)=>[lerp(low,center,t),lerp(center,end,t)];
  const curve=(r,t)=>lerp(...tie(r,t),t);
  function geometry(values){
    const framed=ribs.map((_,i)=>frame(i,values[4+i]));
    const seat=studyShapes.wood.filter(([p])=>p[1]<.53);
    return {framed,seat};
  }
  function key(values,part){
    const {framed,seat}=geometry(values);
    const xy=([x,y,z])=>[x+.36*z,-y+.29*z-.1*x];
    if(part===1)return values[0]?at(min(24,values[0]+2),t=>tie(framed[values[1]],t).map(xy)):[];
    if(part===2)return seat.map(([c,d])=>[plus(c,d,-1),plus(c,d)].map(xy));
    return banks[part===0?0:1].flatMap(i=>{
      const r=framed[i];
      return [[r.foot,r.center],[r.start,r.end]].map(pair=>pair.map(xy));
    });
  }

  // A run across several arms is one continuous thread. The first corner
  // takes longer so its individual tangents are easy to follow.
  function sequence([count,selected,,isolated]){
    let duration=1000;
    const passes=[];
    function pass(id,ms,label){
      passes.push({id,start:duration,ms,label});
      duration+=ms*count;
    }
    for(const [b,indices] of banks.entries()){
      if(isolated&&bank(selected)!==b)continue;
      const label=b?"Weaving display":"Weaving canopy";
      for(const i of indices)pass(i,passes.length?68:175,label);
      pass("span"+b,120,label);
    }
    if(!isolated)pass("seat",98,"Weaving seat");
    function sample(time){
      const result={label:"Timber frame"};
      for(const {id,start,ms,label} of passes){
        if(time<start)break;
        result[id]=min(count,(time-start)/ms);
        result.label=label;
      }
      return result;
    }
    return {duration,sample};
  }

  function plot({v,k,focus,projection,face,line,dot,anchor,accent,light,weave}){
    const {framed,seat}=geometry(v);
    const [count,selected,trace,detail]=v,active=bank(selected);
    const editing=k===0&&focus<0;
    const isolated=detail&&editing;
    const grips=[],limits=[];
    const offset=[[-1.64,.95,-.45],[.8,1.56,.15],[-1.23,-1.02,1.24],[1.48,-.45,-.82]];
    const drift=(g,i=0)=>{
      const d=clamp(k*1.26-(i%6)*.052,0,1),f=d*d*(3-2*d);
      return mul(offset[g],f);
    };
    const shaft=(g,box,move,kind="base",opacity=1)=>{
      const [c,u,w,h]=box,origin=plus(c,move);
      const timber=kind!=="base",hot=kind==="selected";
      const corners=[];
      for(const t of [-1,1])for(const s of [-1,1])for(const r of [-1,1])
        corners.push(plus(plus(plus(origin,u,r),w,s),h,t));
      const z=corners.map(p=>projection(p)[2]),near=z.indexOf(max(...z));
      // Separate end grain, edge and broad face. The selected member keeps
      // its wood colour even when its rule is highlighted in the drawing.
      const paint=kind==="post"?["#6a5035","#947453","#bd956e"]:hot?["#edce9e","#fbe4ba","#fff1cc"]:timber?
        ["#966748","#c8a279","#ebd2a6"]:["#2a3537","#394346","#485657"];
      for(const [idx,[a,b]] of [[1,2],[1,4],[2,4]].entries()){
        const path=[near,near^a,near^a^b,near^b].map(j=>corners[j]);
        face(g,path,{paint:paint[idx],color:hot?"#ffefd2":timber?"#f8ddb4":"#acbaba",
          width:hot?.91:timber?.66:.52,opacity,ink:110});
      }
      if(timber){
        for(const f of [-.54,.17,.63]){
          const edge=plus(plus(origin,w,f),h,near&4?1:-1);
          line(g,[plus(edge,u,-.98),plus(edge,u,.98)],{width:.43,color:"#69462b",opacity:.55*opacity,lift:.024});
        }
      }
    };
    const marks=(p,q,alpha=1)=>{
      if(k<.02)return;
      line(-1,[p,q],{color:"#b5ceca",width:.58,opacity:.46*k*alpha,dash:[3,5],lift:-20});
      dot(-1,p,1.4,{color:light,opacity:.6*k});
    };
    // Stable bounds keep the timber under the cursor while its angle changes.
    // Only the lengths of the members and the camera determine the frame.
    const bound=p=>limits.push(projection(p));
    if(!isolated){
      seat.forEach((box,j)=>{
        const move=drift(2,j);
        shaft(2,box,move,"base",.86);
        if(j%7===0)marks(box[0],plus(box[0],move));
        for(const sign of [-1,1])bound(plus(plus(box[0],move),box[1],sign));
      });
      // Three fixed boards beside the turning display and the front rail.
      for(const j of [96,78,97,28,3,23,43,20,106,102]){
        shaft(3,studyShapes.wood[j],drift(3,j),"base",.87);
      }
    }
    const progress=id=>weave?(weave[id]||0):count;
    // Keep completed tie points fixed. Clip only the live thread, starting
    // alternate passes from opposite ends, like a shuttle reversing direction.
    function string(p,q,o,w,color,fraction,reverse){
      if(fraction>=1){
        line(1,[p,q],{color,opacity:o,width:w,lift:.035});
      }else if(fraction>0){
        if(reverse)[p,q]=[q,p];
        const tip=lerp(p,q,fraction);
        line(1,[p,tip],{color:"#ddffff",opacity:1,width:1.25,halo:true,lift:12});
        dot(1,tip,2.4,{color:light,lift:13});
      }
    }
    for(const [b,indices] of banks.entries()){
      if(isolated&&active!==b)continue;
      const g=b?3:0,chosen=b===active;
      const ink=chosen||k>0?1:.71;
      const lift=drift(1);
      for(const [j,i] of indices.entries()){
        const r=framed[i],{center,foot,end,low}=r;
        const rib=ribs[i],move=drift(g,j);
        const pick=editing&&i===selected;
        const cut=isolated?low:foot;
        const lean=mul(rib.across,-.045);
        const bottom=plus(cut,lean),top=plus(plus(center,lean),vertical,isolated?.09:.22);
        const post=[lerp(bottom,top,.5),mul(sub(top,bottom),.5),mul(rib.across,.021),mul(rib.along,.046)];
        shaft(g,post,move,"post",ink*(pick?.97:.85));
        shaft(g,r.box,move,pick?"selected":"arm",ink);
        const pivot=plus(center,move);
        dot(g,pivot,pick?3:1.95,{color:pick?light:"#d4bc9b",lift:.09});
        marks(center,pivot);
        bound(plus(bottom,move));bound(plus(top,move));
        for(const angle of [-65,-35,0,35,65]){
          const edge=frame(i,angle);
          for(const p of [edge.start,edge.end]){
            bound(plus(p,move));
            if(k>0)bound(plus(p,lift));
          }
        }
        // The strung corners meet the post and arm on the same joint axis.
        // The selected section reads strongest, with the inner webs in
        // lighter ink. Selecting another rib never changes the geometry.
        if(count){
          const outer=j===0||j===indices.length-1,laid=progress(i);
          for(let l=1;l<=Math.ceil(laid);l++){
            const t=l/(count+1),[p,q]=tie(r,t).map(x=>plus(x,lift));
            string(p,q,pick?.98:outer?.62:.24,pick?1.04:.67,l%5?accent:light,laid-l+1,l%2===0);
            if(pick&&l%5===0&&laid>=l)for(const pt of [p,q])dot(1,pt,1.23,{color:light,lift:.14});
          }
          if(trace&&i===selected&&laid===count){
            line(1,at(61,t=>plus(curve(r,t),lift)),{color:"#e6ffff",halo:true,width:1.39,lift:.085});
          }
          for(const p of [low,end])marks(plus(p,move),plus(p,lift));
        }
        if(editing)grips[i]={end,center,along:mul(rib.along,rib.length),up:mul(vertical,rib.length)};
      }
      // Each run passes through matching stations on successive arms.
      // The strand is straight within a bay and changes direction only at wood.
      const runs=progress("span"+b);
      for(let l=0;l<runs;l++){
        const t=(l+.5)/count,selvage=l===0||l===count-1;
        const run=indices.map(i=>plus(lerp(framed[i].start,framed[i].end,t),lift));
        const reverse=l%2===1,travel=(runs-l)*(run.length-1);
        for(let j=1;j<run.length;j++){
          const hot=chosen&&(indices[j]===selected||indices[j-1]===selected);
          const segment=reverse?run.length-1-j:j-1;
          string(run[j-1],run[j],selvage?.98:hot?.94:.65,selvage?1.15:.81,selvage||l%5===0?light:accent,travel-segment,reverse);
        }
        if(l%4===0&&runs>=l+1)for(const p of run)dot(1,p,.97,{color:light,opacity:.8,lift:.08});
      }
      if(!count)anchor(1,plus(framed[selected].center,lift));
    }
    if(!isolated&&count){
      // Low run from the fixed seat rail to the outside display timber.
      const [a,d]=studyShapes.wood[6],r=framed[9];
      const laid=progress("seat");
      for(let j=0;j<laid;j++){
        const t=(j+.5)/count;
        string(plus(plus(a,d,2*t-1),drift(1)),plus(lerp(r.start,r.end,t),drift(1)),.56,.74,light,laid-j,j%2===1);
      }
    }
    return {grips,limits,isolated};
  }

  function mount(dock,values,change,view,paint){
    const stage=dock.parentElement.querySelector(".axon-stage");
    const dialog=dock.parentElement;
    dialog.classList.add("timber-study");
    if(values.length!==defaults().length)values.splice(0,values.length,...defaults());
    dock.innerHTML=`
      <div class="thread-detail">
        <svg viewBox="0 0 145 96" aria-hidden="true"></svg>
        <div><button class="envelope">Trace curve</button><button class="isolate">Isolate fan</button></div>
      </div>
      <div class="rib-picker">
        <div class="recipes"><button>Canopy</button><button>Display</button><button class="restore">Reset all</button></div>
        <div class="pick-rail" role="group" aria-label="Choose a timber"></div>
      </div>
      <div class="tuning"></div>`;
    const q=s=>dock.querySelector(s),groups=q(".recipes").children,select=q(".pick-rail");
    const inset=q("svg"),trace=q(".envelope"),isolate=q(".isolate");
    const layer=document.createElement("div");
    layer.className="rib-tips";
    stage.append(layer);
    const arc=document.createElementNS("http://www.w3.org/2000/svg","svg");
    arc.classList.add("timber-arc");
    layer.append(arc);
    const buttons=[];
    let drag,projected=[],lastBank=-1,canEdit=false;

    // Playback belongs to this open study, independent of camera motion.
    // Neither seeking nor pausing changes the design's actual thread count.
    const invite=stage.querySelector("#axon-invite");
    const strip=document.createElement("div");
    strip.className="weave-strip";strip.hidden=true;
    strip.innerHTML='<button class="weave-play">Replay weave</button>'+
      '<input type="range" class="weave-time" aria-label="Weaving progress" min="0" step="1" hidden>'+
      '<button class="weave-skip" hidden>Skip</button>';
    const [playhead,seek,skip]=strip.children;
    invite.before(strip);strip.append(invite);
    let weave,plan,elapsed=0,previous=null,request=0,paused=false,lastDrawn=-1;
    function renderTime(){
      weave=plan?.sample(elapsed);
      seek.value=elapsed;
      if(plan)seek.setAttribute("aria-valuetext",weave.label+", "+round(elapsed*100/plan.duration)+"%");
      seek.style.setProperty("--laid",100*elapsed/(plan?.duration||1)+"%");
      const drawn=weave?Math.floor(weave[values[1]]||0):values[0];
      if(drawn!==lastDrawn)section();
    }
    function controls(){
      playhead.textContent=!plan?"Replay weave":paused?"Resume":"Pause";
      seek.hidden=skip.hidden=!plan;
      playhead.hidden=!values[0];
    }
    function finish(){
      cancelAnimationFrame(request);request=0;
      plan=null;paused=false;elapsed=0;previous=null;
      renderTime();controls();
    }
    function tick(time){
      // Don't race through a whole group after a tab has been backgrounded.
      if(previous!==null)elapsed+=min(50,time-previous);
      previous=time;
      if(elapsed>=plan.duration)finish();
      else{
        renderTime();
        request=requestAnimationFrame(tick);
      }
      paint();
    }
    function start(){
      if(!values[0]||plan)return;
      plan=sequence(values);seek.max=plan.duration;
      renderTime();controls();
      request=requestAnimationFrame(tick);
    }
    function pause(){
      if(!plan||paused)return;
      paused=true;previous=null;cancelAnimationFrame(request);request=0;
      controls();
    }
    playhead.onclick=()=>{
      if(!plan)start();
      else if(paused){
        paused=false;controls();request=requestAnimationFrame(tick);
      }else pause();
      paint();
    };
    seek.oninput=()=>{
      pause();elapsed=Number(seek.value);
      renderTime();paint();
    };
    skip.onclick=()=>{finish();paint()};

    const tilt=experiment.range(["Timber tilt",-65,65,0,"°"],value=>rotate(values[1],value));
    const step=experiment.range(["Fan step",-20,20,10,"°"],value=>{
      const group=banks[bank(values[1])],mid=(group.length-1)/2;
      // Redistribute the bank evenly, retaining its average inclination.
      const span=Math.abs(value*mid);
      const mean=clamp(group.reduce((s,i)=>s+values[4+i],0)/group.length,-65+span,65-span);
      group.forEach((i,j)=>values[4+i]=round(mean+(j-mid)*value));
      sync();
    });
    const count=experiment.range(["Threads",0,64,32,""],n=>{finish();values[0]=n;sync()});
    q(".tuning").append(tilt.el,step.el,count.el);
    function rotate(i,value){
      values[1]=i;
      values[4+i]=clamp(round(value),-65,65);
      sync();
    }
    function choose(i){
      values[1]=i;
      sync();
    }
    function sync(notify=true){
      const [n,i,overlay,solo]=values,b=bank(i),group=banks[b];
      const delta=group.map((j,k)=>values[4+j]-values[4+group[k-1]]).slice(1);
      const even=delta.every(d=>d===delta[0]);
      const set=(node,on)=>node.setAttribute("aria-pressed",String(!!on));
      if(b!==lastBank){
        lastBank=b;select.replaceChildren();
        for(const j of group){
          const btn=document.createElement("button");
          btn.textContent=number(j);btn.setAttribute("aria-label",name(j)+" timber "+number(j));
          btn.onclick=()=>choose(j);
          select.append(btn);
        }
      }
      for(const j of [0,1])set(groups[j],b===j);
      group.forEach((j,k)=>set(select.children[k],i===j));
      for(const [j,tip] of buttons.entries()){
        set(tip,j===i);tip.querySelector("span").textContent=number(j)+" · "+values[4+j]+"°";
        tip.setAttribute("aria-label",name(j)+" timber "+number(j)+", "+values[4+j]+" degrees. Drag or use arrow keys to rotate.");
      }
      set(trace,overlay);set(isolate,solo);
      trace.disabled=n===0;
      isolate.textContent=solo?"Whole frame":"Isolate fan";
      tilt.update(values[4+i]);count.update(n);
      step.update(clamp(round((values[4+group.at(-1)]-values[4+group[0]])/(group.length-1)),-20,20));
      if(!even||Math.abs(delta[0])>20){
        step.el.querySelector("output").textContent="Mixed";
        step.el.querySelector("input").setAttribute("aria-valuetext","Mixed angles. Adjust to space evenly.");
      }
      section();controls();
      if(notify)change();
    }
    function section(){
      const [n,i,overlay]=values;
      lastDrawn=weave?Math.floor(weave[i]||0):n;
      // Live section normal to the selected timber, using the same tie points.
      const r=frame(i,values[4+i]),rib=ribs[i];
      const scale=i<6?33:49;
      const xy=p=>{
        const u=sub(p,r.center);
        return [(72+u.reduce((s,x,j)=>s+x*rib.along[j],0)*scale).toFixed(2),(37-u[1]*scale).toFixed(2)];
      };
      const poly=(points,c)=>'<polyline class="'+c+'" points="'+points.map(p=>xy(p).join(",")).join(" ")+'"/>';
      inset.innerHTML='<path d="M0 37H145 M72 0V96"/>'+
        Array.from({length:lastDrawn},(_,l)=>poly(tie(r,(l+1)/(n+1)),"strand")).join("")+
        poly([r.low,r.center],"post")+poly([r.start,r.end],"wood")+
        (overlay&&n&&lastDrawn===n?poly(at(40,t=>curve(r,t)),"edge"):"")+'<circle cx="72" cy="37" r="2.5"/>';
    }
    groups[0].onclick=()=>choose(0);groups[1].onclick=()=>choose(6);
    groups[2].onclick=()=>{
      finish();values.splice(0,values.length,...defaults());sync();view();
    };
    trace.onclick=()=>{values[2]=+!values[2];sync()};
    isolate.onclick=()=>{finish();values[3]=+!values[3];sync();view()};
    const endpoint=(p,a)=>[0,1].map(j=>p.center[j]+p.along[j]*cos(a*rad)+p.up[j]*sin(a*rad));
    function down(e,i,target,fraction=1){
      const p=projected[i];
      if(!canEdit||drag||e.button||!p)return;
      target.setPointerCapture(e.pointerId);
      drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,i,p,fraction,angle:values[4+i]};
      layer.classList.add("turning");
      choose(i);
    }
    function move(e){
      if(e.pointerId!==drag?.pointer)return;
      const {x,y,i,p,fraction,angle}=drag;
      const [ox,oy]=endpoint(p,angle);
      const dx=(e.clientX-x)/fraction,dy=(e.clientY-y)/fraction;
      // Invert the projected circular path, including edge-on views. A
      // slight continuity preference prevents jumps at the far silhouette.
      let best=Infinity,tilt=angle;
      for(let a=-65;a<=65;a++){
        const [u,v]=endpoint(p,a);
        const error=(u-ox-dx)**2+(v-oy-dy)**2+.008*(a-values[4+i])**2;
        if(error<best){best=error;tilt=a}
      }
      if(tilt!==values[4+i])rotate(i,tilt);
    }
    function release(e){
      if(e.pointerId!==drag?.pointer)return;
      drag=null;layer.classList.remove("turning");change();
    }
    for(const i of ribs.keys()){
      const tip=document.createElement("button");
      tip.className="model-grip";tip.hidden=true;tip.innerHTML="<span></span>";
      tip.onpointerdown=e=>{
        // Touch targets can overlap in a foreshortened fan. Choose the
        // closest visible centre, preferring the selected one on a tie.
        const box=stage.getBoundingClientRect();
        let index=i,best=Infinity;
        for(const j of banks[bank(i)]){
          if(!projected[j])continue;
          const [x,y]=projected[j].end;
          const d=hypot(x-e.clientX+box.left,y-e.clientY+box.top);
          if(d<best||d===best&&j===values[1]){best=d;index=j}
        }
        down(e,index,tip);
      };
      tip.onpointermove=move;
      tip.onlostpointercapture=tip.onpointercancel=release;
      tip.onclick=e=>{if(!e.detail)choose(i)};
      tip.onkeydown=e=>{
        const delta={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[e.key];
        if(!delta)return;
        e.preventDefault();rotate(i,values[4+i]+delta*(e.shiftKey?5:1));
      };
      layer.append(tip);buttons.push(tip);
    }
    function pick(e){
      if(!canEdit||e.button||e.shiftKey||drag)return false;
      const rect=stage.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
      let distance=e.pointerType==="touch"?12:8,winner;
      projected.forEach(({center:[u,v],end},i)=>{
        const dx=end[0]-u,dy=end[1]-v;
        const f=clamp(((x-u)*dx+(y-v)*dy)/(dx*dx+dy*dy||1),-1,1);
        const d=hypot(x-u-dx*f,y-v-dy*f);
        if(d<distance&&Math.abs(f)>.23){winner=[i,f];distance=d}
      });
      if(!winner)return false;
      down(e,winner[0],e.currentTarget,winner[1]);return true;
    }
    function locate(grips,hide){
      projected=grips||[];
      canEdit=!hide&&projected.length>0;
      strip.hidden=!canEdit;
      // Project the actual orbit of the tip, so the guide follows pan,
      // zoom and view direction. The short bright segment measures this edit.
      if(drag&&canEdit&&projected[drag.i]){
        const p=projected[drag.i];
        const path=(a,b)=>at(61,t=>endpoint(p,a+(b-a)*t).join(",")).join(" ");
        arc.innerHTML='<polyline points="'+path(-65,65)+'"/><polyline class="swept" points="'+path(drag.angle,values[4+drag.i])+'"/>'+
          at(13,(_,j)=>{
            const [x,y]=endpoint(p,(j-6)*10);
            return '<circle cx="'+x+'" cy="'+y+'" r="'+(j===6?2.7:1.45)+'"/>';
          }).join("");
      }else if(arc.firstChild)arc.replaceChildren();
      for(const [i,btn] of buttons.entries()){
        const p=projected[i];
        btn.hidden=!(p&&canEdit&&(!weave||paused||drag)&&bank(i)===bank(values[1])&&
           p.end[0]>0&&p.end[0]<stage.clientWidth&&p.end[1]>0&&p.end[1]<stage.clientHeight);
        if(btn.hidden)continue;
        const [x,y]=p.end;
        btn.style.left=x+"px";btn.style.top=y+"px";
        btn.classList.toggle("west",x>stage.clientWidth*.61);
      }
    }
    sync(false);
    return {locate,move,release,pick,start,stopSweep:pause,get weave(){return weave},
      whole(){finish();if(values[3]){values[3]=0;sync(false)}},
      stop(){
        cancelAnimationFrame(request);strip.after(invite);strip.remove();
        layer.remove();dialog.classList.remove("timber-study");
      }};
  }
  return {mount,plot,key,defaults};
})();
