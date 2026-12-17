"use strict";
// Orthographic drafting for the process studies. A mark is a 3D path with its own
// line weight, hierarchy and drawing order. Only explanatory geometry is plotted.
function timberTransform([x,y,z],values){
  const t=Math.max(0,Math.min(1,y/2.4));
  const a=t*values[1]*Math.PI/180,m=1+t*(values[2]/100-1);
  return [m*(x*Math.cos(a)-(z+.8)*Math.sin(a)),y,m*(x*Math.sin(a)+(z+.8)*Math.cos(a))-.8];
}
const processDrawing=(()=>{
 const {sin,cos,PI,abs,min,max,hypot}=Math;
 const tau=2*PI,clamp=x=>max(0,min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
 const mix=(a,b,t)=>a+(b-a)*t,lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i/max(1,n-1),i));
 const add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,s)=>a.map(v=>s*v);
 const soft={ink:180,width:.55},hair={ink:155,width:.58},axis={ink:161,width:.64,dash:[3,4]},bold={ink:64,width:1.12};
 function sample(path,t){
   const i=clamp(t)*(path.length-1),j=min(Math.floor(i),path.length-2);
   return lerp(path[j],path[j+1],i-j);
 }
 function draw(canvas,spec,state,w,h,compact,focus,plate=false){
   if(spec.kind==="rooms")return roomDrawing.draw(canvas,spec,state,w,h,compact,focus,plate);
   const ctx=canvas.getContext("2d",{alpha:false});
   const {kind,palette:{accent,light}}=spec, k=state.amount, v=state.values||spec.controls.map(c=>c[3]);
   const a=state.yaw*PI/180,b=state.pitch*PI/180,ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b);
   const side=[ca,0,-sa];
   const projection=([x,y,z])=>[x*ca-z*sa,(x*sa+z*ca)*sb-y*cb,(x*sa+z*ca)*cb+y*sb];
   const marks=[],leaders=[[],[],[],[]];
   let visibleThrough=0,grip;
   const handle=p=>{grip=projection(p)};
   let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
   function mark(group,path,style={}){
     if(!path.length||style.opacity===0)return;
     const p=path.map(projection);
     let d=0;
     for(const [x,y,z] of p){
       x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y);d+=z;
       if(group>=0&&style.anchor!==false)leaders[group].push(x,y);
     }
     marks.push({group,p,d:style.depth??(d/p.length+(style.lift||0)),style});
   }
   function anchor(group,...path){
     leaders[group]=path.flatMap(q=>projection(q).slice(0,2));
   }
   const line=(g,p,style)=>mark(g,p,style);
   const face=(g,p,style)=>mark(g,p,{fill:253,closed:true,...style});
   const dot=(g,p,r=2,style)=>mark(g,[p],{radius:r,fill:255,ink:78,...style});
   function beam(g,p,q,diameter,style){
     mark(g,[p,q],{tube:diameter,ink:95,...style});
   }
   function slab(g,ring,bottom,top,style={}){
     const up=ring.map(([x,z])=>[x,top,z]),low=ring.map(([x,z])=>[x,bottom,z]);
     for(let i=0;i<ring.length;i++){
      const j=(i+1)%ring.length;
      const dx=ring[j][0]-ring[i][0],dz=ring[j][1]-ring[i][1];
      face(g,[up[i],up[j],low[j],low[i]],{ink:122,width:.7,fill:abs(dx)>abs(dz)?244:249,...style});
     }
     const depth=(max(...ring.map(([x,z])=>x*sa+z*ca))-min(...ring.map(([x,z])=>x*sa+z*ca)));
     face(g,sb>=0?up:low,{ink:82,width:.88,fill:253,lift:depth*.63*abs(cb),...style});
   }
   function quad(g,p,style){
     face(g,p,style);
   }
   // Project a sampling plane in model coordinates so its ticks track the orbit.
   function datum(screen,compact){
     const box={
       screen:[28,49,-.2,10],station:[74,81,-1,12],
       ridge:[9.5,8.7,-5*k-.18,12],timber:[2.55,3.3,-.16-k*.9,10],
       room:[3,5.8,-1.5*k,8]
     }[kind];
     if(!box)return;
     const [dx,dz,y,n]=box,pt=(u,v)=>screen(projection([u*dx,y,v*dz]));
     ctx.save();
     ctx.globalAlpha=(focus<0?1:.28)*(compact?.7:1);
     const line=(a,b,color,weight)=>{ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()};
     for(let i=-n;i<=n;i++){
       const t=i/n,color=i===0?"#495354":i%4?"#222627":"#383f41";
       line(pt(t,-1),pt(t,1),color,.58);line(pt(-1,t),pt(1,t),color,.58);
       if(i%2===0)for(let j=-n;j<=n;j+=2){
         const [x,z]=pt(t,j/n);ctx.fillStyle="#798589";ctx.fillRect(x-.66,z-.66,1.32,1.32);
       }
     }
     for(const u of [-1,1])for(const v of [-1,1]){
       const start=pt(u,v);
       line(pt(u*.96,v),pt(u*1.04,v),"#f4e7d2",1);line(pt(u,v*.96),pt(u,v*1.04),"#f4e7d2",1);
       if(kind==="timber")continue;
       const target=screen(projection([u*dx,({station:27+130*k,screen:31+61*k,room:3.32,ridge:13+6*k})[kind],v*dz]));
       ctx.setLineDash([2,5]);line(start,target,"#667477",.61);ctx.setLineDash([]);
       ctx.fillStyle=accent;ctx.fillRect(target[0]-1.1,target[1]-1.1,2.2,2.2);
     }
     ctx.restore();
   }
   // Section cuts, panel seams and construction marks get distinct ink weights.
   function silver(ink){
     return ink<82?"#fffaf0":ink<105?"#dae1e1":ink<134?"#a5b2b8":ink<163?"#7f8f97":"#626e75";
   }
   function surface(t,P,group){
     if(t.radius)return t.color||accent;
     if(t.fill<200)return group===1?accent:"#b3bfc3";
     if(t.holes){
       const g=ctx.createLinearGradient(...P[1],...P[3]);
       g.addColorStop(0,"#d9dbd5");g.addColorStop(.5,"#879398");g.addColorStop(1,"#444e55");return g;
     }
     if(kind==="station"&&group===2&&t.fill===251){
       const g=ctx.createLinearGradient(0,h*.1,w,h*.72);
       g.addColorStop(0,"#121719");g.addColorStop(.5,"#39474e");g.addColorStop(1,"#14191a");return g;
     }
     return t.fill<235?"#525e62":t.fill<=241?"#37434a":t.fill<=245?"#283137":t.fill<251?"#1c2327":"#111619";
   }
   function render(){
     const sx=x1-x0,sy=y1-y0,margin=max(178,min(280,w*.18))+w*.03+32;
     const width=compact?w*mix(.87,.79,k):mix(w*.84,w-2*margin,clamp(k*2.5));
     const fit=min(width/max(.01,sx),h*.89/max(.01,sy))*state.zoom;
     const [crop,offset]=spec.crop||[.90,0],opening=plate?1:(state.opening||0);
     const frame=plate?h:min(h,w*.94*1340/700);
     const target=frame*crop/sy;
     const s=plate?target:mix(fit,target,state.opening||0);
     // With the notes tucked away, balance the wide buildings in the phone's portrait view.
     const settle=compact&&h>w&&(kind==="screen"||kind==="station")?
       max(0,min(22,(h-sy*s)*.15))*(1-ease(k*4))*(1-opening):0;
     const cx=w*.5+state.dx-(x0+x1)*s/2+frame*offset*opening,cy=h*.5+settle+state.dy-(y0+y1)*s/2;
     const ratio=canvas.width/w;
     ctx.setTransform(ratio,0,0,ratio,0,0);
     ctx.fillStyle="#0b0c0d";ctx.fillRect(0,0,w,h);
     ctx.lineCap="round";ctx.lineJoin="round";
     const px=plate?2.4:compact?.88:1;
     const screen=([x,y])=>[cx+x*s,cy+y*s];
     datum(screen,compact);
     marks.sort((a,b)=>a.d-b.d);
     for(const {group,p,style:t} of marks){
       if(t.minScale&&s<t.minScale)continue;
       const P=p.map(screen),ink=t.ink??91,lw=(t.width??.84)*px*(ink<83?1.27:ink>156?.79:1);
       const weak=focus!==-1&&focus!==group;
       const visibility=(t.opacity??1)*(weak?.135:1);
       const active=group===focus&&focus>=0;
       ctx.globalAlpha=visibility;
       const stroke=t.color||(active&&ink<130?light:silver(ink));
       ctx.lineWidth=lw;ctx.strokeStyle=stroke;ctx.setLineDash(t.dash||[]);
       ctx.beginPath();
       if(t.radius)ctx.arc(...P[0],t.radius*px,0,tau);
       else{ctx.moveTo(...P[0]);for(let j=1;j<P.length;j++)ctx.lineTo(...P[j]);}
       if(t.closed)ctx.closePath();
       if(t.fill!==undefined){
         ctx.fillStyle=surface(t,P,group);ctx.fill(t.rule||"nonzero");
       }
       if(t.tube){
         const width=max(px*.9,s*t.tube);
         ctx.lineWidth=width+px*1.12;ctx.stroke();
         if(width>1.35*px){
           ctx.lineWidth=width-px*.5;ctx.strokeStyle="#3c494f";ctx.stroke();
           ctx.save();ctx.translate(-width*.24,0);ctx.lineWidth=width*.16;ctx.strokeStyle="#e9e8df";ctx.stroke();ctx.restore();
         }
       }else if(lw>0){
         if(t.halo){
           ctx.globalAlpha=visibility*.13;ctx.lineWidth=lw+px*5;ctx.stroke();
           ctx.globalAlpha=visibility;ctx.lineWidth=lw;
         }
         if(t.radius)ctx.strokeStyle="#161616";
         ctx.stroke();
       }
       if(t.holes){
         const [A,B,,D]=P,dx=B[0]-A[0],dy=B[1]-A[1],ex=D[0]-A[0],ey=D[1]-A[1];
         const {nx,ny}=t.holes;
         const spacing=min(hypot(dx,dy)/nx,hypot(ex,ey)/ny);
         if(spacing<1.2*px)continue;
         ctx.save();ctx.clip();ctx.translate(...A);
         ctx.transform(dx/nx,dy/nx,ex/ny,ey/ny,0,0);
         ctx.beginPath();const r=Math.sqrt(v[0]*.01/PI);
         for(let j=1;j<ny;j++)for(let i=1;i<nx;i++){
           ctx.moveTo(i+r,j);ctx.arc(i,j,r,0,tau);
         }
         const bias=(v[2]/56)*nx*.68,vertical=(v[3]-30)/100*ny;
         const glow=ctx.createLinearGradient(-bias*.35,vertical,nx*.48+bias,ny+vertical);
         glow.addColorStop(0,"#151a1d");glow.addColorStop(.29,"#283137");
         glow.addColorStop(.5,accent);glow.addColorStop(.56,light);
         glow.addColorStop(.75,"#323132");glow.addColorStop(1,"#091013");
         ctx.fillStyle=glow;ctx.fill();
         if(spacing>4*px){
           ctx.strokeStyle="#edece1";ctx.lineWidth=.72*px/spacing;ctx.stroke();
           ctx.translate(.035,.032);ctx.strokeStyle="#231e18";ctx.lineWidth=.48*px/spacing;ctx.stroke();
         }
         ctx.restore();
       }
     }
     ctx.globalAlpha=1;ctx.setLineDash([]);
     return {w,h,scale:s,grip:grip&&screen(grip),visibleThrough,layers:leaders.map(points=>({x:cx,y:cy,points:points.length?points:[0,0]}))};
   }

   if(kind==="screen"||kind==="station"){
     drawBuilding({kind,accent,light,state,k,v,handle,sa,ca,sb,mark,line,face,anchor,dot,projection,seq,sample,lerp,mix,clamp,ease,soft,hair,bold,axis});
   }

   if(kind==="ridge"){
     // Points ordered along the full scale piping study. A tube bends in the
     // local normal plane, so a common angle turns differently along the path.
     const at=t=>{const [x,z,y]=sample(studyShapes.ridge,t);return [x+4.2,y*(1+(v[3]*.01-1)*sin(PI*clamp(t))),2.8-z];};
     const t=state.phase??1;
     const growth=state.playing?ease((t-.32)/.4):1;
     const show=1;
     const count=Math.round(v[0]);
     const angle=(v[2]+(state.playing?34*sin(2*PI*ease((t-.36)/.64)):0))*PI/180;
     // A monotonic remapping concentrates the divisions at the middle or at the ends.
     const division=i=>{const r=i/(count-1);return r+v[1]*.01*sin(r*tau)/tau;};
     const root=t=>{const [x,,z]=at(t);return [x,0,z];};
     const normal=t=>{
        const [x,,z]=add(root(t+.006),mul(root(t-.006),-1)),len=hypot(x,z)||1;
        return [z/len,0,-x/len];
     };
     function pipe(t,r){
        const origin=root(t),h=at(t)[1];
        const d=normal(t),curve=angle*(.58+.42*cos(t*PI*4));
        const length=h*(1+k*.16),q=curve*r;
        const rise=abs(curve)<.0001?r:sin(q)/curve;
        const bow=abs(curve)<.0001?0:(1-cos(q))/curve;
        return add(add(origin,mul(d,length*bow)),[0,3.2*k+rise*length,0]);
     }
     // Reserve the final extents while the tracing is drawn to keep the camera steady.
     if(state.playing)line(-1,seq(60,s=>add(pipe(s,1),[0,k*3.5,0])),{width:0,anchor:false});
     const seat=seq(45,s=>root(.43+s*.32));
     const inner=seq(45,s=>{const r=.43+s*.32;return add(root(r),mul(normal(r),-1.48))});
     const flat=[...seat,...inner.reverse()].map(([x,,z])=>[x,z]);
     slab(3,flat,1.72-5*k,2-5*k,{fill:240,ink:111});
     for(const i of [.45,.57,.70]){
       const A=root(i);const B=add(A,mul(normal(i),-1.3));
       for(const [x,,z] of [A,B])line(3,[[x,-5*k,z],[x,1.8-5*k,z]],hair);
     }
     const drawn=seq(150,s=>root(s*show));
     line(2,drawn,{...bold,color:accent,width:1.05,opacity:.58+.42*k});
     // Offset curves show the varying tube normal without obscuring the bench.
     for(let j=-3;j<=3;j++)if(j){
       line(2,seq(87,t=>add(root(t),mul(normal(t),.24*j))),{...hair,opacity:.25+.44*k,anchor:false});
     }
     const tops=[];
     for(let i=0;i<count;i++){
       const s=division(i);
       const g=state.playing?max(1-ease((t-.09-.1*s)/.3),ease(growth*1.48-.48*s)):1;
       if(show>=s&&k>.015)dot(2,root(s),1.88,{fill:255,opacity:clamp(3*k)});
       if(g>.005){
         const path=seq(abs(angle)<.001?2:20,u=>pipe(s,u*g));
         const color=Math.round(108+30*s);
         mark(1,path,{tube:.091,ink:color-25,width:.68});
         if(i%3===0){
           const cap=path.at(-1);
           dot(1,cap,1.65,{color:light,lift:1});
           if(k>.025)line(-1,[cap,add(pipe(s,1),[0,k*3.5,0])],{width:.62,opacity:.53*k,color:accent,anchor:false});
         }
         if(i%2===0)line(2,[add(root(s),mul(normal(s),-.9)),add(root(s),mul(normal(s),.9))],{...hair,opacity:.65*k});
         if(i%6===0&&k>.05)line(-1,[root(s),path[0]],{...axis,opacity:k*.7});
         tops.push(add(pipe(s,1),[0,k*3.5,0]));
       }
     }
     if(tops.length){
       handle(tops[Math.floor(tops.length*.5)]);
       line(0,tops,{...bold,color:accent,halo:true,opacity:.8+.2*k,lift:2});
     }
     if(tops.length&&k>.03){
       for(let j=1;j<=4;j++)line(0,tops.map(p=>add(p,[0,-.13*j,0])),{...hair,opacity:k*.62,color:light});
       for(let i=0;i<tops.length;i+=max(1,Math.round(count/10))){
         dot(0,tops[i],1.65,{opacity:k});
         line(-1,[pipe(division(i),1),tops[i]],{...axis,opacity:k*.75});
       }
     }
   }
   if(kind==="timber"){
     // The D5 sequence separates the high frame, lower seat and presentation
     // frame in different directions. String positions are sampled from the installation.
     const {wood,cord,flats}=studyShapes;
     const unit=compact?.82:1;
     function drift(group,center,i){
       const phase=i*.6180339%1;
       const f=ease(k*1.38-phase*.38);
       const direction=[[-1.64*unit,1.5,-.6],[.2,1.25,.3],[-1.73*unit,-.82,1.35],[1.7*unit,-.5,-.76]][group];
       const fan=mul([center[0],center[1]-1,center[2]+.8],.19);
       // Timber takes a slightly different path for each rib before settling into groups.
       const separation=sin(f*PI)*.55;
       const scatter=group===1?[0,0,0]:[cos(i*2.4),sin(i*.81),sin(i*2.4)];
       return add(mul(add(direction,fan),f),mul(scatter,separation));
     }
     // Map timber corners and cord anchors through a common height-dependent twist.
     const warp=p=>timberTransform(p,v);
     let upper=-Infinity;
     function member([p,u,v,w],i,panel){
       const high=(p[2]<-1.07&&p[0]<.32)||(p[0]<-.62&&p[1]>.55);
       const g=high?0:p[0]>.4?3:2;
       const move=drift(g,warp(p),i),c=add(warp(p),move);
       if(!panel&&p[1]>upper){upper=p[1];handle(c)}
       const corners=[];
       for(const z of [-1,1])for(const y of [-1,1])for(const x of [-1,1])
         corners.push(add(warp(add(add(add(p,mul(u,x)),mul(v,y)),mul(w,z))),move));
       const depth=corners.map(q=>projection(q)[2]);
       const near=depth.indexOf(max(...depth));
       for(const [j,l] of [[1,2],[1,4],[2,4]]){
         const indices=[near,near^j,near^j^l,near^l];
         face(g,indices.map(x=>corners[x]),{ink:panel?70:112,width:panel?.9:.65,fill:panel?231:j===2?241:251});
       }
       if(i%4===0&&k>.05){
         line(-1,[warp(p),c],{...axis,lift:-90,opacity:.58*k});
         dot(g,corners[near],1.55,{opacity:k,lift:.15});
         dot(-1,warp(p),1,{color:"#c1caca",opacity:.62*k,lift:-95});
       }
     }
     wood.forEach((box,i)=>member(box,i,false));
     flats.forEach((box,i)=>member(box,i,true));
     cord.forEach(([p,q],i)=>{
       if((i*.6180339%1)>v[0]/100)return;
       const lift=drift(1,lerp(p,q,.5),i);
       const left=add(warp(p),lift),right=add(warp(q),lift);
       const sag=v[3]*.01*hypot(...add(right,mul(left,-1)));
       const strand=sag?seq(13,t=>add(lerp(left,right,t),[0,-4*t*(1-t)*sag,0])):[left,right];
       const hot=i%5<2;
       line(1,strand,{color:hot?accent:light,width:hot?.98:.64,opacity:hot?.92:.77,lift:.025});
       if(i%7===0)for(const end of [left,right])dot(1,end,1.48,{lift:.15});
       if(i%27===0&&k>.1){dot(1,left,1.28,{opacity:k});dot(1,right,1.28,{opacity:k});}
     });
   }
   if(kind==="room"){
     // A horizontal eye-level fan. Ray segments end at the first opaque partition,
     // not at a fixed viewing distance. The viewer can vary both path and eye height.
     const frame=[[-2.15,-1.55,.78,1.02,2.75],[.25,-.52,1.62,.72,2.34],[2.64,-.9,.95,1.27,2.55]];
     const t=state.phase??1;
     const step=state.playing?max(1-ease(t/.22),ease((t-.22)/.48)):1;
     const reveal=state.playing?max(1-ease(t/.25),ease((t-.43)/.45)):1;
     const position=v[0]/100,eye=v[1]/100;
     const x=-1.9+3.8*position*step,z=5.25-2.04*position*step;
     const base=-1.5*k,pt=[x,eye,z],projected=[x,base,z];
     face(3,[[-3,base,-5],[3,base,-5],[3,base,6],[-3,base,6]],{fill:251,lift:-30});
     for(let i=-3;i<=3;i++)line(3,[[i,base,-5],[i,base,6]],{...soft,lift:-19});
     for(let i=-5;i<=6;i++)line(3,[[-3,base,i],[3,base,i]],{...soft,lift:-19});
     for(const X of [-3,3])for(const Z of [-5,6])line(3,[[X,base,Z],[X,3.32,Z]],{...axis,lift:-7});
     line(3,[[-3,3.32,6],[-3,3.32,-5],[3,3.32,-5],[3,3.32,6],[-3,3.32,6]],{...soft,dash:[4,4]});
     line(3,[[-1.9,base,5.25],[1.9,base,3.21]],{ink:96,width:.86,lift:-10});
     dot(3,projected,3,{lift:5});line(2,[projected,pt],axis);
     for(const [Z,L,R,B,T] of frame){
       const bottom=0,top=3.32;
       // The edges of the opening belong to one continuous panel.
       const border=[[-3,bottom,Z],[3,bottom,Z],[3,top,Z],[-3,top,Z],[-3,bottom,Z]];
       const opening=[[L,B,Z],[L,T,Z],[R,T,Z],[R,B,Z],[L,B,Z]];
       face(0,border.concat(opening,[border[0]]),{ink:145,width:0,fill:244,opacity:.79,rule:"evenodd"});
       line(0,border,{ink:129,width:.78,lift:.07});
       line(0,opening,{...bold,color:light,lift:.09});
     }
     const rays=seq(101,s=>{
       const slope=Math.tan((v[2]+(s-.5)*v[3])*PI/180);
       let distance=min(z+5,slope>0?(3-x)/slope:slope<0?(-3-x)/slope:100);
       for(const [Z,L,R,B,T] of frame){
         const X=x+slope*(z-Z);
         if(eye<B||eye>T||X<L||X>R)distance=min(distance,z-Z);
       }
       const end=[x+slope*distance,eye,z-distance];
       visibleThrough=max(visibleThrough,frame.filter(([Z])=>end[2]<Z-1e-6).length);
       return lerp(pt,end,reveal);
     });
     if(reveal>0){
       face(1,[pt,...rays],{fill:165,width:0,opacity:reveal*.19,lift:13});
       line(1,rays,{color:accent,width:1.15,opacity:reveal,lift:14});
       for(let j=0;j<=100;j+=2)line(1,[pt,rays[j]],{color:j%10?accent:light,width:j%10?.55:1.05,opacity:reveal*(j%10?.62:1),lift:16});
     }
     // Draw the body against the plane of the view to preserve the legibility of the eye point.
     const person=(u,y)=>add([x,y,z],mul(side,u));
     const scale=eye/1.57;
     const body=(u,y)=>person(u*scale,y*scale);
     const contour=[[-.07,1.45],[-.16,1.39],[-.22,1.18],[-.24,.91],[-.21,.83],[-.18,.92],[-.13,1.16],[-.14,.82],[-.1,.43],[-.12,.02],[-.03,.02],[.01,.48],[.01,.77],[.06,.44],[.12,.02],[.22,.02],[.15,.44],[.14,.84],[.12,1.2],[.17,1.08],[.22,.9],[.26,.9],[.2,1.28],[.16,1.39],[.05,1.45]];
     face(2,contour.map(p=>body(...p)),{fill:108,ink:80,width:.64,lift:18});
     face(2,seq(21,t=>body(.005+.096*cos(t*tau),1.565+.136*sin(t*tau))),{fill:106,ink:78,lift:18});
     handle(pt);
     dot(2,pt,2.6,{ink:42,lift:20});
     anchor(2,body(-.12,.91));anchor(1,...rays);anchor(0,[-.9,2.55,2.64]);anchor(3,[3,base,5]);
   }
   return render();
 }
 return {draw};
})();
