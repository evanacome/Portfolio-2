"use strict";
// Small section and elevation drawings for the four component notes.
// They update with the same inputs as the corresponding model.
function studyKey(spec,part,values) {
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("class","study-key");
  svg.setAttribute("aria-hidden","true");
  svg.setAttribute("viewBox","0 0 114 40");
  const {PI,sin,cos}=Math, silver="#d8dedf",hot=spec.palette.accent,low="#768189";
  const paths=[];
  function path(vertices,stroke=silver,width=.8,opacity=1){
    paths.push('<path fill="none" stroke="'+stroke+'" stroke-width="'+width+'" opacity="'+opacity+'" d="M'+vertices.map(([x,y])=>x.toFixed(2)+','+y.toFixed(2)).join(' L')+'"/>');
  }
  function dot(x,y,r=1.6,c=hot){
    paths.push('<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="none"/>');
  }
  function rect(x,y,w,h,c,weight){
    path([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],c,weight);
  }
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/(n-1),i));
  const sample=(data,t)=>data[Math.round(t*(data.length-1))];
  if(spec.kind==="screen"){
    if(part<2){
      for(let j=0;j<3;j++){
        rect(1+38*j,1,34,38,part?hot:low,.8);
        const count=Math.max(3,Math.round(values[1]*.4)),pitch=28/count;
        for(let y=0;y<count;y++)for(let x=0;x<count;x++)
          dot(4+pitch*(x+.5)+38*j,6+pitch*(y+.5),pitch*Math.sqrt(values[0]*.01/PI),
            y===Math.floor(count*values[3]/90)&&!part?hot:silver);
      }
    } else {
      for(let i=0;i<2;i++){
        const x=i*62+1,y=7-i*5;
        rect(x,y,49,20,part===2?hot:silver);
        for(let j=2;j<48;j+=3)path([[x+j,y],[x+j,y+20]],low,.6);
        for(let j=4;j<48;j+=12)path([[x+j,y+20],[x+j,38]]);
      }
      rect(50,10,13,12);path([[0,38],[114,38]],part===3?hot:silver,1.5);
      if(part===3)path([[27,33],[86,33]],hot,1);
    }
  } else if(spec.kind==="station"){
    const rows=values[2];
    const roof=t=>{
      const p=sample(studyShapes.roof,Math.acos(1-2*t)/PI);
      return [3+t*107,20-(limenLevel(p[7],t,values[0]/100,values[1]/100)-24)*.77];
    };
    path([[1,32],[113,32]],low);
    const rail=seq(rows+1,(t,i)=>{
      const [x,y]=roof(t);
      if(part===1)path([[x,y+10],[x-1,y],[x-4,y-4]],i%4?silver:hot,.9);
      if(!part)path([[x,y],[x,32]],low,.7);
      if(part===2&&i<rows){
        const [u,v]=roof((i+1)/rows);
        for(const n of [0,1])path([[x,y-6+12*n],[u,v+6-12*n]],n?hot:silver);
      }
      if(!part&&i%4===0)dot(x,y);
      if(part===3&&i%2===0)path([[x-3,y],[x,32],[x+3,y]],silver);
      return [x,y];
    });
    if(part!==2)path(rail,part? silver:hot,1.2);
    if(part===3)path([[0,28],[114,28]],hot,2);
  } else if(spec.tower){
    if(!part){
      for(let j=0;j<27;j++)path(seq(28,t=>[3+j*4.1+sin(2*PI*t)*sin(j*.65)*6,t*40]),j%7?silver:hot,.75);
      dot(29,12);dot(78,28);
    }else{
      for(let j=0;j<=6;j++)path([[6,2+j*6],[108,2+j*6]],part===2?hot:low,part===2?1.4:.6);
      for(let j=0;j<=16;j++)path([[9+j*6,2],[9+j*6,38]],part===1?silver:low,.75);
      if(part===3)path(seq(7,(t,j)=>[j%2?36:78,2+36*t]),hot,1.7);
      rect(47,1,19,38,part===3?hot:silver);
    }
  } else if(spec.kind==="ridge"){
    const n=Math.max(10,Math.floor(values[0]/2));
    const series=seq(n,(f,i)=>{
      const t=f+values[1]*.01*sin(2*PI*f)/(2*PI);
      const [,z,h]=sample(studyShapes.ridge,t);
      const x=4+104*t,y=37-h*2.4*(1+(values[3]*.01-1)*sin(t*PI));
      if(part===2){dot(x,20+z*1.7,1.05);return [x,20+z*1.7]}
      const turn=values[2]*.012*(.58+.42*cos(t*PI*4));
      const curve=seq(15,r=>[x+turn*13*r*r,37+(y-37)*r]);
      path(curve,part===1&&!(i%4)?hot:part===0?low:silver,.85);
      return curve.at(-1);
    });
    if(part===3)path([[31,33],[83,33]],hot,2);
    else path(series,part===0?hot:silver,1.1);
  } else if(spec.kind==="timber"){
    if(part===1){
      const n=8+Math.floor(values[0]/2);
      seq(n,t=>{
        const a=57+(t-.5)*Math.min(110,values[2]),b=57+55*cos(t*PI+values[1]*PI/180);
        path(seq(8,u=>[a+(b-a)*u,1+u*38+values[3]*u*(1-u)]),t>.47&&t<.64?hot:silver,.68,.84);
      });
    }else{
      // Trace the centre axis of each real member in this frame.
      const lines=[];
      for(const [p,...axes] of [...studyShapes.wood,...studyShapes.flats]){
        const high=(p[2]<-1.07&&p[0]<.32)||(p[0]<-.62&&p[1]>.55);
        if((high?0:p[0]>.4?3:2)!==part)continue;
        const a=axes.sort((u,v)=>Math.hypot(...v)-Math.hypot(...u))[0];
        lines.push([-1,1].map(d=>{
          const [x,y,z]=timberTransform(p.map((v,i)=>v+a[i]*d),values);
          return [x-.58*z,-y+.25*z+.16*x];
        }));
      }
      miniature(lines,false);
    }
  } else if(spec.kind==="rooms"){
    const zone=["Upper pieces","Side pieces","","Lower pieces"][part];
    const pieces=roomPlates[spec.room].faces.filter(f=>part===2?f.active:zone===f.zone);
    miniature(pieces.flatMap(f=>f.r),true);
  } else {
    const eye=spec.kind==="room"?[values[0]*.28,39-values[1]*.135]:[2,22];
    for(let i=0;i<3;i++)rect(36+24*i,2+i*3,16,36-i*6,i===part?hot:silver);
    for(const s of [-.5,-.25,0,.25,.5]){
      const y=20+(values[2]+s*values[3])*.31;
      path([eye,[112,y]],part===1||part===2?hot:low);
    }
    if(part===3)path([[1,39],[113,39]],hot,1.5);
    dot(...eye,2.5);
  }
  function miniature(lines,closed){
    if(!lines.length)return;
    const pts=lines.flat(),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
    const x0=Math.min(...xs),y0=Math.min(...ys);
    const scale=Math.min(109/Math.max(.01,Math.max(...xs)-x0),37/Math.max(.01,Math.max(...ys)-y0));
    for(const [i,ring] of lines.entries()){
      const pts=ring.map(([x,y])=>[2+(x-x0)*scale,1+(y-y0)*scale]);
      if(closed)pts.push(pts[0]);
      path(pts,i%5?silver:hot,closed?.9:1.05,.9);
    }
  }
  svg.innerHTML=paths.join("");
  return svg;
}
