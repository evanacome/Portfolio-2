"use strict";
// A small direct-manipulation drawing for each design problem.
// Its point controls two parameters. The ranges and the plate read the same values.
const experiment=(()=>{
  const recipes={
    screen:{axes:[2,3],action:"Move the sun",sweep:"Sun path",options:[["Veiled",[14,16,-37,19]],["Porous",[53,7,29,52]]]},
    station:{axes:[1,0],action:"Shape the crest",sweep:"Crest",options:[["Low span",[52,26,20,6]],["High span",[135,73,42,12]]]},
    ridge:{axes:[2,3],action:"Bend the ridge",sweep:"Bend",options:[["Gather",[80,-71,-52,121]],["Fan out",[43,58,68,93]]]},
    rooms:{axes:[0,1],action:"Shift the eye",sweep:"Eye path",options:[["Close",[43,-28,63,127]],["Deep",[-50,24,152,65]]]},
    room:{axes:[0,1],action:"Move the viewer",sweep:"Walk",options:[["Seated",[72,114,-19,81]],["Standing",[33,176,7,36]]]}
  };
  const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
  const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/(n-1),i)).join("");
  const line=(x,y,u,v,c="",opacity=.54)=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" class="'+c+'" opacity="'+opacity+'"/>';
  const circle=(x,y,r,c="")=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="'+c+'"/>';
  const trace=(points,c="")=>'<polyline points="'+points+'" class="'+c+'"/>';
  const path=(d,c="")=>'<path d="'+d+'" class="'+c+'"/>';
  function diagram(kind,v,x,y){
    const grid=series(9,t=>line(10+t*200,10,10+t*200,88,"",.13))+series(5,t=>line(10,10+78*t,210,10+78*t,"",.13));
    let art="";
    if(kind==="station"){
      const profile=t=>{const f=t<v[1]/100?t*100/v[1]:(1-t)*100/(100-v[1]);return 88-(88-y)*f*f*(3-2*f)};
      art=series(v[2]+1,t=>line(10+t*200,88,10+t*200,profile(t),"",.38));
      art+=trace(series(75,t=>(10+t*200)+","+profile(t)+" "),"active");
    }else if(kind==="screen"){
      const R=74/v[1]*Math.sqrt(v[0]/(100*Math.PI));
      art=series(v[1],t=>series(5,s=>circle(73+t*74,58+s*7,Math.min(R,3.4),"hole")));
      for(let i=-1;i<2;i++)art+=line(x,y,110+i*29,58,"active",.8);
      art+=path("M10 82 Q110 -53 210 82","ghost")+circle(x,y,10,"active");
    }else if(kind==="ridge"){
      art=series(Math.round(v[0]/2),t=>{
        const u=t+v[1]*.01*Math.sin(t*2*Math.PI)/(2*Math.PI),a=38+144*u;
        const z=83-((88-y)*.76+16)*(.5+.34*Math.sin(u*6-1)+.16*Math.cos(u*13));
        const b=a+(x-110)*.29*Math.cos(u*4-1);
        return path("M"+a+" 88 Q"+a+" "+z+" "+b+" "+z);
      });
    }else if(kind==="rooms"){
      const k=v[3]/(v[3]+v[2]*1.55);
      for(const i of [10,210])for(const j of [10,88])art+=line(i,j,x,y,"active",.84);
      art+=series(5,t=>{const s=k+(1-k)*t;return '<rect x="'+(x+s*(10-x))+'" y="'+(y+s*(10-y))+'" width="'+(200*s)+'" height="'+(78*s)+'" opacity=".62"/>';});
    }else{
      art=series(11,t=>{
        const a=(v[2]+(t-.5)*v[3])*Math.PI/180;
        return line(x,y,x+Math.sin(a)*55,y-Math.cos(a)*55,"active",.65);
      });
      for(const b of [30,50,70])art+=line(10,b,62,b)+line(158,b,210,b);
    }
    return grid+art+line(x,1,x,97,"ghost")+line(2,y,218,y,"ghost")+circle(x,y,7,"grip")+circle(x,y,2,"center");
  }
  function range([title,lo,hi,initial,units],change){
    const el=document.createElement("label");
    el.className="variable";
    el.innerHTML='<span></span><output></output><input type="range">';
    const input=el.lastElementChild;
    el.firstElementChild.textContent=title;
    input.setAttribute("aria-label",title);
    input.min=lo;input.max=hi;
    const update=value=>{
      input.value=value;
      input.setAttribute("aria-valuetext",value+units);
      el.querySelector("output").textContent=value+units;
      input.style.setProperty("--position",100*(value-lo)/(hi-lo)+"%");
    };
    input.oninput=()=>change(+input.value);
    update(initial);
    return {el,update};
  }
  function mount(dock,spec,values,change){
    const {kind,controls}=spec,{axes:[a,b],action,options,sweep}=spec.recipe||recipes[kind];
    const initial=controls.map(c=>c[3]),sets=[["Original",initial],...options];
    dock.innerHTML='<div class="gesture"><svg class="mapper" viewBox="0 0 220 98" preserveAspectRatio="none" role="group" tabindex="0"></svg></div>'+
      '<div class="variations"><div class="gesture-title"><span>'+action+'</span><button class="sweep" type="button"></button></div><div class="recipes"></div></div><div class="tuning"></div>';
    const map=dock.querySelector(".mapper"),play=dock.querySelector(".sweep"),presets=dock.querySelector(".recipes");
    map.setAttribute("aria-label",action+". Drag or use arrow keys for "+controls[a][0]+" and "+controls[b][0]+".");
    let tick=0,drag=null;
    const norm=i=>(values[i]-controls[i][1])/(controls[i][2]-controls[i][1]);
    const value=(i,f)=>Math.round(controls[i][1]+clamp(f,0,1)*(controls[i][2]-controls[i][1]));
    function stop(){
      cancelAnimationFrame(tick);tick=0;
      play.textContent="▷ "+sweep;
      play.setAttribute("aria-pressed","false");
      play.setAttribute("aria-label","Animate "+sweep.toLowerCase());
    }
    const fields=controls.map((c,i)=>range(c,n=>{stop();values[i]=n;sync()}));
    for(const f of fields)dock.lastElementChild.append(f.el);
    for(const [title,set] of sets){
      const button=document.createElement("button");
      button.textContent=title;
      button.onclick=()=>{stop();values.splice(0,values.length,...set);sync()};
      presets.append(button);
    }
    function sync(send=true){
      fields.forEach((f,i)=>f.update(values[i]));
      sets.forEach(([,set],i)=>presets.children[i].setAttribute("aria-pressed",String(values.every((n,j)=>n===set[j]))));
      map.innerHTML=(spec.diagram||((...rest)=>diagram(kind,...rest)))(values,10+200*norm(a),88-78*norm(b));
      if(send)change();
    }
    function move(e){
      if(drag!==e.pointerId)return;
      const r=map.getBoundingClientRect();
      values[a]=value(a,((e.clientX-r.left)/r.width*220-10)/200);
      values[b]=value(b,(88-(e.clientY-r.top)/r.height*98)/78);
      sync();
    }
    map.onpointerdown=e=>{
      if(e.button!==0||drag!==null)return;
      stop();drag=e.pointerId;map.setPointerCapture(drag);move(e);
    };
    map.onpointermove=move;
    map.onlostpointercapture=map.onpointercancel=()=>{drag=null};
    map.onkeydown=e=>{
      const delta={ArrowLeft:[a,-1],ArrowRight:[a,1],ArrowUp:[b,1],ArrowDown:[b,-1]}[e.key];
      if(!delta)return;
      e.preventDefault();stop();const [i,d]=delta;
      values[i]=value(i,norm(i)+d*(e.shiftKey?.1:.02));sync();
    };
    play.onclick=()=>{
      if(tick){stop();change();return}
      const start=performance.now(),from=norm(a),alt=norm(b);
      let last=0;
      const frame=now=>{
        if(now-last>45){
          const u=(now-start)/10500*Math.PI*2,r=Math.min(1,u*2);
          values[a]=value(a,from*(1-r)+(.5+.48*Math.sin(u))*r);
          if(kind==="screen"||kind==="rooms")values[b]=value(b,alt*(1-r)+(.12+.78*Math.cos(u)**2)*r);
          sync();last=now;
        }
        tick=requestAnimationFrame(frame);
      };
      play.textContent="Ⅱ Pause";play.setAttribute("aria-pressed","true");
      play.setAttribute("aria-label","Pause animation");
      tick=requestAnimationFrame(frame);
    };
    // A model-space grip follows the corresponding 3D feature as the view orbits.
    // Dragging changes the two axes relative to the initial pick, with no jump.
    const knob=document.createElement("button"),stage=dock.parentElement.querySelector(".axon-stage");
    knob.className="model-grip";knob.hidden=true;
    knob.setAttribute("aria-label",map.getAttribute("aria-label"));
    knob.innerHTML="<span>"+action+"</span>";
    stage.append(knob);
    let start;
    knob.onpointerdown=e=>{
      if(e.button||start)return;
      stop();knob.setPointerCapture(e.pointerId);
      start={x:e.clientX,y:e.clientY,u:norm(a),v:norm(b),id:e.pointerId};
    };
    knob.onpointermove=e=>{
      if(!start||start.id!==e.pointerId)return;
      const width=stage.clientWidth,height=stage.clientHeight;
      const u=(e.clientX-start.x)/Math.min(width*.66,height*.84,430);
      const v=(start.y-e.clientY)/Math.min(height*.55,270);
      values[a]=value(a,start.u+u);
      values[b]=value(b,start.v+v);
      sync();
    };
    knob.onlostpointercapture=knob.onpointercancel=()=>{start=null;change()};
    knob.onkeydown=map.onkeydown;
    knob.onclick=()=>{knob.focus({preventScroll:true})};

    function locate(p,hide){
      knob.hidden=!start&&(hide||!!tick||!p||p[0]<0||p[0]>stage.clientWidth||p[1]>stage.clientHeight-35||p[1]<0);
      if(knob.hidden||!p)return;
      knob.style.left=clamp(p[0],21,stage.clientWidth-21)+"px";
      knob.style.top=clamp(p[1],16,stage.clientHeight-22)+"px";
      knob.classList.toggle("west",p[0]>stage.clientWidth*.6);
      knob.querySelector("span").textContent=start?controls[a][0]+" "+values[a]+controls[a][4]+" · "+controls[b][0]+" "+values[b]+controls[b][4]:action;
    }
    // A part chosen on the model itself: take its values, then play one of them through.
    function choose({values:next,play:[i,from,to]}){
      stop();
      const begin=performance.now(),still=matchMedia("(prefers-reduced-motion:reduce)").matches;
      const step=now=>{
        const t=still?1:clamp((now-begin)/1500,0,1);
        values.splice(0,values.length,...next);
        values[i]=Math.round(from+(to-from)*t*t*(3-2*t));
        tick=t<1?requestAnimationFrame(step):0;
        sync();
      };
      step(begin);
    }
    stop();sync(false);
    return {stop(){stop();knob.remove()},stopSweep:stop,locate,choose};
  }
  return {mount,range};
})();

// The editor stores six independent displacements in the original drawing units.
function facadeLab(dialog,dock,base,restore,actions){
  const stage=dialog.querySelector(".axon-stage"),canvas=stage.querySelector("canvas");
  const layer=document.createElement("div");
  layer.className="attractors";
  stage.append(layer);
  const initial={dx:0,dy:0,radius:370,flare:0};
  const points=velareWrap.controls().map((origin,i)=>({...initial,...restore?.points?.[i],...origin}));
  let index=restore?.index||0,editing=true,wrapped,drag,comparison=false,angle=146;
  const original=[{...base[0],displacement:new Float32Array(base[0].vertices.length/3)},...base.slice(1)];
  const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
  const title=i=>String(i).padStart(2,"0");
  const changed=p=>p.dx||p.dy||p.flare;
  const fmt=x=>x>0?"+"+x:String(x);
  dock.innerHTML='<div class="point-tools"><div class="point-info"><strong></strong><output></output></div>'+
    '<div class="point-settings"></div><div class="point-reset"><button>Reset point</button><button>Reset all</button></div>'+
    '<button class="wrap-design">Wrap façade <span aria-hidden="true">↗</span></button></div>'+
    '<div class="wrap-tools" hidden><button class="edit-design">Edit points</button><span></span><button class="compare-design">View original</button></div>';
  const tools=dock.firstElementChild,after=dock.lastElementChild,info=tools.firstElementChild;
  const reset=tools.querySelector(".point-reset"),compare=after.lastElementChild;
  const radius=experiment.range(["Influence",220,540,370,""],n=>{points[index].radius=n;refresh()});
  const opening=experiment.range(["Flare",-35,100,0,"%"],n=>{points[index].flare=n;refresh()});
  tools.querySelector(".point-settings").append(radius.el,opening.el);
  function refresh(){
    const p=points[index];
    info.firstElementChild.textContent="Point "+title(index+1)+" / "+title(points.length);
    info.lastElementChild.textContent="Δx "+fmt(p.dx)+"   Δy "+fmt(-p.dy);
    radius.update(p.radius);opening.update(p.flare);
    [...layer.children].forEach((el,i)=>el.setAttribute("aria-pressed",i===index?"true":"false"));
    velareWrap.setPoints(points);
    actions.redraw();
  }
  function move(i,x,y){
    const p=points[i],len=Math.hypot(x,y)||1,scale=Math.min(1,172/len);
    p.dx=Math.round(clamp(x*scale,50-p.x,1534-p.x));
    p.dy=Math.round(clamp(y*scale,50-p.y,1174-p.y));
    // Leave a usable target around every handle, even on a narrow touch screen.
    for(const other of points){
      if(p===other)continue;
      const u=p.x+p.dx-other.x-other.dx,v=p.y+p.dy-other.y-other.dy,d=Math.hypot(u,v);
      if(d>0&&d<126){p.dx+=Math.round(u*(126/d-1));p.dy+=Math.round(v*(126/d-1))}
    }
    refresh();
  }
  for(const [i,p] of points.entries()){
    const knob=document.createElement("button");
    knob.className="attractor";
    knob.innerHTML='<i aria-hidden="true"></i><span>'+title(i+1)+'</span>';
    knob.setAttribute("aria-label","Move façade point "+title(i+1)+". Use the arrow keys or drag.");
    knob.onpointerdown=e=>{
      if(e.button!==0||drag||!velareWrap.box)return;
      index=i;drag={id:e.pointerId,x:e.clientX,y:e.clientY,dx:p.dx,dy:p.dy};
      knob.setPointerCapture(e.pointerId);refresh();
    };
    knob.onlostpointercapture=knob.onpointercancel=()=>{drag=null};
    knob.onpointermove=e=>{
      if(!drag||drag.id!==e.pointerId)return;
      move(i,drag.dx+(e.clientX-drag.x)/velareWrap.box.unit,drag.dy+(e.clientY-drag.y)/velareWrap.box.unit);
    };
    knob.onfocus=()=>{index=i;refresh()};
    knob.onclick=()=>{index=i;refresh()};
    knob.onkeydown=e=>{
      const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
      if(!delta)return;
      e.preventDefault();index=i;const step=e.shiftKey?24:6;
      move(i,p.dx+delta[0]*step,p.dy+delta[1]*step);
    };
    layer.append(knob);
  }
  function locate(){
    const b=velareWrap.box;
    [...layer.children].forEach((button,i)=>{
      const p=points[i];
      button.style.left=(b.x+(p.x+p.dx)*b.unit)+"px";
      button.style.top=(b.y+(p.y+p.dy)*b.unit)+"px";
      button.style.setProperty("--falloff",p.radius*2*b.unit+"px");
      button.classList.toggle("altered",!!changed(p));
    });
  }
  function mode(flat){
    editing=flat;
    dialog.classList.toggle("flat-facade",flat);
    layer.hidden=tools.hidden=!flat;after.hidden=flat;
    canvas.inert=flat;
  }
  function edit(){
    mode(true);refresh();actions.edit(base);
  }
  function wrap(play=true){
    const edited=points.filter(changed),p=changed(points[index])?points[index]:edited.at(-1);
    angle=p?360*(p.x+p.dx)/1584:146;
    wrapped=velareWrap.apply(base,points);
    comparison=false;compare.hidden=!edited.length;compare.textContent="View original";
    compare.setAttribute("aria-pressed","false");
    after.classList.toggle("show-change",!!edited.length);
    after.querySelector("span").textContent=edited.length?edited.length+" point"+(edited.length===1?"":"s")+" adjusted":"Original façade";
    mode(false);actions.wrap(wrapped,play);
  }
  reset.firstElementChild.onclick=()=>{Object.assign(points[index],initial);refresh()};
  reset.lastElementChild.onclick=()=>{points.forEach(p=>Object.assign(p,initial));refresh()};
  tools.lastElementChild.onclick=()=>wrap();
  after.firstElementChild.onclick=edit;
  compare.onclick=()=>{
    comparison=!comparison;
    compare.textContent=comparison?"View changes":"View original";
    compare.setAttribute("aria-pressed",String(comparison));
    after.classList.toggle("show-change",!comparison);
    after.querySelector("span").textContent=comparison?"Original façade":"Edited façade";
    actions.compare(comparison?original:wrapped);
  };
  return {base,edit,wrap,locate,get editing(){return editing},get angle(){return angle},
    snapshot:()=>({points,index,editing}),
    stop(){canvas.inert=false;layer.remove();dialog.classList.remove("flat-facade")}
  };
}
