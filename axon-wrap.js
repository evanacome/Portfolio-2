"use strict";
// Bend the registered façade vectors around the section of Velare's Rhino fins.
// The envelope guides the fold. The solid fins themselves take over before the drop.
const velareWrap = (() => {
  const TAU=2*Math.PI;
  const sat=x=>Math.min(1,Math.max(0,x));
  const ease=x=>sat(x)**2*(3-2*sat(x));
  const blend=(a,b,t)=>a+(b-a)*t;
  const W=1584,H=1224;
  let source,paths,field,limits,box;
  function controls(){
    return window.velareCurves().guides.filter(c=>c.d.endsWith("Z")&&c.points[1]>50&&c.points[1]<H-50)
      .map(({points})=>{
        const xs=points.filter((_,i)=>!(i%2));
        return {x:(Math.max(...xs)+Math.min(...xs))/2,y:points[1]};
      }).sort((a,b)=>Math.floor(a.y/200)-Math.floor(b.y/200)||a.x-b.x);
  }
  // Solve in the unrolled UV domain, with periodic distance across the seam.
  // Normalised compact weights keep each construction point at its own target.
  function displace(x,y){
    let dx=0,dy=0,lift=0,total=0;
    for(const p of field){
      const a=x-p.x-W*Math.round((x-p.x)/W),b=y-p.y;
      const d=(a*a+b*b)/(p.radius*p.radius);
      if(d>=1)continue;
      const strength=(1-d)**3,weight=strength/(.05+d);
      const spread=p.flare*.006;
      dx+=weight*strength*(p.dx+a*spread);
      dy+=weight*strength*(p.dy+b*spread*.46);
      lift+=weight*strength*(p.flare*.00058+Math.hypot(p.dx,p.dy)*.00017);
      total+=weight;
    }
    if(!total)return [x,y,0];
    const edge=ease(Math.min(y,H-y)/170)/total;
    return [x+edge*dx,Math.max(0,Math.min(H,y+edge*dy)),edge*lift];
  }
  function setPoints(points){
    field=points;paths=null;
  }
  // Construct a fresh shell from the untouched Rhino mesh on each wrap.
  // The floor plates, glazing, core and original vertex buffer stay intact.
  function apply(mesh,points){
    setPoints(points);
    if(!field.some(p=>p.dx||p.dy||p.flare))return mesh;
    const fin=mesh[0],xyz=fin.vertices,vertices=new Float32Array(xyz.length);
    const displacement=new Float32Array(xyz.length/3);
    const samples=[],stride=3*Math.max(1,Math.floor(xyz.length/5700));
    const bounds=[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity];
    const lo=fin.bounds[1],hi=fin.bounds[4];
    for(let i=0;i<xyz.length;i+=3){
      const x=xyz[i],y=xyz[i+1],z=xyz[i+2];
      const u=W*(.5+Math.atan2(-x,-z)/TAU),v=H*(hi-y)/(hi-lo);
      const [a,b,dr]=displace(u,v),theta=TAU*(a/W-.5),r=Math.hypot(x,z)+dr;
      vertices[i]=-r*Math.sin(theta);
      vertices[i+1]=hi-b/H*(hi-lo);
      vertices[i+2]=-r*Math.cos(theta);
      // The project accent follows the actual distance each fin travels.
      displacement[i/3]=Math.min(1,Math.hypot(vertices[i]-x,vertices[i+1]-y,vertices[i+2]-z)*45);
      for(let j=0;j<3;j++){
        const value=vertices[i+j];
        bounds[j]=Math.min(bounds[j],value);bounds[3+j]=Math.max(bounds[3+j],value);
        if(i%stride===0)samples.push(value);
      }
    }
    return [{...fin,vertices,displacement,bounds,samples},...mesh.slice(1)];
  }
  function prepare(fin){
    if(source===fin.vertices&&paths)return;
    if(source!==fin.vertices){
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
      limits={lo,hi,values,at,M,N};
    }
    const {lo,hi,values,at,M,N}=limits;
    const {folds,guides}=window.velareCurves();
    paths=[folds,guides].map(list=>list.map(({points:p})=>{
      const line=[];
      for(let j=0;j<p.length;j+=2){
        const [px,py,rise]=displace(p[j],p[j+1]);
        const u=p[j]/W-.5,v=sat(1-p[j+1]/H),elevation=sat(1-py/H);
        const a=u*M,y=v*(N-1),s=Math.floor(a),t=Math.floor(y);
        const r=row=>blend(values[at(s,row)],values[at(s+1,row)],a-s);
        line.push(px/W-.5,elevation-.5,blend(r(t),r(t+1),y-t)+rise,blend(lo,hi,elevation));
      }
      return line;
    }));
  }
  function draw(paper,fin,pose,time,azimuth=146){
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
    const flatH=Math.min(h*.9,(w-40)*H/W);
    box={x:(w-flatH*W/H)/2,y:(h-flatH)/2,unit:flatH/H};
    const height=blend(flatH,scale,wrap),arc=Math.max(.0001,TAU*wrap);
    const cx=blend(w/2,loc.x,wrap),cy=blend(h/2,loc.y,wrap);
    const yaw=(azimuth-180)*Math.PI/180*wrap,pitch=19*Math.PI/180*wrap;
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
  return {draw,apply,controls,setPoints,get box(){return box},release(){source=paths=field=limits=box=null;}};
})();
