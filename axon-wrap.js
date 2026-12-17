"use strict";
// Bend the registered façade vectors around the section of Velare's Rhino fins.
// The envelope guides the fold. The solid fins themselves take over before the drop.
const velareWrap = (() => {
  const TAU=2*Math.PI;
  const sat=x=>Math.min(1,Math.max(0,x));
  const ease=x=>sat(x)**2*(3-2*sat(x));
  const blend=(a,b,t)=>a+(b-a)*t;
  let source,paths;
  function prepare(fin){
    if(source===fin.vertices)return;
    source=fin.vertices;
    const M=96,N=17;
    const rings=new Float32Array(M*N);
    let lo=Infinity,hi=-Infinity;
    for(let i=1;i<source.length;i+=3){lo=Math.min(lo,source[i]);hi=Math.max(hi,source[i]);}
    const at=(x,y)=>Math.min(N-1,Math.max(0,y))*M+((x+M)%M);
    for(let i=0;i<source.length;i+=3){
      const x=source[i],z=source[i+2],radius=Math.hypot(x,z);
      const angle=Math.round(M*Math.atan2(-x,-z)/TAU);
      const y=Math.round((source[i+1]-lo)*(N-1)/(hi-lo));
      for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
        const index=at(angle+j,y+k);
        rings[index]=Math.max(rings[index],radius);
      }
    }
    const values=rings.map((v,i)=>{
      let sum=0,n=0;
      for(let j=-5;j<=5;j++){
        const q=rings[at(i%M+j,Math.floor(i/M))];
        if(q){const w=6-Math.abs(j);sum+=q*w;n+=w;}
      }
      return n?sum/n:.213;
    });
    const {folds,guides}=window.velareCurves();
    paths=[folds,guides].map(list=>list.map(({points:p})=>{
      const line=[];
      for(let j=0;j<p.length;j+=2){
        const u=p[j]/1584-.5,v=sat(1-p[j+1]/1224);
        const a=u*M,y=v*(N-1),s=Math.floor(a),t=Math.floor(y);
        const r=row=>blend(values[at(s,row)],values[at(s+1,row)],a-s);
        line.push(u,v-.5,blend(r(t),r(t+1),y-t),blend(lo,hi,v));
      }
      return line;
    }));
  }
  function draw(paper,fin,pose,time){
    const wrap=ease((time-430)/2590),fade=ease((time-2950)/720);
    if(fade>=1){paper.hidden=true;return;}
    prepare(fin);
    const {w,h,layers,scale}=pose,loc=layers[0];
    const dpi=Math.min(2.25,Math.max(1.6,devicePixelRatio));
    if(paper.width!==Math.round(w*dpi)||paper.height!==Math.round(h*dpi)){
      paper.width=Math.round(w*dpi);paper.height=Math.round(h*dpi);
    }
    paper.hidden=false;
    const ctx=paper.getContext("2d");
    ctx.setTransform(dpi,0,0,dpi,0,0);
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle='#0b0c0d';ctx.fillRect(0,0,w,h);
    paper.style.opacity=1-fade;
    const flatH=Math.min(h*.9,w*.92*1224/1584);
    const height=blend(flatH,scale,wrap),arc=Math.max(.0001,TAU*wrap);
    const cx=blend(w/2,loc.x,wrap),cy=blend(h/2,loc.y,wrap);
    const yaw=-34*Math.PI/180*wrap,pitch=19*Math.PI/180*wrap;
    const ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch);
    ctx.lineJoin="round";ctx.lineCap="round";
    for(let layer=0;layer<paths.length;layer++){
      if(layer&&wrap>.86)break;
      // Unroll by arc length. The open sheet is tangent at its centre.
      for(const line of paths[layer]){
        ctx.beginPath();
        let depth=0;
        for(let i=0;i<line.length;i+=4){
          const u=line[i],y=blend(line[i+1],line[i+3],wrap),r=line[i+2];
          const theta=u*arc,R=blend(1584/1224,TAU*r,wrap*wrap)/arc;
          const x=R*Math.sin(theta),z=R*(Math.cos(theta)-1)+r*wrap;
          const px=cx+height*(ca*x-sa*z);
          const py=cy-height*(cb*y-sb*(sa*x+ca*z));
          if(i)ctx.lineTo(px,py);else ctx.moveTo(px,py);
          depth+=sa*x+ca*z;
        }
        const facing=sat(.5+depth*4/line.length*2.4);
        ctx.lineWidth=layer?.65:blend(.72,1.05,wrap);
        ctx.strokeStyle=layer?'rgba('+paletteRGB(studyPalette.velare.accent).join(',')+','+(.73*(1-ease(wrap/.86)))+')':
          'rgba(234,239,236,'+blend(.62,.23+.71*facing,wrap)+')';
        ctx.stroke();
      }
    }
  }
  return {draw,release(){source=null;paths=null;}};
})();
