"use strict";
// Reverse the taper in the Illustrator plates. One unit of depth at the vanishing
// point maps back to the original drawing when the camera reaches the sight axis.
const roomDrawing=(()=>{
  const {cos,sin,PI,min,max}=Math,f=275;
  const ease=x=>{x=max(0,min(1,x));return x*x*(3-2*x);};
  const lerp=(a,b,t)=>a+(b-a)*t;
  const configs={
    lobby:[[3,2,2],[2,2,2],[2,1,3,1,2]],
    classroom:[[3,2,2],[2,2,2,1],[2,2,2,2]],
    office:[[3,2,2],[2,2],[2,2,2,2,2]]
  };
  // Folded returns travel with their parent panel. Dock the fragments inside
  // the room on the ceiling, walls or floor until the separation starts.
  const docks=[
    [[.54,0,.03],[1,0,.45],[0,0,.26]],
    [[0,.13,.34],[0,.55,.05],[1,.44,.2],[1,.55,.8]],
    [[0,1,.64],[1,1,.57],[.03,1,.01],[.68,1,.48],[.92,1,0]]
  ];
  const cache=new Map();
  function build(room){
    const {vp:[vx,vy],bounds:[L,T,R,B,d],faces,guides}=roomPlates[room];
    const low=[L-vx,T-vy,0],high=[R-vx,B-vy,f*(1/d-1)];
    const center=low.map((x,i)=>(x+high[i])/2);
    const marks=faces.map(({r,n,zone,t,active,grain})=>{
      const part=zone==="Upper pieces"?0:zone==="Side pieces"?1:zone==="Lower pieces"?3:zone==="Room"?
        n.includes("ceiling")||n.includes("Ceiling")?0:n.includes("return")?1:n.includes("loor")?3:2:2;
      const rings=r.map(ring=>ring.map(([x,y,z=1])=>{
        if(n==="Inner sight plane")z=.49;
        if(n==="Near split sight plane"||n==="Reveal framing the line of sight")z*=.78;
        return [(x-vx)/z,(y-vy)/z,f*(1/z-1)];
      }));
      return {n,part,zone,rings,inks:roomPlates.tones[t],active,grain,shift:[0,0,0],delay:0};
    });
    configs[room].forEach((sizes,zone)=>{
      const batch=marks.filter(m=>m.zone===["Upper pieces","Side pieces","Lower pieces"][zone]);
      sizes.forEach((size,j)=>{
        const pieces=batch.splice(0,size),target=docks[zone][j];
        const vertices=pieces.flatMap(piece=>piece.rings.flat());
        const shift=target.map((t,i)=>{
          const coords=vertices.map(p=>p[i]);
          return lerp(low[i]-min(...coords),high[i]-max(...coords),t);
        });
        for(const p of pieces){p.shift=shift;p.delay=.035*j+.045*zone;}
      });
    });
    const strokes=Object.entries(guides).map(([style,points])=>{
      const [hex,width,opacity]=style.split("/"),path=new Path2D();
      for(let i=0;i<points.length;i+=4){
        path.moveTo(points[i]-vx,points[i+1]-vy);path.lineTo(points[i+2]-vx,points[i+3]-vy);
      }
      return {path,hex,width:+width,opacity:+opacity/100};
    });
    return {marks,center,strokes};
  }
  function ink(hex,t,signal=false){
    const rgb=hex.match(/../g).map(s=>parseInt(s,16));
    const grey=signal?204:24+(rgb[0]*.25+rgb[1]*.6+rgb[2]*.15)*.48;
    return "rgb("+rgb.map(c=>Math.round(lerp(grey,c,t))).join(",")+")";
  }
  function screen(ctx,m,x,y,r,b){
    const floor=m.n==="Floor cut",roof=/ceiling/i.test(m.n),side=/^(Right|Broken left) return/.test(m.n);
    if(!floor&&!roof&&!side&&!m.active&&!m.grain)return;
    ctx.save();ctx.clip("evenodd");ctx.beginPath();
    if(floor){
      for(let a=15;a<169;a+=1.24){ctx.moveTo(0,0);ctx.lineTo(900*cos(a*PI/180),900*sin(a*PI/180));}
    }else{
      const slope=roof?.14:0;
      for(let u=x-100;u<r+100;u+=roof?3:2.85){ctx.moveTo(u,y);ctx.lineTo(u+slope*(b-y),b);}
    }
    ctx.strokeStyle=m.active?"#fff2c0":roof?"#66348f":side?"#bb668b":"#9365b5";
    ctx.globalAlpha*=m.grain||m.active?.26:.46;
    if(m.grain||m.active)ctx.setLineDash([.75,1.5]);
    ctx.lineWidth=roof?.57:.53;ctx.stroke();ctx.restore();
  }
  function draw(canvas,spec,state,w,h,compact,focus,plate){
    if(!cache.has(spec.room))cache.set(spec.room,build(spec.room));
    const {marks,center,strokes}=cache.get(spec.room);
    const ctx=canvas.getContext("2d",{alpha:false}),dpi=canvas.width/w;
    const k=state.amount,align=ease(k/.79);
    const [across,eye,length,lens]=state.values||[0,0,100,100];
    const vx=across*2.6,vy=-eye*2.4,stretch=length/100;
    const modified=across||eye||length!==100||lens!==100;
    const a=(state.yaw-align*spec.view[0])*PI/180,b=(state.pitch-align*spec.view[1])*PI/180;
    const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b);
    const persp=align*((1+ca*cb)/2)**9;
    const flat=modified?0:ease((persp-.98)/.02)*ease((k-.84)/.16);
    let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
    const leaders=[[],[],[],[]];
    const projected=marks.map(m=>{
      const travel=ease((k-m.delay)/.78),delta=m.shift.map((x,i)=>x*(1-travel)-center[i]);
      let depth=0,count=0;
      const rings=m.rings.map(ring=>ring.map(([x,y,z])=>{
        x+=delta[0];y+=delta[1];z=(z+delta[2])*stretch;
        const d=z*ca-x*sa,depthZ=d*cb+y*sb+center[2]*stretch;
        const oblique=(1-persp)*(100/lens-1)*(depthZ-center[2]*stretch)/(f*3);
        const mult=1/max(.52,1+persp*depthZ/(f*lens/100)+oblique);
        // A shifted eye changes the perspective rays. Trace those rays to their new point.
        const parallax=lerp(z/(f*2),1-mult,persp);
        const u=(x*ca+z*sa+center[0])*mult+vx*parallax;
        const v=(y*cb-d*sb+center[1])*mult+vy*parallax;
        x0=min(x0,u);x1=max(x1,u);y0=min(y0,v);y1=max(y1,v);
        depth+=depthZ;count++;
        if(m.zone!=="Room")leaders[m.part].push(u,v);
        return [u,v];
      }));
      return {m,rings,depth:depth/count};
    });
    if(persp<.88)projected.sort((p,q)=>q.depth-p.depth);
    const opening=plate?1:state.opening||0;
    const width=compact?w*lerp(.84,.78,k):max(250,w-2*(max(178,min(280,w*.18))+w*.03+40)*k);
    const scale=lerp(min(width/(x1-x0),h*(.78+k*.08)/(y1-y0)),h*.73/(y1-y0),opening)*state.zoom;
    const cx=w/2+state.dx-scale*(x0+x1)/2,cy=h/2+state.dy-scale*(y0+y1)/2;
    ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.fillStyle="#0b0c0d";ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.setTransform(dpi*scale,0,0,dpi*scale,cx*dpi,cy*dpi);
    // Extend actual room corners through their shared vanishing point as they align.
    if(flat<1){
      ctx.save();ctx.strokeStyle="#b5babd";ctx.lineWidth=.6/scale;
      ctx.globalAlpha=.33*(1-flat);
      for(const {rings,m} of projected){
        if(!m.active&&m.zone!=="Room")continue;
        for(const ring of rings)for(const [x,y] of ring){
          ctx.beginPath();ctx.moveTo(vx,vy);ctx.lineTo(x+.32*(x-vx),y+.32*(y-vy));ctx.stroke();
        }
      }
      ctx.restore();
    }
    if(flat){
      for(const {path,hex,width,opacity} of strokes){
        ctx.lineWidth=width;ctx.strokeStyle=parseInt(hex.slice(0,2),16)>166?"#"+hex:"#bec5ce";ctx.globalAlpha=Math.min(.75,opacity*1.6)*flat;ctx.stroke(path);
      }
    }
    for(const {m,rings} of projected){
      let x=Infinity,y=Infinity,r=-Infinity,b=-Infinity;
      ctx.beginPath();
      for(const ring of rings){
        ring.forEach(([u,v],j)=>{
          x=min(x,u);r=max(r,u);y=min(y,v);b=max(b,v);
          if(j===0)ctx.moveTo(u,v);else ctx.lineTo(u,v);
        });
        ctx.closePath();
      }
      const color=ease((k-(m.active?.65:.39+m.delay*.67))/.33);
      const alpha=focus===-1||focus===m.part?1:.14;
      const slope=m.part===0?.18:m.part===3?.82:m.part===1?.45:.04;
      const wash=ctx.createLinearGradient(x,y+.19*(b-y),r,y+(.19+slope)*(b-y));
      m.inks.forEach((hex,j)=>wash.addColorStop(j/(m.inks.length-1),ink(hex,color,m.active)));
      ctx.globalAlpha=alpha*lerp(m.zone==="Room"?.84:.69,1,ease(k/.63));
      ctx.fillStyle=wash;ctx.fill("evenodd");
      ctx.globalAlpha=alpha*(.85+.15*color);ctx.lineJoin="miter";
      ctx.lineWidth=max(.65,lerp(m.active?1.6:.96,.52,color)/scale);
      ctx.strokeStyle=color>.45?(m.active?spec.palette.accent:"#8d6a94"):(m.active?"#fff":"#c7caca");ctx.stroke();
      if(color<.96){
        ctx.save();ctx.clip("evenodd");ctx.beginPath();
        const spacing=5/scale,dy=(b-y)*.23;
        for(let u=x-dy;u<r+dy;u+=spacing){ctx.moveTo(u,y);ctx.lineTo(u+dy,b)}
        ctx.strokeStyle="#e0e3e4";ctx.globalAlpha=alpha*.24*(1-color);ctx.lineWidth=.6/scale;ctx.stroke();ctx.restore();
      }
      if(flat>.01){ctx.globalAlpha=alpha*flat;screen(ctx,m,x,y,r,b);}
    }
    if(modified){
      ctx.globalAlpha=.95;ctx.beginPath();ctx.arc(vx,vy,4.5/scale,0,2*PI);
      ctx.strokeStyle=spec.palette.light;ctx.lineWidth=1/scale;ctx.stroke();
    }
    return {w,h,scale,grip:[cx+scale*vx,cy+scale*vy],layers:leaders.map(points=>({x:cx,y:cy,points}))};
  }
  return {draw};
})();
