// The loading animation: a project flies together on a turning axon, drawn by one small WebGL 2 program.
// It runs in a worker, so it stays smooth while the page behind it is busy opening the real model.
(()=>{
function assembly(canvas,buf,cfg,say){
 const {scale=200,unit=1,box,low,high,light}=cfg
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:false,depth:true,powerPreference:'high-performance'});if(!gl){say({type:'fail'});return null}
 const head=new Uint32Array(buf,0,4),[nv,nt,np,nop]=head,u8=new Uint8Array(buf);let o=16
 const pos=new Int16Array(nv*4),id=new Uint16Array(nv)
 for(let a=0;a<3;a++){let s=0;for(let i=0;i<nv;i++){s=(s+(u8[o]|u8[o+1]<<8))<<16>>16;pos[i*4+a]=s;o+=2}}
 for(let i=0;i<nv;i++)pos[i*4+3]=u8[o++]
 {let s=0;for(let i=0;i<nv;i++){s+=u8[o++];id[i]=s}}
 const F=9,meta=new Float32Array(buf.slice(o,o+np*F*4));o+=np*F*4;o+=(-o)&3
 const idx=new Uint32Array(nt*3);{const n=nt*3;let s=0;for(let i=0;i<n;i++){const z=u8[o+i]|u8[o+n+i]<<8|u8[o+2*n+i]<<16|u8[o+3*n+i]<<24;s+=(z>>>1)^-(z&1);idx[i]=s}}
 // One row of numbers per piece: where it lands, when, from where, and how it tumbles.
 const mid=[(box[0]+box[1])/2,(box[2]+box[3])/2]
 const TW=512,rows=Math.ceil(np*4/TW),tab=new Float32Array(TW*rows*4);let sd=5;const rnd=()=>((sd=Math.imul(sd,1664525)+1013904223)>>>0)/4294967296
 for(let i=0;i<np;i++){const g=k=>meta[k*np+i],x=g(0),y=g(1),z=g(2),land=g(3),size=g(4),look=g(5),q=i*16
  const u=rnd()*2-1,a=rnd()*6.283,r=Math.sqrt(1-u*u),reach=Math.pow(rnd(),.5),wide=(9+22*reach)*unit
  tab.set([x,y,z,land],q);tab.set([(x-mid[0])*-.42+r*Math.cos(a)*wide,(10+Math.abs(u)*13*reach+rnd()*7)*unit-(y-low)*.18,(z-mid[1])*-.42+r*Math.sin(a)*wide,.17+.10*rnd()+Math.min(.06,size*.004/unit)],q+4)
  const b=rnd()*6.283,c=rnd()*2-1,d=Math.sqrt(1-c*c);tab.set([d*Math.cos(b),c,d*Math.sin(b),(1.6+rnd()*3.2)*(rnd()<.5?-1:1)*(size>9*unit?.45:1)],q+8);tab.set([g(6),g(7),g(8),look],q+12)}
 const tex=(w,h,int,fmt,type,data,f)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,int,w,h,0,fmt,type,data);for(const p of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
 const table=tex(TW,rows,gl.RGBA32F,gl.RGBA,gl.FLOAT,tab,gl.NEAREST)
 const SM=2048,shade=tex(SM,SM,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE)
 const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shade,0);gl.drawBuffers([gl.NONE])
 const VS=`#version 300 es
 precision highp float;precision highp sampler2D;layout(location=0)in vec4 p;layout(location=1)in uint id;uniform sampler2D table;uniform mat4 vp,lp;uniform float T,swirl,per;out vec3 w,l;out float ao;flat out vec4 tone;flat out float near_;
 vec4 row(int i,int k){int n=i*4+k;return texelFetch(table,ivec2(n%512,n/512),0);}
 void main(){int i=int(id);vec4 a=row(i,0),b=row(i,1),c=row(i,2);tone=row(i,3);
  float k=clamp((T-(a.w-b.w))/b.w,0.,1.),e=1.-pow(1.-k,3.),drop=smoothstep(.35,1.,e),s=smoothstep(0.,.22,k);
  vec3 off=b.xyz*(1.-e);float q=(1.-e)*1.5*swirl;off.xz=mat2(cos(q),sin(q),-sin(q),cos(q))*off.xz;off.y=b.y*(1.-e*mix(.72,1.,drop));
  float t=c.w*(1.-e)*(1.-.35*e);vec3 v=vec3(p.xyz)*per-a.xyz;v=v*cos(t)+cross(c.xyz,v)*sin(t)+c.xyz*dot(c.xyz,v)*(1.-cos(t));
  w=a.xyz+off+v*s;ao=mix(.82,p.w/255.,smoothstep(.55,1.,k));near_=k;vec4 z=lp*vec4(w,1.);l=z.xyz*.5+.5;
  #ifdef CAST
  gl_Position=(k<=0.||tone.w==1.)?vec4(2.,2.,2.,1.):z;
  #else
  gl_Position=k<=0.?vec4(2.,2.,2.,1.):vp*vec4(w,1.);
  #endif
 }`
 const FS=`#version 300 es
 precision highp float;precision highp sampler2DShadow;in vec3 w,l;in float ao;flat in vec4 tone;flat in float near_;uniform sampler2DShadow shade;uniform vec3 sun;uniform vec4 eye4;uniform float near4;uniform float grey;out vec4 o;
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){vec3 eye=eye4.w>.5?normalize(eye4.xyz-w):eye4.xyz,n=normalize(cross(dFdx(w),dFdy(w)));if(dot(n,eye)<0.)n=-n;
  float lit=0.;for(int i=0;i<9;i++){vec2 q=vec2(float(i%3)-1.,float(i/3)-1.)*.00062;lit+=texture(shade,vec3(l.xy+q,l.z-.0013));}lit/=9.;
  if(any(lessThan(l.xy,vec2(0.)))||any(greaterThan(l.xy,vec2(1.))))lit=1.;
  if(tone.w==3.&&eye4.w>.5&&smoothstep(2.,7.,distance(eye4.xyz,w)*near4)<fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))))discard;// leaves open up as the camera passes
  float leaf=tone.w==3.?1.:0.,d=max(0.,dot(n,sun));d=mix(d,.42+.58*abs(dot(n,sun)),leaf);
  vec3 c=tone.rgb;float g=dot(c,vec3(.3,.6,.1));c=mix(c,vec3(mix(g,.60,.62)),grey*(1.-smoothstep(.55,1.,near_)));
  float a=mix(ao,1.,.10);vec3 sky=mix(vec3(.50,.51,.50),vec3(.74,.80,.90),n.y*.5+.5);
  vec3 h=c*(sky*a*a*.78+vec3(1.,.94,.84)*d*lit*mix(1.75,1.35,leaf)*mix(.75,1.,a)+vec3(.05)*a);
  float al=1.;if(tone.w==1.){float f=pow(1.-abs(dot(n,eye)),3.);h=mix(c*.55*(.4+.6*a),vec3(.86,.92,.96),.30+.5*f);al=.46;}
  if(tone.w==2.){h=c*(.62+.22*a+.34*lit*d);al=.80;}
  o=vec4(pow(aces(h*.93),vec3(1./2.2)),al*smoothstep(0.,.10,near_));}`
 const make=(d,f)=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,VS.replace('precision highp float;',(d?'\n#define CAST\n':'')+'precision highp float;')],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);const u={};for(const n of ['vp','lp','T','table','shade','sun','eye4','near4','grey','swirl','per'])u[n]=gl.getUniformLocation(p,n);return {p,u}}
 const draw=make(0,FS),cast=make(1,'#version 300 es\nprecision lowp float;void main(){}')
 const vao=gl.createVertexArray();gl.bindVertexArray(vao);const vb=(d,l,s,t,i)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);gl.enableVertexAttribArray(l);i?gl.vertexAttribIPointer(l,s,t,0,0):gl.vertexAttribPointer(l,s,t,false,0,0)}
 vb(pos,0,4,gl.SHORT);vb(id,1,1,gl.UNSIGNED_SHORT,1);const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW)
 // Camera: the same axon as the 3D model.
 const look=(d,up,c)=>{const n=Math.hypot(...d),z=d.map(v=>v/n),x=[up[1]*z[2]-up[2]*z[1],up[2]*z[0]-up[0]*z[2],up[0]*z[1]-up[1]*z[0]],m=Math.hypot(...x);x.forEach((v,i)=>x[i]=v/m);const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];const D=v=>-(v[0]*c[0]+v[1]*c[1]+v[2]*c[2]);return [x,y,z].map(v=>[...v,D(v)])}
 const ortho=(R,hw,hh,oy,near,far)=>{const [x,y,z]=R,m=new Float32Array(16);for(let i=0;i<4;i++){m[i*4]=x[i]/hw;m[i*4+1]=y[i]/hh;m[i*4+2]=-z[i]*2/(far-near)}m[13]-=oy;m[14]-=(far+near)/(far-near);m[15]=1;return m}
 const sun=(()=>{const n=Math.hypot(...light);return light.map(a=>a/n)})()
 // Fit the shadow map to the block, with room above for pieces on their way in.
 const heart=[mid[0],(low+high)/2,mid[1]],LR=look(sun,[0,1,0],heart),B=[1e9,-1e9,1e9,-1e9,1e9,-1e9]
 for(const x of [box[0],box[1]])for(const y of [low,high+8*unit])for(const z of [box[2],box[3]])LR.forEach((v,i)=>{const d=v[0]*x+v[1]*y+v[2]*z+v[3];B[i*2]=Math.min(B[i*2],d);B[i*2+1]=Math.max(B[i*2+1],d)})
 LR[0][3]-=(B[0]+B[1])/2;LR[1][3]-=(B[2]+B[3])/2;LR[2][3]-=(B[4]+B[5])/2
 const lp=ortho(LR,(B[1]-B[0])/2+unit,(B[3]-B[2])/2+unit,0,-(B[5]-B[4])/2-20*unit,(B[5]-B[4])/2+20*unit),reach=2.2*Math.hypot(box[1]-box[0],box[3]-box[2],high-low)
 const rad=Math.PI/180
 function frame(s){const W=canvas.width,H=canvas.height,ar=W/H,az=s.az*rad,el=s.el*rad,eye=[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)],h=s.span/2
  const t=s.t,oy=2*(s.oy||0);let vp,at
  if(s.lens>1.5){// A long lens far away looks like the axon, so easing the lens open turns the axon into a real camera.
   const f=1/Math.tan(s.lens*rad/2),d=h*f,R=look(eye,[0,1,0],t.map((v,i)=>v+eye[i]*d)),near=Math.max(.05*unit,d-reach),far=d+reach,[x,y,z]=R;vp=new Float32Array(16)
   for(let i=0;i<4;i++){vp[i*4]=x[i]*f/ar;vp[i*4+1]=y[i]*f+z[i]*oy;vp[i*4+2]=-z[i]*(far+near)/(far-near);vp[i*4+3]=-z[i]}vp[14]-=2*far*near/(far-near);at=[...t.map((v,i)=>v+eye[i]*d),1]
  }else{vp=ortho(look(eye,[0,1,0],t),h*ar,h,oy,-reach,reach);at=[...eye,0]}
  gl.bindVertexArray(vao);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,table);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND)
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SM,SM);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(cast.p);gl.uniform1i(cast.u.table,0);gl.uniformMatrix4fv(cast.u.lp,false,lp);gl.uniform1f(cast.u.T,s.T);gl.uniform1f(cast.u.swirl,1);gl.uniform1f(cast.u.per,1/scale);gl.drawElements(gl.TRIANGLES,nop*3,gl.UNSIGNED_INT,0)
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(draw.p);const u=draw.u
  gl.uniform1i(u.table,0);gl.uniform1i(u.shade,1);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,shade);gl.uniformMatrix4fv(u.vp,false,vp);gl.uniformMatrix4fv(u.lp,false,lp);gl.uniform1f(u.T,s.T);gl.uniform1f(u.swirl,1);gl.uniform1f(u.per,1/scale);gl.uniform3fv(u.sun,sun);gl.uniform4fv(u.eye4,at);gl.uniform1f(u.near4,1/unit);gl.uniform1f(u.grey,s.grey??.75)
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.drawElements(gl.TRIANGLES,nop*3,gl.UNSIGNED_INT,0);gl.depthMask(false);gl.drawElements(gl.TRIANGLES,(nt-nop)*3,gl.UNSIGNED_INT,nop*12);gl.depthMask(true);return vp
 }
 return {frame,size(w,h){canvas.width=w;canvas.height=h}}
}
// ---- places: where each project sits, how high it is, its sun, and the first view of its model and walkthrough
const R=Math.PI/180,smooth=(x,a,b)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
const PLACES={
 "sana-nova":{walk:{at:[10.55, 2.635, 28.15],az:19.5,lens:44},box:[-34,46,-56,64],low:-6.4,high:30,light:[236.8,229.9,-82.6],home(w,h){const a=w/h,s=a<.8;return {t:[0,5.4,-5],az:s?21:49,el:s?53:32,span:Math.max(128,(s?111:185)/a),oy:w<771||h<561?-.005:-.008}}},
 "wave-station":{walk:{at:[17.92, 2.16, 68],az:2.9,lens:67},box:[-74,62,-112,108],low:-15,high:36,unit:1.3,light:[170.3,236.9,184.1],home(w,h){return {t:[-4,8,0],az:-34.236,el:24.08,span:Math.max(134.15,169/(w/h)),oy:w<771||h<561?-.035:-.012}}},
 "velare":{walk:{at:[-11.64, 1.58, -11.58],az:-137.7,lens:67},box:[-32,51,-40,56],low:-6,high:73,unit:.95,light:[-150,190,-240],home(w,h){const a=w/h,s=a<.81;return {t:[0,s?30.8:31.65,1],az:s?-164:-171,el:s?19:18.8,span:Math.max(s?117:99,(s?55:80)/a),oy:s?-.03:-.021}}},
 "catasta":{walk:{at:[5.27, 1.55, 30.73],az:-26.0,lens:67},box:[-34,34,-33,44],low:-3.2,high:31,unit:.8,light:[-38.7,210.9,270.3],home(w,h){return {t:[0,13.1,0],az:.665/R,el:.478/R,span:70.8*Math.max(1,1.29*h/w),oy:0}}},
 "water-cherry":{walk:{at:[3.2, 1.2, 17.2],az:24.1,lens:56},box:[-32,34,-26,24],low:-3,high:9,unit:.6,scale:400,light:[-27.7,194.7,283.5],home(w,h){const i=smooth(h/w,1.04,1.92);return {t:[-.5*i,1.65,0],az:(.307+i*1.014)/R,el:(.571+.198*i)/R,span:39.6*Math.max(1,1.56*h/w)*(1-.239*i),oy:0}}},
 "paramorphic":{walk:{at:[4.66, 1.63, 5.29],az:41.1,lens:67},box:[-4.6,4.6,-5.4,4],low:-.45,high:2.8,unit:.075,scale:2000,light:[-.75,26.1,30.3],home(w,h){const a=w/h,n=v=>Math.hypot(...v),v=[-6.75,3.45,6.55],to=l=>{const k=l/n(v);v.forEach((x,i)=>v[i]=x*k)};let f=37;to(Math.min(65,Math.max(n(v),6.5*(w<650?1.16:1)/(2*Math.tan(37*R/2)*a))));if(a<.9){f=51;to(Math.min(14,5.25/(2*Math.tan(f*R/2)*a)));v[1]+=1.8}const d=n(v);return {t:[0,1.24,-.86],az:Math.atan2(v[0],v[2])/R,el:Math.asin(v[1]/d)/R,span:2*d*Math.tan(f*R/2),lens:f,oy:0}}}
}

// ---- timing: runs one arrival, waits as long as the page needs, then says when to leave
function arrival(canvas,buf,o,say){
 const P=PLACES[o.name],A=assembly(canvas,buf,P,say);if(!A)return null
 const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),soft=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*x*(x*(6*x-15)+10)},mix=(a,b,k)=>a+(b-a)*k
 const speed=o.speed||1,still=o.still,U=P.unit||1,next=self.requestAnimationFrame?f=>self.requestAnimationFrame(f):f=>setTimeout(()=>f(performance.now()),16)
 let w=o.w,h=o.h,sharp=1,t=0,last=0,over=false,ready=o.ready?0:-1,off=0,vel=0,dive=null,left=false,slow=0,frames=0
 const fit=()=>{const d=Math.min(o.dpr||1,1.6)*sharp;A.size(Math.max(1,Math.round(w*d)),Math.max(1,Math.round(h*d)))};fit()
 const grow=t=>{const x=clamp(t/6.9);return .045+x*.86+.14*x*x},leave=()=>{if(!left){left=true;say({type:'leave'})}}
 const W=P.walk,start=W.az-60-27*6.9
 function pose(dt){
  const H=P.home(w,h),s={T:still?1.1:grow(t),t:H.t,el:H.el,az:H.az,span:H.span,oy:H.oy,lens:H.lens||0},since=ready<0?-1:t/speed-ready
  if(still){if(since>1.2)leave();return s}
  if(o.kind!=='walk'){
   const x=clamp(t/7.5);s.az-=215*Math.pow(1-x,2.15);s.span*=1+.11*(1-soft(0,7.5,t));if(H.lens)s.lens=mix(1.6,H.lens,soft(2.6,7.5,t))
   // Not ready yet: sway around the opening angle. Ready: settle back onto it exactly.
   if(t>7.5){if(since<0){const goal=5*(1-Math.cos(.5*(t-7.5)));vel=(goal-off)/Math.max(dt,.001);off=goal}else{const a=-22*off-9.4*vel;vel+=a*dt;off+=vel*dt}}
   s.az+=off;if(since>1.15&&t>7.4&&Math.abs(off)<.03&&Math.abs(vel)<.12)leave();return s
  }
  s.az=start+27*t;s.span*=1.06;if(H.lens)s.lens=1.6
  if(!dive&&t>6.9&&since>.25){let turn=((W.az-s.az)%360+360)%360;if(turn>230)turn-=360;dive={t,az:s.az,turn,long:2.5+Math.abs(turn)/170}}
  if(dive){const k=clamp((t-dive.t)/dive.long),e=soft(0,1,k),q=k*k*(3-2*k),near=10*U,g=W.az*Math.PI/180
   s.az=dive.az+dive.turn*q+27*dive.long*k*(1-k)*(1-k);const lens=mix(1.6,W.lens,e*e),end=2*near*Math.tan(W.lens*Math.PI/360)
   s.lens=lens;s.span=Math.exp(mix(Math.log(s.span),Math.log(end),e));s.el=mix(s.el,3,e);s.oy=mix(s.oy,0,e)
   const goal=[W.at[0]-Math.sin(g)*near,W.at[1]-.05*near,W.at[2]-Math.cos(g)*near];s.t=s.t.map((v,i)=>mix(v,goal[i],Math.min(1,e*1.35)));if(k>.56)leave()}
  return s
 }
 function step(now){if(over)return;const real=last?now-last:16;last=now;const dt=Math.min(.05,real/1000);t+=dt*speed
  // Slower graphics cards get a slightly softer picture instead of a stutter.
  if(++frames>8){slow=slow*.9+Math.min(100,real)*.1;if(slow>23&&sharp>.55&&frames%14===0){sharp*=.82;slow=16;fit()}}
  A.frame(pose(dt*speed));if(frames===1)say({type:'start'});next(step)}
 if(!o.manual)next(step)
 return {tell(m){if(m.ready&&ready<0)ready=t/speed;if(m.w){w=m.w;h=m.h;fit()}if(m.stop)over=true},view(){return Array.from(A.frame(pose(0)))},film(dt,draw=true){t+=dt;const s=pose(dt);if(draw)A.frame(s);return left},get sharp(){return sharp}}
}
async function openPieces(url){const r=await fetch(url);if(!r.ok)throw Error(r.status);return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope){
 let run=null,held={}
 self.onmessage=async({data})=>{
  if(!data.canvas){if(run)run.tell(data);else Object.assign(held,data);return}
  try{const buf=await openPieces(data.url);run=arrival(data.canvas,buf,{...data,...(held.w?{w:held.w,h:held.h}:{})},m=>self.postMessage(m));if(run&&held.ready)run.tell({ready:true})}
  catch(e){self.postMessage({type:'fail',why:String(e)})}
 }
}
else Object.assign(self,{arrival,openPieces,ARRIVE_PLACES:PLACES})
})()
