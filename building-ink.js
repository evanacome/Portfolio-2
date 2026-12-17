"use strict";
// Additional architectural outlines for the two façade studies, in model coordinates.
function limenLevel(y,s,height,crest){
  function peak(c){
    const t=s<c?s/c:(1-s)/(1-c);
    return t*t*(3-2*t);
  }
  return 24+height*(y-24+13*(peak(crest)-peak(.5)));
}
function drawBuilding({kind,accent,light,state,k,v,handle,sa,ca,sb,mark,line,face,anchor,dot,projection,seq,sample,lerp,mix,clamp,ease,soft,hair,bold,axis}){
 const {abs,hypot,sin,cos,PI,min,max}=Math;
 const level=(ring,h)=>ring.map(([x,z])=>[x,h,z]);
 const loop=p=>p.concat([p[0]]);
 const grey={ink:145,width:.62},trace={ink:179,width:.52};
 const mid=(a,b)=>projection(lerp(a,b,.5))[2];
 const atHeight=([x,,z],y)=>[x,y,z];
 function deck(g,ring,h,d,depth,fill=251){
   const top=level(ring,h),low=level(ring,h-d);
   face(g,low,{...grey,fill:242,depth});
   for(let i=0;i<ring.length;i++){
     const j=(i+1)%ring.length;
     face(g,[low[i],low[j],top[j],top[i]],{fill:238,width:0,depth:depth+.05});
   }
   line(g,loop(low),{...grey,depth:depth+.06});
   face(g,top,{fill,width:.74,ink:118,depth:depth+.1});
 }
 if(kind==="screen"){
   const {wing,garden}=studyShapes,split=45*k;
   const [south,north]=wing;
   // The bridge starts and ends at the roof edges of the two research wings.
   const curve=seq(11,u=>{
     const t=1-u;
     return [t*t*north[2][0]+2*t*u*.5+u*u*south[15][0],t*t*north[2][1]+2*t*u*5.1+u*u*south[15][1]];
   });
   const bridge=[north[1],...curve,south[0]];
   const skylight=[[9.7,32.9],[9.8,27.5],[16.9,27.6],[16.7,40.8],[3.3,40.5],[3.4,32.9]];
   // Sample the stepped garden and its four cores. These remain together at grade.
   const plot=[[-21.5,-39],[-4.7,-42.35],[20.9,-46],[20.95,13.1],[19.9,43.9],[-21.8,43.35]];
   const ground=([x,z])=>[x,.10+clamp((3-z)/25)*3.6,z];
   face(3,plot.map(ground),{ink:159,width:.62,fill:253,depth:-224});
   deck(3,garden.deck,4.32,.29,-191);
   // Outer edge of the planted crescent at the foot of the curved gallery.
   const lawn=[[1.2,.1],[3.9,4.9],[8.1,8.8],[13.1,11.1],[18.8,11.9],[19.6,-25.4],[15.1,-25],[11.6,-23.8],[9.1,-22.3],[6.1,-19.2],[3.9,-15.1],[2.8,-10.5],[2.9,-5.2],[3.9,-1.4]];
   face(3,lawn.map(ground),{fill:246,ink:163,width:.57,depth:-214});
   const arc=seq(24,t=>[19.95-17.4*cos(-1.35+t*1.48),-7.6+17.4*sin(-1.35+t*1.48)]);
   for(let j=0;j<4;j++){
     const p=arc.map(([x,z])=>ground([x+(x-19.95)*j*.038,z+(z+7.6)*j*.038]));
     line(3,p,{...trace,depth:-210});
   }
   for(const [x,z] of garden.piers){
     const y=z< -5?11.5:z>8?7.2:8.5;
     const h=ground([x,z])[1];
     mark(3,[[x,h,z],[x,y,z]],{tube:.33,ink:153,lift:-113});
   }
   for(const p of garden.cores){
     const h=p[0][1]<0?11.5:7.2;
     deck(3,p,h,h-(h>9?3.7:.15),-85);
     for(const [x,z] of p)line(3,[[x,h,z],[x,h>9?3.7:.15,z]],{...hair,depth:-84});
   }
   function glassRoof(ring,h,depth,across,along){
     const p=level(ring,h);
     face(3,p,{ink:117,width:.71,fill:243,depth});
     // Clip the individual glazing bars against the actual polygon, including the L-shaped return.
     for(const dir of [0,2]){
       const low=min(...p.map(q=>q[dir])),span=max(...p.map(q=>q[dir]))-low;
       const n=dir?along:across;
       for(let i=1;i<n;i++){
         const c=low+span*i/n,hits=[];
         p.forEach((a,j)=>{
           const b=p[(j+1)%p.length];
           if((a[dir]<c)!==(b[dir]<c))hits.push(lerp(a,b,(c-a[dir])/(b[dir]-a[dir])));
         });
         hits.sort((a,b)=>a[2-dir]-b[2-dir]);
         for(let j=1;j<hits.length;j+=2)line(3,[hits[j-1],hits[j]],{...grey,depth:depth+.01});
       }
     }
   }
   function volume(ring,base,top,id,depth){
     const plan=level(ring,top);
     const sign=Math.sign(ring.reduce((s,[x,z],i)=>{const [X,Z]=ring[(i+1)%ring.length];return s+x*Z-X*z},0));
     const seen=ring.map(([x,z],i)=>{
       const [X,Z]=ring[(i+1)%ring.length];
       return sign*((Z-z)*sa-(X-x)*ca)>0;
     });
     const visible=sb>=0?top:base;
     face(3,level(ring,sb>=0?base:top),{width:.64,ink:103,depth:depth-65});
     for(let j=0;j<plan.length;j++){
       if(!seen[j])continue;
       const A=plan[j],B=plan[(j+1)%plan.length],len=hypot(B[0]-A[0],B[2]-A[2]);
       const at=(u,y)=>atHeight(lerp(A,B,u),y);
       const d=depth+mid(A,B)*.55;
       const curved=id===2&&j>0&&j<curve.length;
       const end=j===0?plan.length-1:j-1;
       const C=plan[end];
       const corner=abs((A[0]-C[0])*(B[2]-A[2])-(A[2]-C[2])*(B[0]-A[0]))>.46*len*hypot(A[0]-C[0],A[2]-C[2]);
       face(3,[A,B,at(1,base),at(0,base)],{fill:curved?245:abs(B[2]-A[2])<len*.45?248:252,width:0,depth:d});
       for(const y of [base,base+.48,top-.53])line(3,[at(0,y),at(1,y)],{ink:y===base?91:147,width:y===base?.88:.62,depth:d+.001});
       const n=max(1,Math.round(len/2.32));
       for(let i=0;i<n;i++){
         const edge=!i&&(corner||!seen[end]);
         line(3,[at(i/n,base+.04),at(i/n,top)],{ink:edge?105:curved?158:180,width:edge?.74:.51,depth:d+.002});
       }
       if(!seen[(j+1)%plan.length])line(3,[B,at(1,base)],{ink:98,width:.79,depth:d+.002});
       for(let y=8.52;y<top-1;y+=4.26){
         if(y<base+1)continue;
         line(3,[at(0,y),at(1,y)],{ink:128,width:.68,depth:d+.004});
         line(3,[at(0,y-.34),at(1,y-.34)],{...trace,depth:d+.003,minScale:5.8});
       }
     }
     face(3,level(ring,visible),{fill:sb<0?244:254,width:.91,ink:90,depth:depth+52});
     if(sb<0)return;
     if(id===0)glassRoof(skylight,top+.04,depth+54,6,6);
     if(id===2)glassRoof(garden.atrium,top+.02,depth+54,9,4);
     if(id!==2){
       const center=id?[0,-24]:[0,24];
       const inset=ring.map(([x,z])=>[mix(x,center[0],.035),top,mix(z,center[1],.035)]);
       line(3,loop(inset),{...trace,depth:depth+53});
     }
   }
   // Sort whole volumes before plotting the fine divisions on their visible faces.
   const boxes=[[south,7.18,25.55,0],[north,11.48,29.82,1],[bridge,8.52,21.3,2]];
   const order=ca>.10?[1,2,0]:ca<-.10?[0,2,1]:[2,0,1];
   order.forEach((i,j)=>volume(...boxes[i],j*125));
   // Horizontal bands follow the original panel extents. Leave the double-sided
   // corner of the greenhouse clear between the sill and the head of the screen.
   function screen(A,B,bottom,top,front,opening){
     const width=hypot(B[0]-A[0],B[1]-A[1]),cols=max(1,Math.round(width/2.72));
     const pos=(u,y)=>[mix(A[0],B[0],u),y+split,mix(A[1],B[1],u)];
     const band=(u0,u1,y0,y1)=>{
       const n=max(1,Math.round((u1-u0)*cols)),ny=Math.round((y1-y0)/.83);
       for(let j=0;j<n;j++){
         const l=mix(u0,u1,j/n),r=mix(u0,u1,(j+1)/n),a=pos(l,y1),b=pos(r,y1);
         const d=(front?480:-102)+mid(a,b);
         face(2,[a,b,pos(r,y0),pos(l,y0)],{fill:239,holes:{nx:Math.max(3,Math.round(v[1]*4/11)),ny:Math.max(2,Math.round(ny*v[1]/11))},ink:134,width:.66,depth:d});
         for(let y=8.52;y<y1;y+=4.26)if(y>y0+.7)line(2,[pos(l,y),pos(r,y)],{...grey,depth:d+.05});
       }
     };
     if(opening){
       band(0,opening,bottom,top);
       band(opening,1,bottom,12.76);
       band(opening,1,24.3,top);
     }else band(0,1,bottom,top);
   }
   screen([-1.52,42.86],[19.13,43.28],7.2,26.46,ca>0,.235);
   screen([19.75,11.64],[19.13,43.28],7.2,26.46,sa>0,.50);
   screen([20.6,-28.25],[20.94,-45.97],11.48,30.72,sa>0);
   screen([20.94,-45.97],[-4.83,-42.34],11.48,30.72,ca<0);
   screen([-20.6,-19.32],[-20.92,-5.12],11.48,30.72,sa<0);
   screen([-20.92,-5.12],[-21.16,7.32],11.48,21.34,sa<0);
   screen([-21.16,7.32],[-21.44,21.47],7.2,26.46,sa<0);
     // Lift one bay further into a legible detail at a different scale.
     const detail=ease((k-.17)/.83);
     const nx=v[1],ny=Math.round(nx*1.82);
     // The same unit light vector drives both the screen and its receiving plane.
     const phi=(53+v[2])*PI/180,alt=v[3]*PI/180;
     const sun=[sin(phi)*cos(alt),sin(alt),cos(phi)*cos(alt)];
     const cast=(p,d)=>p.map((x,i)=>x-sun[i]*d);
     if(k<.76){
       const opacity=1-ease(k/.76);
       const point=[20.9,22+split,-33];
       const origin=cast(point,-20);
       handle(origin);
       for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
         const through=[point[0],point[1]+i*3,point[2]+j*3];
         const start=cast(through,-20),end=cast(through,8);
         line(2,[start,through],{width:.8,color:accent,depth:530,opacity:opacity*.78,anchor:false});
         line(2,[through,end],{width:.6,dash:[2,2],color:light,depth:531,opacity:opacity*.5,anchor:false});
         dot(2,through,1.25,{color:light,depth:532,opacity,anchor:false});
       }
       dot(2,origin,3.2,{color:light,opacity,depth:533,anchor:false});
     }
     if(detail>0){
       const angle=53*PI/180;
       const panel=(u,y,fold)=>lerp([20+u*.10,y,-37+u*.21],
         [1.28*u*cos(angle)+fold*sin(angle),y,-1.28*u*sin(angle)+fold*cos(angle)],detail);
       const left=-24,top=28+split+56*detail,btm=top-16-19*detail;
       for(let j=0;j<3;j++){
         const start=left+16*j+.5,depth=[-.7,1.6,-1][j];
         const points=[panel(start,top,depth),panel(start+14.8,top,depth-.9),panel(start+14.8,btm,depth-.9),panel(start,btm,depth)];
         face(j===2?1:0,points,{holes:{nx,ny},fill:242,ink:76,width:1,opacity:detail,depth:620});
         // Transfer the aperture centres to an offset plane to show alignment.
         const at=(u,v)=>lerp(lerp(points[0],points[1],u),lerp(points[3],points[2],u),v);
         const back=(u,v)=>cast(at(u,v),20*detail);
         if(j===1&&k>=.76)handle(back(.5,.5));
         const near=projection(back(0,0))[2]>projection(points[0])[2];
         for(let row=0;row<=ny;row+=2){
           line(0,[back(0,row/ny),back(1,row/ny)],{...hair,depth:615,opacity:detail*.45,anchor:false});
         }
         for(let col=0;col<=nx;col++){
           const u=col/nx;
           line(0,[back(u,0),back(u,1)],{...hair,depth:615,opacity:detail*.51,anchor:false});
           if(!col||col===nx)continue;
           for(let row=2;row<ny;row+=2){
             const v=row/ny,p=at(u,v),q=back(u,v);
             const lit=Math.abs(v+u*.14-(.23+sun[1]*.72))<.16;
             if(lit||col%4===0)line(0,[p,q],{color:lit?accent:"#dbe0e2",width:lit?.74:.49,depth:near?623:616,opacity:detail*(lit?.6:.23),anchor:false});
             dot(0,q,lit?1.38:.85,{width:0,depth:617,color:lit?light:"#c6d1d5",opacity:detail,anchor:false});
           }
         }
         for(const p of points)dot(1,p,2.2,{depth:624,opacity:detail,anchor:false});
         const flange=[points[1],panel(start+15.35,top,depth-2),panel(start+15.35,btm,depth-2),points[2]];
         face(1,flange,{fill:226,ink:113,width:.62,depth:621,opacity:detail});
       }
       anchor(0,panel(-20,top-6,0));anchor(1,panel(8,top-15,1));
       for(const r of [-1,1])line(-1,[panel(23*r,btm,-1),[20,26+split,-37+6*r]],{...axis,opacity:detail*.7,depth:-210});
     }
     if(k>.05)for(const j of [0,1]){
        const pt=wing[j][j?11:10];line(-1,[[pt[0],28,pt[1]],[pt[0],26+split,pt[1]]],{...axis,depth:-210,opacity:k});
     }
   }
 if(kind==="station"){
   const {roof,hem,platforms}=studyShapes;
   const t=state.phase??1,plot=state.playing?ease((t-.26)/.25):k;
   const cross=state.playing?ease((t-.41)/.28):k;
   const weave=state.playing?ease((t-.55)/.38):1;
   const height=v[0]*.01*(state.playing?mix(1,.25+weave*.75,plot):1);
   // A Hermite peak moves along the station. A neutral mapper exactly retains the original sections.
   const crest=v[1]/100;
   const raise=(y,s)=>limenLevel(y,s,height,crest);
   function at(s,u,lift=0){
     // Samples are cosine spaced to retain both rounded ends of the station.
     const row=sample(roof,Math.acos(1-2*clamp(s))/PI),level=u*8,i=min(7,Math.floor(level));
     const y=mix(row[i+3],row[i+4],level-i);
     return [mix(row[1],row[2],u),raise(y,s)+lift,row[0]+17];
   }
   const rows=v[2],bays=v[3];
   const across=(s,lift=0)=>seq(9,u=>at(s,u,lift));
   const edge=(u,lift=0)=>roof.map((row,i)=>[row[1+u],raise(row[3+u*8],(1-cos(PI*i/(roof.length-1)))*.5)+lift,row[0]+17]);
   const rim=[...edge(0),...edge(1).reverse()];
   const lip=hem.map(([x,y,z],i)=>[x,min(rim[i][1]-.32,y+(height-1)*.35*(y-17)),z+17]);
   // A section cut through the rail corridor leaves the crossing and platforms legible.
   function strip(z0,z1,h,L,R,d){
     deck(3,[[L,z0],[R,z0],[R,z1],[L,z1]],h,.48,d,249);
   }
   strip(-12.4,7,-.33,-72,69,-321);
   strip(-11.35,-8.52,.7,-64,61,-313);
   strip(-2.52,1,.7,-60,67,-313);
   strip(3.85,6,.7,-59,66,-313);
   for(const z of [-6.88,-4.39,2.46]){
     for(const delta of [-.67,.67])line(3,[[-72,.02,z+delta],[69,.02,z+delta]],{ink:145,width:.7,depth:-311});
   }
   for(const x of [-38,-25,-9,9,27]){
     for(const z of [-9.7,-.7,5])mark(3,[[x,.72,z],[x,9.6,z]],{tube:.76,ink:150,depth:-260});
   }
   const floor=i=>platforms[i].map(([x,z])=>[x,z+17]);
   deck(3,floor(2),5.5,.57,-235,249);
   deck(3,floor(1),9.91,.78,-216,249);
   deck(3,floor(0),14.28,.47,-204);
   // Project a curtain wall from the inner roof line down to the two hall levels.
   const floorAt=p=>p[2]<7.05?9.85:.45;
   const clockwise=rim.reduce((s,[x,y,z],i)=>{const q=rim[(i+1)%rim.length];return s+x*q[2]-z*q[0]},0)>0?1:-1;
   const front=(p,q)=>clockwise*((q[2]-p[2])*sa-(q[0]-p[0])*ca)>0;
   const n=rim.length;
   // A narrow continuous apron meets the base of the V supports on each level.
   const apron=rim.map((p,i)=>atHeight(lerp(p,lip[i],.71),floorAt(p)));
   const curb=apron.map(p=>atHeight(p,p[1]-.56));
   for(let i=0;i<n;i++){
     const j=(i+1)%n;
     if(abs(apron[i][1]-apron[j][1])>2){
       const corner=lerp(apron[i],apron[j],.5),d=front(apron[i],apron[j])?96:-153;
       line(3,[apron[i],atHeight(corner,apron[i][1]),atHeight(corner,apron[j][1]),apron[j]],{...grey,depth:d});
       continue;
     }
     const A=apron[i],B=apron[j],C=atHeight(rim[j],B[1]),D=atHeight(rim[i],A[1]);
     const d=front(A,B)?mid(A,B)+10:-153;
     face(3,[A,B,C,D],{fill:249,width:0,depth:d});
     face(3,[A,B,curb[j],curb[i]],{fill:239,width:0,depth:d+.001});
     line(3,[A,B],{ink:127,width:.74,depth:d+.002});
     line(3,[curb[i],curb[j]],{...grey,depth:d+.003});
   }
   const sill=rim.map(p=>atHeight(p,9.8));
   face(3,sill,{fill:251,ink:126,width:.68,depth:-175});
   // The three main voids of the concourse and passenger floors remain visible through the open roof.
   const voids=[
     [[-30.7,-33.4],[-30.1,-40.8],[-27.6,-45.2],[-23.6,-48.1],[-11.8,-53.2],[23.7,-53],[24,-33.3]],
     [[4.1,-63.8],[8.6,-73.6],[11.3,-83.8],[23.2,-83.9],[22.1,-70.7],[22.6,-63.8]],
     [[-10.1,-13.4],[-6.5,-15.7],[4.2,-11.5],[22.8,-7],[23,-2],[20.5,4.2],[16.1,11.5],[9.2,19.2],[7.6,10.6],[3.8,1.9],[-1.2,-5]]
   ];
   for(const ring of voids){
     const p=ring.map(([x,z])=>[x,9.91,z+17]);
     face(3,p,{fill:242,ink:135,width:.66,depth:-171});
     line(3,loop(p.map(([x,y,z])=>[x,y+1,z])),{...trace,depth:-170});
   }
   const outer=lip.map(p=>atHeight(p,p[1]-.65));
   for(let i=0;i<n;i++){
     const j=(i+1)%n;
     const a=rim[i],b=rim[j],d=mid(a,b),low=floorAt(lerp(a,b,.5));
     const near=front(a,b);
     const depth=near?d:-145;
     const A=atHeight(a,low),B=atHeight(b,low);
     face(3,[A,B,b,a],{fill:near?247:252,width:0,depth});
     for(const y of [low,low+.65,5.5,9.9,10.52,14.3]){
       if(y<low-.04||y>=min(a[1],b[1]))continue;
       line(3,[atHeight(a,y),atHeight(b,y)],{ink:y===low?104:156,width:y===low?.79:.56,depth:depth+.001});
     }
     const length=hypot(a[0]-b[0],a[2]-b[2]);
     if(length>1.9||i%2===0)line(3,[A,a],{...trace,depth:depth+.002});
     if(length>4.6)for(let x=2.2;x<length-1;x+=2.25)line(3,[lerp(A,B,x/length),lerp(a,b,x/length)],{...trace,depth:depth+.003});
     // The hem stays over the glass as the diagrid rises away.
     const fa=lip[i],fb=lip[j],fd=front(fa,fb)?182+mid(fa,fb):-92;
     face(3,[a,b,fb,fa],{fill:248,width:0,depth:fd});
     face(3,[fa,fb,outer[j],outer[i]],{fill:238,width:0,depth:fd+.001});
     // Read the roll of the roof edge as a set of parallel section lines.
     for(const v of [.16,.33,.50,.67,.84]){
       line(3,[lerp(a,fa,v),lerp(b,fb,v)],{ink:162,width:.49,opacity:.7,depth:fd+.002});
     }
     if(i%2===0)line(3,[a,fa],{ink:124,width:.54,opacity:.48,depth:fd+.002});
     line(3,[fa,fb],{ink:91,width:1.05,depth:fd+.003});
     line(3,[outer[i],outer[j]],{ink:135,width:.63,depth:fd+.003});
     if(front(fa,fb)!==front(fb,lip[(j+1)%n]))line(3,[b,fb,outer[j]],{ink:117,width:.77,depth:fd+.004});
   }
   // Equal distances along the perimeter locate the leaning exterior supports.
   const dist=[0];
   for(let i=0;i<n;i++){
     const a=lip[i],b=lip[(i+1)%n];
     dist.push(dist[i]+hypot(a[0]-b[0],a[2]-b[2]));
   }
   function point(f,ring){
     const l=((f+1)%1)*dist[n];let i=0;
     while(i<n-1&&dist[i+1]<l)i++;
     return lerp(ring[i],ring[(i+1)%n],(l-dist[i])/max(.001,dist[i+1]-dist[i]));
   }
   const count=52;
   for(let i=0;i<count;i++){
     const f=i/count;
     const left=point(f-.5/count,outer),right=point(f+.5/count,outer);
     const foot=point(f,rim);
     const base=lerp(foot,point(f,lip),.61);
     const start=atHeight(base,floorAt(foot));
     const depth=front(left,right)?120:-136;
     if(i%2===0)dot(3,start,1.45,{ink:145,color:light,opacity:.96,depth:depth+.1,anchor:false});
     for(const end of [left,right])line(3,[start,end],{ink:122,width:.77,depth});
   }
   line(3,loop(rim),{ink:100,width:.91,depth:310});
   anchor(3,[-70,0,-6],[66,0,-6]);
   const lattice=53*k,sections=99*k;
   handle(at(crest,.5,lattice));
   const border=edge(0,lattice).concat(across(1,lattice),edge(1,lattice).reverse(),across(0,lattice).reverse());
   const lower=border.map(([x,y,z])=>[x,y-1.25,z]);
   face(2,lower,{fill:236,ink:141,width:.61,depth:321});
   face(2,border,{fill:251,ink:75,width:1.05,depth:322});
   for(let j=1;j<2*bays;j++)line(2,seq(57,s=>at(s,j/(2*bays),lattice)),{...soft,opacity:.52,depth:323,anchor:false});
   const original=state.playing?1-ease((t-.19)/.13):0;
   // The diamonds and the plotted sections use the same stations and graph height.
   for(const dir of [1,-1]){
     for(let j=0;j<=bays;j++){
       const end=j+dir;if(end<0||end>bays)continue;
       for(let i=j%2;i<rows;i+=2){
         const p=at(i/rows,j/bays,lattice),q=at((i+1)/rows,end/bays,lattice);
         const f=state.playing?max(original,clamp((weave*1.37-i/rows-(dir<0?.13:0))*5)):1;
         const hot=dir===1&&Math.abs(i/rows-crest)<.25;
         line(2,[p,lerp(p,q,f)],{ink:dir===1?86:110,color:hot?light:null,width:dir===1?1.18:.91,depth:325,opacity:.11+.89*f});
         if(dir===1&&i%3===0)dot(2,p,1.6,{depth:327,opacity:f,color:hot?accent:"#fff8e5"});
         if(f>.1){
           const s=(i+.5)/rows,u=(j+end)*.5/bays;
           const center=at(s,u,lattice);
           for(const r of [at(i/rows,end/bays,lattice),at((i+1)/rows,j/bays,lattice)])
             line(2,[center,lerp(center,r,f)],{ink:146,width:.53,depth:324,opacity:.68*f,anchor:false});
         }
       }
     }
   }
   if(k>0){
     for(let i=0;i<=rows;i+=2){
       const s=i/rows;
       line(1,across(s,sections),{ink:78,width:.92,opacity:cross,depth:380});
       if(i<rows)line(1,across(s+1/rows,sections),{...hair,opacity:cross,depth:380});
       for(const u of [0,.5,1])dot(1,at(s,u,sections),1.58,{color:u===.5?accent:"#dfdfdb",opacity:cross,depth:382});
       if(i%4===0){
         line(-1,[at(s,.5,lattice),at(s,.5,sections)],{...axis,opacity:k*.72,depth:319});
         line(-1,[at(s,1,sections),at(s,1,lattice)],{...hair,opacity:k*.55,depth:319});
       }
       if(!(i%8))line(-1,[at(s,0,lattice),at(s,0,sections)],{...axis,opacity:k*.54,depth:-380});
     }
     for(const u of [0,1]){
       line(1,edge(u,sections),{...hair,opacity:cross,depth:380});
       for(const s of [.12,.5,.88])line(-1,[at(s,u),at(s,u,lattice)],{...axis,opacity:k*.45,depth:-370});
     }
     const G=s=>{const [,y,z]=at(s,.5);return [0,24+144*k+(y-24)*2.35,z]};
     const bottom=s=>[0,24+144*k,G(s)[2]];
     if(k>.55)handle(G(crest));
     line(0,[bottom(0),bottom(1)],{ink:132,width:.72,opacity:plot,depth:395});
     for(let i=0;i<=16;i++){
       const s=i/16;
       line(0,[bottom(s),G(s)],{color:accent,width:.86,opacity:plot,depth:395});
       for(let j=1;j<=3&&i<16;j++){
         const r=s+j/64;
         line(0,[bottom(r),G(r)],{width:.64,color:accent,opacity:.61*plot,depth:395});
       }
       if(i%2===0)line(-1,[G(s),at(s,.5,sections)],{...axis,color:light,opacity:plot*.67,depth:377});
       if(i%2===0)dot(0,G(s),2.15,{opacity:plot,depth:405});
     }
     line(0,seq(81,s=>G(s*plot)),{...bold,width:1.52,color:accent,halo:true,opacity:plot,depth:400});
   }
 }
}
