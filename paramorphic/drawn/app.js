(async()=>{
// Paramorphic as a drawing. building.js is the exhibit, every stud on its own, with its schoolyard; growth.js its trees, grass and people.
const load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)}),later=load('drawn/growth.js?v=1');later.catch(()=>{});
let turn=performance.now();const pause=async(ms=9)=>{if(performance.now()-turn>ms){await new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)});turn=performance.now()}};
const T=THREE,$=i=>document.getElementById(i),V=T.Vector3,K=10;T.ColorManagement.enabled=true;T.ColorManagement.legacyMode=false;
const q=new URLSearchParams(location.search),PAPER='#f1f0f8',INK='#26245f',R0=300,R1=425;
const C3=x=>new T.Color(x),lin=x=>{x/=255;return x<.04045?x/12.92:((x+.055)/1.055)**2.4};
// Honey timber, turquoise paint and indigo string; the school keeps its brick, cream and cedar.
const WOOD=['#e6bd80','#dfb273','#ebc78f','#d9a968','#e3b87a'],COAT='#2fb3ab',METAL='#8f93b4',STRING='#4a4fb3',BEAD=['#2f8fe0','#3aa65a','#e85b94','#f4b52c'];
const land={Ink:'#3a3a66',Oak:'#dcae6e',Alloy:'#8d93b3',Asphalt:'#bdbccb',Brick:'#d68a74',Cedar:'#d69f63',Glass:'#9fcfe2',Lawn:'#c9ec9d',Lawn2:'#bfe492',Paving:'#ecdcc3',Plaster:'#f8e7c6',Roof:'#b3b4d0',Teal:'#37b3ab',Wall:'#f1dcb6',Mint:'#bde7d8',Ocean:'#3f83d8',Flax:'#5a5fc6',Paper:'#fffaf0',Birch:'#ecd09a',Fern:'#79b260',Olive:'#93b55a',Rock:'#bab6bb',White:'#ffffff'};
const SIGN={Ink:'#2c2a66',Paper:'#fff8ea',Mint:'#c5ecdd',Teal:'#2fb3ab',Frost:'#dcebf6',Ivory:'#fffdf5',Nickel:METAL};
const unzip=async b=>new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),bytes=t=>new Blob([Uint8Array.from(atob(t),c=>c.charCodeAt(0))]);
let raw,buf;const un=(a,l,n)=>{const v=new Uint32Array(l);for(let j=0;j<n;j++)for(let i=0;i<l;i++)v[i]|=raw[a+j*l+i]<<8*j;return v},zag=v=>v>>>1^-(v&1);
const points=(o,n,d,q)=>{const p=new Float32Array(n*d);for(let j=0;j<d;j++){const u=un(o+j*n*2,n,2);let a=0;for(let i=0;i<n;i++){a=(a+zag(u[i]))<<16>>16;p[i*d+j]=a/q*K}}return p},index=(o,n)=>{const d=un(o,n,4),I=new Uint32Array(n);let a=0;for(let i=0;i<n;i++){a+=zag(d[i]);I[i]=a}return I};
const geometry=h=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(points(h.p[0],h.nv,3,h.q),3));g.setIndex(new T.BufferAttribute(index(h.i[0],h.ni),1));return g},strokesOf=(o,n,q)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(points(o,n,3,q),3));return g};
const R=new T.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance'});R.localClippingEnabled=true;R.shadowMap.enabled=true;R.shadowMap.autoUpdate=false;R.shadowMap.type=T.PCFSoftShadowMap;R.outputEncoding=T.sRGBEncoding;
const sc=new T.Scene();const cam=new T.OrthographicCamera(-1,1,1,-1,1,900);
const sky=new T.HemisphereLight('#ffffff','#dfe6de',.86);sc.add(sky);const sun=new T.DirectionalLight('#fff6ea',.52);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-215,right:215,top:215,bottom:-215,near:1,far:700});sun.shadow.normalBias=.06;sun.shadow.bias=-.0004;sc.add(sun,sun.target);sky.layers.enable(1);sun.layers.enable(1);
const P3=new T.Plane(new V(0,0,-1),1e4),U={night:{value:0},thin:{value:C3(INK)},paper:{value:C3(PAPER)},fade:{value:0},front:{value:new V(0,0,1e5)},eye:{value:new V(0,0,1)},hole:{value:new T.Vector2(0,13)},cut:{value:new T.Vector4(0,0,0,1e6)},ink:{value:C3(INK)}};
const WARM='vec3(1.,.74,.46)';
// Where the lamps' light falls after dark, as one map of the schoolyard seen from above. The lamps are mine: the site's model has none.
const LN=600,LS=900,lmD=new Uint8Array(LN*LN*4),lmT=new T.DataTexture(lmD,LN,LN);lmT.minFilter=lmT.magFilter=T.LinearFilter;const glows=[];
function lightmap(panes){const f=new Float32Array(LN*LN),u=LN/LS,spot=(x,z,r,v)=>{r*=u;const a=(x+LS/2)*u,b=(z+LS/2)*u;for(let j=Math.max(0,b-r|0);j<Math.min(LN,b+r);j++)for(let i=Math.max(0,a-r|0);i<Math.min(LN,a+r);i++){const d=1-((i-a)**2+(j-b)**2)/(r*r);if(d>0)f[j*LN+i]+=v*d*d}};
 // low lights along the edge of the deck and the foot of the frames
 for(const[x,z]of[[-23,-10],[-23,0],[-23,11],[-12,14],[0,13],[9,18],[22,18],[24,6],[24,-5],[23,-17],[10,-19],[-2,-18],[-13,-10]]){spot(x,z,17,.62);glows.push([x,.9,z,1.5])}
 // lanterns on posts around the lawn, and over the earlier study models
 for(const[x,z]of LAMPS){spot(x,z,62,.62);spot(x,z,26,.4);glows.push([x,31,z,7])}
 for(const[x,z]of panes)spot(x,z,46,.1);
 for(let i=0;i<f.length;i++)lmD[i*4]=255*(1-Math.exp(-f[i]*1.2));lmT.needsUpdate=true}
const LAMPS=[[-55,-38],[48,-52],[62,28],[-42,62],[30,78],[-88,10],[95,120],[52,165],[-34,-112],[88,-90]];
// Every surface: flat color, softer with distance, and dark where the section cuts into it.
function skin(o,{ctx=0,leafy=0,lift=0,solid=0,glow=0,win=0,lamp=0,grain=0,turf=0,school=0}={}){const m=new T.MeshLambertMaterial({side:T.DoubleSide,clippingPlanes:[P3],...o});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uPaper:U.paper,uFade:U.fade,uCut:U.cut,uInk:U.ink,uNight:U.night,uFront:U.front,uEyeV:U.eye,uHole:U.hole,uLM:{value:lmT}});
 s.vertexShader='varying vec3 vW,vL;\n'+s.vertexShader.replace('#include <project_vertex>','vec4 w_=vec4(transformed,1.);vL=transformed;\n#ifdef USE_INSTANCING\nw_=instanceMatrix*w_;\n#endif\nvW=(modelMatrix*w_).xyz;\n#include <project_vertex>');
 s.fragmentShader='varying vec3 vW,vL;uniform sampler2D uLM;uniform vec3 uPaper,uInk;uniform float uFade,uNight;uniform vec4 uCut;uniform vec3 uFront,uEyeV;uniform vec2 uHole;float h1(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 ${leafy?'if(vW.y>1.5&&uHole.x>1.){vec3 o_=vW-vec3(0.,uHole.y,0.);float t_=dot(o_,uEyeV);if(t_>26.&&length(o_-uEyeV*t_)<uHole.x*(.9+.25*ns(vW.xz*2.+vW.y)))discard;}':''}${school?'if(vW.y>1.5&&dot(vW.xz,uFront.xy)>uFront.z)discard;':''}
 ${grain?'if(diffuseColor.r>diffuseColor.b*1.5){float g_=ns(vec2(vL.x*.28+vL.z*3.,vL.y*9.+vL.z*5.+ns(vec2(vL.x*.2,vL.y*2.))*2.));diffuseColor.rgb*=.9+.17*g_;}':''}${turf?'diffuseColor.rgb*=.93+.1*ns(vW.xz*.09)+.05*ns(vW.xz*.9);':''}`).replace('#include <dithering_fragment>',`${lift?`gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.56,.86,.34)*mix(vec3(1.),vec3(.13,.2,.34),uNight),${lift.toFixed(2)});`:''}
 float lm_=texture2D(uLM,vW.xz/${LS}.+.5).r;
 gl_FragColor.rgb+=diffuseColor.rgb*${turf?'vec3(.8,.86,.5)':WARM}*uNight*(lm_*${turf?'.58':ctx?'1.05*(1.-smoothstep(8.,60.,vW.y))':'.5'}+${glow.toFixed(2)}*(.55+.75*exp(-max(vW.y,0.)/9.)));
 ${win?'gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.,.75,.42)*(.62+.5*h1(floor(vW.xz/23.)+floor(vW.y/40.))),uNight*.94);':''}${lamp?'gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.3,1.06,.72),uNight);':''}
 ${ctx?`float far_=smoothstep(${R0}.,${R1}.,length(vW.xz));if(far_>.97&&vW.y>2.)discard;gl_FragColor.rgb=mix(gl_FragColor.rgb,uPaper,max(far_,uFade));`:''}
 ${solid?'if(uCut.w<1e5&&!gl_FrontFacing&&abs(dot(vW,uCut.xyz)-uCut.w)<1.6)gl_FragColor.rgb=uInk;':''}
 gl_FragColor.a=${leafy?'.5':ctx?'mix(1.,.5,max(far_,uFade))':'1.'};`)};m.customProgramCacheKey=()=>[ctx,leafy,lift,solid,glow,win,lamp,grain,turf,school].join();return m}
const lineHook=m=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uPaper:U.paper,uFade:U.fade,uFront:U.front});s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <project_vertex>','vW=(modelMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>');s.fragmentShader='varying vec3 vW;uniform vec3 uPaper,uFront;uniform float uFade;\n'+s.fragmentShader.replace('#include <fog_fragment>',`if(vW.y>1.5&&dot(vW.xz,uFront.xy)>uFront.z)discard;gl_FragColor.rgb=mix(gl_FragColor.rgb,uPaper,max(smoothstep(${R0-30}.,${R1-40}.,length(vW.xz)),uFade));`)};m.customProgramCacheKey=()=>'line';return m};
const strokes=[],pen=(c,o,ctx)=>{const e=new T.LineBasicMaterial({color:c,transparent:true,opacity:o,clippingPlanes:[P3]});strokes.push([e,e.color.clone()]);return ctx?Object.assign(lineHook(e),{blending:T.CustomBlending,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}):e};
const maskM=()=>new T.ShaderMaterial({uniforms:{k:{value:new T.Vector4(1,0,1,0)}},clipping:true,clippingPlanes:[P3],side:T.DoubleSide,blending:T.CustomBlending,blendEquation:T.MaxEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,vertexShader:'#include <clipping_planes_pars_vertex>\nvoid main(){vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;\n#include <clipping_planes_vertex>\n}',fragmentShader:'uniform vec4 k;\n#include <clipping_planes_pars_fragment>\nvoid main(){\n#include <clipping_planes_fragment>\ngl_FragColor=k;}'});
const D=window.par.head;buf=await unzip(bytes(window.par.packed));raw=new Uint8Array(buf);
// ---- the schoolyard
const around=new T.Group(),grove=new T.Group(),meadow=new T.Group();sc.add(around);around.add(grove,meadow);const panes=[];
for(const h of D.ctx){await pause();const g=geometry(h),turf=/Lawn/.test(h.k),flat=/Lawn|Paving|Asphalt/.test(h.k),p=g.attributes.position.array;g.computeVertexNormals();
 if(h.k==='Glass'&&h.g==='00')for(let i=0,s=new Set();i<p.length;i+=3){const k=Math.round(p[i]/30)+','+Math.round(p[i+2]/30);if(!s.has(k)){s.add(k);panes.push([p[i],p[i+2]])}}
 const m=new T.Mesh(g,skin({color:land[h.k],flatShading:true,polygonOffset:true,polygonOffsetFactor:h.k==='Lawn2'?3:1,polygonOffsetUnits:h.k==='Lawn2'?4:1},{ctx:1,win:+(h.k==='Glass'),turf:+turf,school:+(h.g==='00'&&!flat)}));if(turf){const n=g.attributes.normal.array;for(let i=0;i<n.length;i+=3){n[i]=n[i+2]=0;n[i+1]=1}m.material.flatShading=false}m.frustumCulled=false;m.castShadow=!flat;m.receiveShadow=true;(h.g==='00'&&!/Teal/.test(h.k)?around:meadow).add(m)}
for(const h of D.lines){const l=new T.LineSegments(strokesOf(h.p[0],h.n,h.q),pen(/Lawn|Paving|Asphalt/.test(h.k)?'#b0aa9c':h.g==='00'?'#85809f':'#5e5a86',h.g==='00'?.7:.75,true));l.frustumCulled=false;(h.g==='00'&&!/Teal/.test(h.k)?around:meadow).add(l)}
// lantern posts
{const a=new T.CylinderGeometry(.28,.4,30,8).translate(0,15,0),b=new T.CylinderGeometry(1.15,1.15,3,12).translate(0,31,0),m4=new T.Matrix4();for(const[g,m]of[[a,skin({color:'#6d70a0',flatShading:true},{ctx:1})],[b,skin({color:'#fff3d6',flatShading:true},{ctx:1,lamp:1})]]){g.computeVertexNormals();const i=new T.InstancedMesh(g,m,LAMPS.length);LAMPS.forEach(([x,z],j)=>i.setMatrixAt(j,m4.makeTranslation(x,0,z)));i.castShadow=true;i.frustumCulled=false;meadow.add(i)}}
lightmap(panes);
// ---- the exhibit
const SETS='ABCDEFX',home=new T.Group();sc.add(home);const sets={};for(const s of SETS){const g=new T.Group();home.add(g);sets[s]={g,studs:[],mask:maskM(),feet:0,n:0,mid:new V(),box:new T.Box3()}}
const studs=[],cutParts=[],rnd=i=>Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1,woodM=skin({vertexColors:true,flatShading:true,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1},{solid:1,glow:.62,grain:1}),woodL=pen('#5b4a6e',.85),hue=c=>C3(c).toArray();
D.studs.forEach((h,i)=>{const g=geometry(h),c=new Float32Array(h.nv*3),cols=[hue(WOOD[Math.floor(rnd(i)*5)]),hue(COAT),hue(METAL)];let v=0;h.cnt.forEach((n,k)=>{for(let j=0;j<n;j++,v++)c.set(cols[k],v*3)});g.setAttribute('color',new T.BufferAttribute(c,3));g.computeVertexNormals();
 const m=new T.Mesh(g,woodM);m.castShadow=m.receiveShadow=true;m.layers.enable(1);m.frustumCulled=false;m.add(Object.assign(new T.LineSegments(strokesOf(h.lp[0],h.ln,h.q),woodL),{frustumCulled:false}));
 const r=h.R,B=new T.Matrix4().makeBasis(new V(r[0],r[1],r[2]),new V(r[3],r[4],r[5]),new V(r[6],r[7],r[8])),Q=new T.Quaternion().setFromRotationMatrix(B),o=new V(...h.o).multiplyScalar(K),S=sets[h.s];m.position.copy(o);m.quaternion.copy(Q);S.g.add(m);
 const s={m,S,s:h.s,u:h.u,d:h.d,o,Q,z:h.z.map(x=>x*K),i};studs.push(s);S.studs.push(s);if(!h.d){S.n++;S.feet+=h.z[0]/.3048}m.updateMatrixWorld();
 const p=new Float32Array(g.attributes.position.array),a=new V();for(let j=0;j<p.length;j+=3){a.fromArray(p,j).applyMatrix4(m.matrix);a.toArray(p,j);if(j<h.cnt[0]*3)S.box.expandByPoint(a)}cutParts.push({p,u:g.index.array,n:h.cnt[0]})});
for(const s of SETS)sets[s].box.getCenter(sets[s].mid);
// Laid flat: each group's studs in rows twelve feet long, longest first, the way lumber is counted before a build.
const MAT={w:39,rows:[]};{const W12=36.6,order=['F','C','X','D','A','B','E'],two=innerWidth/innerHeight>1,cols=two?['F','C','X','D']:order,put=[];let z=0,tall=0;for(const s of order){const col=+!cols.includes(s);if(col&&!MAT.two){MAT.two=true;tall=z;z=0}const L=sets[s].studs.slice().sort((a,b)=>b.z[0]-a.z[0]),z0=z,rows=[];for(const t of L){const w=t.z[0]+.45;let r=rows.find(r=>r.x+w<=W12+.5);if(!r){r={x:0,z};rows.push(r);z+=Math.max(t.d?1:1.32,1.32)}put.push([t,r.x+t.z[0]/2+col*48,r.z]);r.x+=w}MAT.rows.push({s,x:col*48,z0,z1:z-1.32});z+=1.5}
 const H=Math.max(z,tall)-1.5,c=H/2-.66,X0=two?24:0;MAT.w=two?87:39;MAT.x0=-X0-W12/2;for(const[t,x,zz]of put){t.fo=new V(x-W12/2+.2-X0,t.z[2]/2+.12,zz-c);t.fq=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(new V(1,0,0),new V(0,0,-1),new V(0,1,0)))}MAT.rows.forEach(r=>{r.z0-=c;r.z1-=c});MAT.h=H+2.4;window.MATH=MAT.h}
const mat=new T.Mesh(new T.PlaneGeometry(MAT.w,MAT.h).rotateX(-Math.PI/2).translate(0,.16,0),skin({color:'#e3e1f6',transparent:true},{glow:.35}));mat.receiveShadow=true;mat.layers.enable(1);mat.frustumCulled=false;mat.visible=false;sc.add(mat);const matMask=maskM();
// ---- string: 400 strands, in the order they were strung, drawn as ribbons that always face the eye
const NS=D.strings.length,TAIL=14,web=new T.Group();sc.add(web);const strand=D.strings.map(s=>{const p=[];for(let i=0;i<s.p.length;i+=3)p.push(new V(s.p[i],s.p[i+1],s.p[i+2]).multiplyScalar(K));return p});
const WV={uW:{value:NS+TAIL},uPx:{value:.05},uEye:{value:new V()},uLift:{value:new V()},uCol:{value:C3(STRING)},uCol2:{value:C3('#2f9fb0')},uNight:U.night,uCut:U.cut,uOnly:{value:-1}};
{const A=[],B=[],O=[];strand.forEach((p,k)=>{const n=p.length-1;for(let j=0;j<n;j++){A.push(...p[j].toArray());B.push(...p[j+1].toArray());O.push(k,j/n,(j+1)/n,k&1)}});
 const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,-1,0,1,-1,0,1,1,0,0,1,0],3));g.setIndex([0,1,2,0,2,3]);g.setAttribute('aA',new T.InstancedBufferAttribute(new Float32Array(A),3));g.setAttribute('aB',new T.InstancedBufferAttribute(new Float32Array(B),3));g.setAttribute('aO',new T.InstancedBufferAttribute(new Float32Array(O),4));g.instanceCount=O.length/4;
 const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:WV,side:T.DoubleSide,vertexShader:`attribute vec3 aA,aB;attribute vec4 aO;uniform float uW,uPx;uniform vec3 uEye,uLift;varying vec3 vW;varying float vP;
 void main(){float w=clamp((uW-aO.x)/${TAIL}.,0.,1.);w=w*w*(3.-2.*w);float a=aO.y,b=aO.z;vec3 p0=aA,p1=aB;if(aO.w>.5){p0=aB;p1=aA;float t=1.-a;a=1.-b;b=t;}float e=clamp((w-a)/(b-a),0.,1.);vP=mod(floor(aO.x/50.),2.);
 vec3 p=mix(p0,mix(p0,p1,e),position.x);vec3 s=normalize(cross(p1-p0,uEye));vW=p+uLift+s*position.y*max(.02,uPx*.3)*step(.001,e);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
 fragmentShader:'uniform vec3 uCol,uCol2;uniform float uNight;uniform vec4 uCut;varying vec3 vW;varying float vP;void main(){if(dot(vW,uCut.xyz)>uCut.w)discard;vec3 c=mix(uCol,uCol2,vP);gl_FragColor=vec4(mix(c,mix(vec3(.62,.56,1.),vec3(.3,.8,.82),vP),uNight),.5);}'}));m.frustumCulled=false;web.add(m)}
// The sheets the string makes, seen only by the outline.
const sheetAt=new Int32Array(NS+1),sheet=(()=>{const P=[];for(let k=0;k<NS;k++){if(k%50>1){const a=strand[k-2],b=strand[k],at=(p,t)=>{const n=p.length-1,i=Math.min(n-1,Math.floor(t*n));return p[i].clone().lerp(p[i+1],t*n-i)};if(a[0].distanceTo(b[0])<3&&a[a.length-1].distanceTo(b[b.length-1])<3)for(const[t,u]of[[0,.5],[.5,1]]){const c=[at(a,t),at(a,u),at(b,u),at(b,t)];for(const i of[0,1,2,0,2,3])P.push(...c[i].toArray())}}sheetAt[k+1]=P.length/3}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));const m=new T.Mesh(g,maskM());m.layers.set(1);m.frustumCulled=false;web.add(m);return m})();
// Beads sit on their strands and arrive with them.
const beadM=new T.InstancedMesh(new T.IcosahedronGeometry(1,2),skin({clippingPlanes:[P3]},{glow:.8}),D.beads.length);beadM.castShadow=true;beadM.frustumCulled=false;web.add(beadM);D.beads.forEach((b,i)=>beadM.setColorAt(i,C3(BEAD[b[4]])));
const mt4=new T.Matrix4(),v3=new V();let beadsAt=-1;function beadwork(w){if(Math.abs(w-beadsAt)<.01)return;beadsAt=w;D.beads.forEach((b,i)=>{const s=Math.max(.0001,ss((w-b[5]-TAIL*.7)/10,0,1))*b[3]*K*1.25;beadM.setMatrixAt(i,mt4.makeScale(s,s,s).setPosition(b[0]*K,b[1]*K,b[2]*K))});beadM.instanceMatrix.needsUpdate=true}
// ---- signs, each clipped to its unit
const HOST={L:'A',F:'A',M:'A',R:'C',P:'C',T:'D'},OUT={L:[-8,2,9],F:[2,0,12],M:[1,0,-11],R:[10,3,-2],P:[-9,0,-3],T:[5,10,-2]},signs=D.signs.map(h=>{const g=new T.Group(),b=new T.Box3();home.add(g);for(const p of h.parts){const e=geometry(p);e.computeVertexNormals();e.computeBoundingBox();b.union(e.boundingBox);const glass=p.k==='Frost',m=new T.Mesh(e,skin({color:SIGN[p.k]||'#ffffff',flatShading:true,transparent:glass,opacity:glass?.55:1,polygonOffset:true,polygonOffsetFactor:p.k==='Ink'?-2:1,polygonOffsetUnits:p.k==='Ink'?-2:1},{glow:.9}));m.frustumCulled=false;m.castShadow=!glass;m.receiveShadow=true;if(/Paper|Frost|Mint/.test(p.k))m.layers.enable(1);g.add(m);if(p.ln&&p.k!=='Ivory')g.add(Object.assign(new T.LineSegments(strokesOf(p.lp[0],p.ln,p.q),pen('#4b4880',.7)),{frustumCulled:false}))}return{g,t:h.t,mid:b.getCenter(new V()),mask:sets[HOST[h.t]].mask}});
// ---- the cut, drawn as solid strokes on the cutting plane, and the earth below
const cutG=new T.BufferGeometry(),cutM=new T.Mesh(cutG,new T.MeshBasicMaterial({side:T.DoubleSide}));cutM.material.color=U.ink.value;cutM.frustumCulled=false;cutM.visible=false;sc.add(cutM);
const fillG=new T.BufferGeometry(),fillM=new T.Mesh(fillG,new T.ShaderMaterial({uniforms:{p:U.paper},side:T.DoubleSide,vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 p;void main(){gl_FragColor=vec4(p,.5);}'}));fillM.frustumCulled=false;fillM.visible=false;sc.add(fillM);
function slice(ax,v){const A=ax==='x'?0:2,B=ax==='x'?2:0,P=[];const quad=(u0,y0,u1,y1,r,off=.05)=>{const l=Math.hypot(u1-u0,y1-y0);if(l<.004)return;const du=(u1-u0)/l*r,dy=(y1-y0)/l*r,c=[[u0-du-dy,y0-dy+du],[u1+du-dy,y1+dy+du],[u1+du+dy,y1+dy-du],[u0-du+dy,y0-dy-du]];for(const i of[0,1,2,0,2,3]){const t=[0,0,0];t[A]=v+off;t[B]=c[i][0];t[1]=c[i][1];P.push(...t)}};
 for(const{p,u,n}of cutParts)for(let i=0;i<u.length;i+=3){if(u[i]>=n)continue;const a=u[i]*3,b=u[i+1]*3,c=u[i+2]*3,x=p[a+A]-v,y=p[b+A]-v,z=p[c+A]-v;if(x>0&&y>0&&z>0||x<0&&y<0&&z<0)continue;const h=[];for(const[e,f,g,j]of[[a,b,x,y],[b,c,y,z],[c,a,z,x]])if(g<0!==j<0){const t=g/(g-j);h.push([p[e+B]+(p[f+B]-p[e+B])*t,p[e+1]+(p[f+1]-p[e+1])*t])}if(h.length===2)quad(...h[0],...h[1],.07)}
 quad(-420,-.34,420,-.34,.34,.02);cutG.setAttribute('position',new T.Float32BufferAttribute(P,3));cutG.attributes.position.needsUpdate=true;
 const F=[];for(const[u,y]of[[-900,-.5],[900,-.5],[900,-400],[-900,-.5],[900,-400],[-900,-400]]){const t=[0,0,0];t[A]=v+.01;t[B]=u;t[1]=y;F.push(...t)}fillG.setAttribute('position',new T.Float32BufferAttribute(F,3));fillG.attributes.position.needsUpdate=true}

// Two passes for the lines: thin ink where depth jumps, one heavy line around the building.
const tgt=(n,samples)=>{const t=new T.WebGLRenderTarget(4,4,{samples,type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter});t.depthTexture=new T.DepthTexture(4,4);t.depthTexture.type=T.UnsignedIntType;return t},rt=tgt(0,4),mt=(t=>{t.texture.type=T.UnsignedByteType;return t})(tgt(1,0)),fs=new T.Scene(),fc=new T.OrthographicCamera(-1,1,1,-1,0,1);
const full='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const ink=new T.ShaderMaterial({uniforms:{c:{value:rt.texture},d:{value:rt.depthTexture},m:{value:mt.texture},md:{value:mt.depthTexture},h:{value:null},p:{value:new T.Vector2()},w:{value:1},r:{value:3},apart:{value:0},soft:{value:1},far:{value:1},vis:{value:1},ink:U.ink,thin:U.thin},vertexShader:full,
 fragmentShader:`varying vec2 v;uniform sampler2D c,d,m,md,h;uniform vec2 p;uniform float w,r,apart,soft,far,vis;uniform vec3 ink,thin;
float z(vec2 o){return texture2D(d,v+o*p*w).r*899.;}
vec4 body(vec2 x){return max(step(.5,texture2D(m,x)),step(.6,texture2D(h,(x-.5)/far+.5)));}
void main(){vec4 a=texture2D(c,v);float q=z(vec2(0)),l=z(vec2(-1,0)),s=z(vec2(1,0)),u=z(vec2(0,1)),b=z(vec2(0,-1));
float k=smoothstep(.9,2.2,max(l+s-2.*q,u+b-2.*q))*(q<890.?1.:0.)*smoothstep(.55,.95,a.a);vec3 o=mix(a.rgb,thin,k*.6);
// the outline: every spot outside the model that lies within r pixels of it
vec4 hit=vec4(0.),f=body(v),raw=step(.5,texture2D(m,v));float near=899.;
for(int i=0;i<24;i++){float t=float(i)*.2618;vec2 e=vec2(cos(t),sin(t))*p*r;for(int j=1;j<=3;j++){vec2 x=v+e*float(j)/3.;hit+=body(x);if(texture2D(m,x).b>.5)near=min(near,texture2D(md,x).r*899.);}}
vec4 g=smoothstep(0.,6.,hit)*(1.-f)*(1.-smoothstep(.2,.4,texture2D(h,(v-.5)/far+.5)));
if(apart<.5)g=vec4(max(g.r*(1.-f.g),g.b*soft),0.,0.,0.);
else{g.r*=1.-max(raw.g,max(raw.b,raw.a));g.g*=1.-max(raw.b,raw.a);g.b*=1.-raw.a;}
if(apart<.5&&near<890.&&q<near-2.5&&(soft<.5||abs(a.a-.5)>.04))g*=0.;
float e=max(max(g.r,g.g),max(g.b,g.a))*vis;gl_FragColor=vec4(mix(o,ink,e),e>.02?near/900.:1.);
}`,depthTest:false});
// Openings you can see through stay part of the model, so the line never goes inside: shrink the shape, flood it from the edges, fill what the flood can't reach.
const STEP=4,lt=new T.WebGLRenderTarget(4,4,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:false}),ls=new T.Scene(),lm=new T.ShaderMaterial({uniforms:{m:{value:mt.texture},p:ink.uniforms.p,s:{value:1}},vertexShader:full,fragmentShader:'varying vec2 v;uniform sampler2D m;uniform vec2 p;uniform float s;void main(){vec4 a=vec4(0.);for(int i=0;i<4;i++)for(int j=0;j<4;j++)a=max(a,texture2D(m,v+(vec2(float(i),float(j))-1.5)*.25*s*p));gl_FragColor=step(.5,a);}',depthTest:false,blending:T.NoBlending});
ls.add(new T.Mesh(new T.PlaneGeometry(2,2),lm));let px,fill,stack,holes;
function plug(n){const W=lt.width,Hh=lt.height,S_=W*Hh;R.setRenderTarget(lt);R.render(ls,fc);R.readRenderTargetPixels(lt,0,0,W,Hh,px);fill.fill(0);
 for(let c=0;c<n;c++){let t=0;const go=i=>{const a=i*4+c;if(!px[a]){px[a]=1;stack[t++]=i}};for(let x=0;x<W;x++){go(x);go(S_-W+x)}for(let y=0;y<Hh;y++){go(y*W);go(y*W+W-1)}
  while(t){const i=stack[--t],x=i%W;if(x)go(i-1);if(x<W-1)go(i+1);if(i>=W)go(i-W);if(i<S_-W)go(i+W)}
  // 255 an opening to close, 0 open air and its rim, 110 the body itself: the line may only be drawn on the rim
  for(let i=0;i<S_;i++){const x=i%W,v=px[i*4+c],r=x<W-1,u=i>=W,d=i<S_-W;let out=v===1,hole=!v;if(v===255){for(const j of[x?i-1:i,r?i+1:i,u?i-W:i,d?i+W:i,x&&u?i-W-1:i,r&&u?i-W+1:i,x&&d?i+W-1:i,r&&d?i+W+1:i]){const n=px[j*4+c];if(n===1)out=true;else if(!n)hole=true}}fill[i*4+c]=hole?255:out?0:110}}
 holes.needsUpdate=true}
fs.add(new T.Mesh(new T.PlaneGeometry(2,2),ink));
const HOME=.62,MAIN={a:HOME,e:.44,z:31,ex:0,ty:13,cx:0,cy:0,t:10.2,fl:0,wv:1},S={...MAIN},G={...MAIN};let mode='whole',dirty=true,lit=true,only=-1,axis='x',pos=.5,yard=0;
const ss=T.MathUtils.smoothstep,mixf=T.MathUtils.lerp,still=matchMedia('(prefers-reduced-motion:reduce)').matches||q.has('still');
const DAY={paper:C3(PAPER),dusk:C3('#f5dccf'),night:C3('#12142e'),sun:C3('#fff3df'),low:C3('#ffad62'),moon:C3('#9cb0ff'),sky:C3('#ffffff'),skyD:C3('#f5e2e0'),skyN:C3('#8a9cf1'),gr:C3('#e6e0d4'),grN:C3('#5f648c'),ink:C3(INK),inkN:C3('#ffe7c8'),thin:C3('#0a0a20')},sunD=new V(),CLR=new T.Color();
function daylight(h){const s=Math.max(0,Math.min(1,(h-8)/11)),n=ss(h,17.55,20.38),w=ss(h,15.1,18.45),d=ss(h,16.1,18.5)*(1-ss(h,18.5,20.2)),f=(s-.5)*3.2+.35;
 sunD.set(Math.sin(f)*100,34+Math.sin(s*Math.PI)*78-16*w,Math.cos(f)*100).lerp(new V(-106,279,-173),ss(h,18.93,20.32)).normalize();
 sun.position.copy(sunD).multiplyScalar(340);sun.color.copy(DAY.sun).lerp(DAY.low,w*.77).lerp(DAY.moon,n);sun.intensity=mixf(.6+.5*w,.16,n);
 sky.color.copy(DAY.sky).lerp(DAY.skyD,d*.8).lerp(DAY.skyN,n);sky.groundColor.copy(DAY.gr).lerp(DAY.grN,n);sky.intensity=mixf(.9-.06*d,.3,n);
 U.night.value=n;U.paper.value.copy(DAY.paper).lerp(DAY.dusk,d*.9).lerp(DAY.night,n);CLR.copy(U.paper.value).multiplyScalar(2);U.ink.value.copy(DAY.ink).lerp(DAY.inkN,ss(n,.35,.9));U.thin.value.copy(DAY.ink).lerp(DAY.thin,n);
 for(const[m,c]of strokes)m.color.copy(c).lerp(DAY.thin,n*.72);
 const b=document.body;b.classList.toggle('night',n>.5);b.style.setProperty('--paper',U.paper.value.getStyle());const m=Math.round(h*60);$('clock').textContent=`${(m/60|0)%12||12}:${String(m%60).padStart(2,'0')} ${m<720?'AM':'PM'}`;$('sun').value=h;$('dark').setAttribute('aria-pressed',n>.5)}
// Apart: how far each group moves, and where its name stands. What each group is for is read from the team's drawings and the page's captions.
const FAR={F:[0,0,0],E:[3,4,15],B:[-13,6,7],X:[-1,14,-3],D:[21,8,9],C:[15,12,-20],A:[-16,24,-3]},WEB=[2,48,0];
const info={A:['A, shade','tilted frames'],B:['B, sit','the bench'],C:['C, display','turning pieces'],D:['D, demonstrate','the table'],E:['E, low frame','end of the string'],F:['F, deck','laid first'],X:['X, ties','tie the groups']};
const tags=[...SETS].map(s=>({s,n:info[s][0],t:`${sets[s].n} studs, ${info[s][1]}`})).concat([{s:'W',n:'String and beads',t:`${NS} strands, ${D.beads.length} beads`}]);
for(const t of tags){const e=document.createElement('button');e.innerHTML='<b></b><span></span>';e.firstChild.textContent=t.n;e.lastChild.textContent=t.t;e.onclick=()=>t.s==='W'?set('string'):pick(t.s);$('tags').append(e);t.e=e}
const label=(w,x,y,z,n,near=0)=>{const e=document.createElement('i');e.textContent=n;e.hidden=true;if(near)e.className='near';$('tags').append(e);return{w,e,x:x*K,y:y*K,z:z*K,near}};
const mid=s=>sets[s].mid.clone().multiplyScalar(1/K).toArray();
const spots=[['plan0',-1.55,2,-.1,'Shade frames'],['plan0',-.72,.5,1.28,'Bench'],['plan0',.28,.1,-.5,'Deck'],['plan0',1.5,1.2,-.05,'Table'],['plan0',1.45,1.2,-1.42,'Turning pieces'],['plan0',1.62,.5,1.15,'Low frame'],['plan0',-1,2,.98,'Orbs sign',1],['plan0',-.43,1.2,-.78,'Build sign',1],
['plan1',0,2.6,0,'Paramorphic'],['plan1',-4.9,1.6,8.1,'Slide'],['plan1',11.4,.9,11.3,'Sit'],['plan1',10.2,1.6,13.9,'Demonstrate'],['plan1',6.3,1.6,17.7,'Display'],['plan1',8,2.3,15.2,'Shade'],['plan1',12.6,1.8,13.3,'Learning wall',1]].map(a=>label(...a));
for(const r of MAT.rows){const s=sets[r.s];spots.push({...label('kit',(MAT.x0+r.x-1.4)/K,.1,(r.z0+r.z1)/2/K,''),row:r.s});const e=spots[spots.length-1].e;e.innerHTML='<b></b> <span></span>';e.className='row';e.firstChild.textContent=r.s;e.lastChild.textContent=`${s.n} studs, ${Math.round(s.feet)} ft`}
const touch=matchMedia('(pointer:coarse)').matches?'pinch to zoom':'scroll to zoom',small=()=>innerWidth<720;
const press=()=>{for(const[a,v]of[['m',mode],['x',axis],['y',String(yard)]])document.querySelectorAll(`button[data-${a}]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset[a]===v));$('gapL').hidden=mode!=='apart'||only!==-1;$('cutL').hidden=mode!=='section';$('yardL').hidden=mode!=='plan';$('strL').hidden=mode!=='string';$('back').hidden=only===-1;document.body.dataset.m=mode;
 $('hint').textContent=mode==='plan'?`Drag to move, ${touch}`:mode==='kit'?'Every stud in the frame, laid flat and counted':mode==='section'?'The highest stud reaches 9 feet':`Drag to turn, ${touch}`};
const frame=()=>{const ph=small();G.cx=G.cy=0;if(mode==='section'){G.z=ph?37:24;G.ty=ph?15:13}else if(mode==='plan'){G.cx=0;G.cy=yard?-20:ph?-1:-1.5;G.z=yard?ph?215:185:ph?36:23;G.ty=0;if(yard)G.cx=ph?0:10}else if(mode==='kit'){G.cx=ph?0:-5;G.cy=ph?-1:-2;G.z=MAT.two?30:ph?42:40;G.ty=0}else{G.z=(30+26*G.ex)*(ph?1.45+.02*G.ex:1);G.cx=(ph?6:9)*G.ex;G.ty=(ph?14:13)+G.ex*(ph?20:15)}dirty=lit=true};
function knife(){const on=mode==='section',v=axis==='x'?-16+pos*32:-21+pos*42;cutM.visible=fillM.visible=on;if(!on){P3.normal.set(0,0,-1);P3.constant=1e4;U.cut.value.set(0,0,0,1e6)}else if(axis==='x'){P3.normal.set(0,0,-1);P3.constant=v;U.cut.value.set(0,0,1,v);slice('z',v)}else{P3.normal.set(-1,0,0);P3.constant=v;U.cut.value.set(1,0,0,v);slice('x',v)}dirty=lit=true}
let weaving=false;
function set(m){const was=mode;mode=m;only=-1;G.ex=m==='apart'?1:0;$('gap').value=G.ex;G.fl=m==='kit'?1:0;weaving=false;
 if(m==='string'){weaving=was!=='string'&&!still;if(weaving){S.wv=G.wv=0;G.wv=0}else G.wv=1}else G.wv=m==='kit'?0:1;
 if(m==='section'){G.a=axis==='x'?0:Math.PI/2;G.e=.1}else if(m==='plan'||m==='kit'){G.a=0;G.e=m==='kit'?1.12:1.5697}else{G.e=m==='apart'?.46:.44;if(/plan|section|kit/.test(was))G.a=HOME}
 // turn the short way round
 S.a=G.a+Math.atan2(Math.sin(S.a-G.a),Math.cos(S.a-G.a));press();frame();knife()}
function pick(s){only=s;mode='apart';G.cx=G.cy=0;G.e=.5;G.ex=1;const c=sets[s].mid,f=FAR[s],b=sets[s].box;G.z=Math.max(11,b.getSize(v3).length()*.74)*(small()?1.5:1);G.ty=c.y+f[1]-G.z*.12;focus.set(c.x+f[0],0,c.z+f[2]);press();dirty=lit=true}
const focus=new V(),look=new V();
document.querySelectorAll('button[data-m]').forEach(b=>b.onclick=()=>set(b.dataset.m));document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{axis=b.dataset.x;$('at').value=pos=axis==='x'?.56:.42;set('section')});document.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{yard=+b.dataset.y;press();frame()});
$('back').onclick=()=>set('apart');$('gap').oninput=e=>{G.ex=S.ex=+e.target.value;frame()};$('at').oninput=e=>{pos=+e.target.value;knife()};
$('str').oninput=e=>{weaving=false;G.wv=S.wv=e.target.value/NS;dirty=lit=true};$('weave').onclick=()=>{S.wv=G.wv=0;weaving=true;dirty=true};
$('sun').oninput=e=>{G.t=S.t=+e.target.value;daylight(S.t);dirty=lit=true};let before=MAIN.t;$('dark').onclick=()=>{if(G.t>18.9)G.t=before;else{before=G.t;G.t=20.85}dirty=true};
let play=!still;const playing=()=>{$('play').textContent=play?'Pause':'Play';$('play').setAttribute('aria-label',play?'Pause the people':'Let the people move')};$('play').onclick=()=>{play=!play;playing()};playing();
const pt=new Map();let pin=0,unit=1;const C=$('c'),flatView=()=>mode==='plan'||mode==='kit';C.onpointerdown=e=>{C.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY])};C.onpointermove=e=>{const p=pt.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===2){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pin)zoom(pin/d);pin=d}else if(flatView()){const l=yard&&mode==='plan'?260:30;G.cx=S.cx=Math.max(-l,Math.min(l,S.cx-dx*unit));G.cy=S.cy=Math.max(-l,Math.min(l,S.cy+dy*unit));dirty=true}else{G.a-=dx*.006;G.e=Math.max(.06,Math.min(1.5,G.e+dy*.005));dirty=true}};C.onpointerup=C.onpointercancel=e=>{pt.delete(e.pointerId);pin=0};
const zoom=k=>{G.z=Math.max(4,Math.min(260,G.z*k));dirty=true};C.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.001))},{passive:false});

// What moves is drawn on its own, over the finished drawing, so the building is only redrawn when the view changes.
const page=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:false}),mv=new T.WebGLRenderTarget(4,4,{samples:4,type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter}),ms=new T.Scene(),os=new T.Scene();
const over=new T.ShaderMaterial({uniforms:{a:{value:page.texture},b:{value:mv.texture}},vertexShader:full,fragmentShader:'varying vec2 v;uniform sampler2D a,b;void main(){vec4 m=texture2D(b,v);gl_FragColor=vec4(texture2D(a,v).rgb*(1.-m.a)+m.rgb,1.);\n#include <encodings_fragment>\n}',depthTest:false});os.add(new T.Mesh(new T.PlaneGeometry(2,2),over));
const W={uZ:{value:rt.depthTexture},uPage:{value:page.texture},uP:ink.uniforms.p,uE:{value:1},uD:{value:sunD},uSun:{value:C3(0)},uS:{value:C3(0)},uG:{value:C3(0)},uM:{value:null},uT:{value:sun.shadow.matrix},uV:{value:new V()},uClip:{value:new T.Vector4(0,0,0,1e6)},uPaper:U.paper,uFade:U.fade,uNight:U.night};
const HEAD='uniform sampler2D uZ,uPage,uM;uniform vec2 uP;uniform float uE,uFade,uNight;uniform vec3 uD,uSun,uS,uG,uV,uPaper;uniform vec4 uClip;\n#include <packing>\n',HID='vec2 at=gl_FragCoord.xy*uP;float zz=texture2D(uZ,at).r,ed=texture2D(uPage,at).a;if(dot(vW,uClip.xyz)>uClip.w||ed<.99&&gl_FragCoord.z*899.>ed*900.+.4)discard;',
 BODY=`varying vec3 vW,vC;varying vec4 vS;void main(){${HID}if(gl_FragCoord.z>zz+.00005)discard;vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(n,uV)<0.)n=-n;vec2 u=vS.xy/vS.w;float s=all(lessThan(abs(u-.5),vec2(.49)))?step(vS.z/vS.w-.0015,unpackRGBAToDepth(texture2D(uM,u))):1.;
 vec3 c=vC*(mix(uG,uS,.5+.5*n.y)+uSun*max(dot(n,uD),0.)*s);float l=length(vW.xz);c+=vC*vec3(1.,.74,.45)*uNight*(.16+.5*exp(-l/45.));c=mix(c,uPaper,smoothstep(300.,425.,l));gl_FragColor=vec4(c,1.);}`;
const mover=(o)=>new T.ShaderMaterial({side:T.DoubleSide,transparent:true,blending:T.NoBlending,...o,uniforms:{...W,...o.uniforms}});
const marks=(n,add,air)=>{const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);const P=new Float32Array(n*4),D=new Float32Array(n*4),p=new T.InstancedBufferAttribute(P,4),d=new T.InstancedBufferAttribute(D,4);g.setAttribute('aP',p);g.setAttribute('aD',d);g.instanceCount=n;
 const m=new T.Mesh(g,mover({depthWrite:false,depthTest:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
 vertexShader:`attribute vec4 aP,aD;varying vec3 vW;varying vec2 vQ;varying vec4 vD;varying float vA;${add?'':'uniform sampler2D uM;uniform mat4 uT;\n#include <packing>\n'}void main(){vD=aD;${add?'vA=1.;vQ=position.xy;vW=aP.xyz+'+(air?'(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*vQ.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*vQ.y)':'vec3(vQ.x,0.,vQ.y)')+'*aP.w;':`vec4 s=uT*vec4(aP.xyz+vec3(0.,.25,0.),1.);vA=aP.w*(aD.z>0.?mix(.25,1.,step(s.z/s.w-.002,unpackRGBAToDepth(texture2D(uM,s.xy/s.w)))):1.);vQ=vec2(mix(-aD.w,aD.z+aD.w,position.x*.5+.5),position.y*aD.w);vW=aP.xyz+vec3(aD.x*vQ.x-aD.y*vQ.y,0.,aD.y*vQ.x+aD.x*vQ.y);`}gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
 fragmentShader:HEAD+`varying vec3 vW;varying vec2 vQ;varying vec4 vD;varying float vA;void main(){${HID}${air?'if(gl_FragCoord.z>zz+.0022)discard;':'if(abs(gl_FragCoord.z-zz)*899.*uE>.9)discard;'}float fd=1.-max(smoothstep(300.,425.,length(vW.xz)),uFade);${add?'float d=max(0.,1.-dot(vQ,vQ));gl_FragColor=vec4('+(air?'vec3(1.,.74,.4)*(d*d*d*.5+smoothstep(.86,.97,d)*.9)':'vD.rgb*d*d')+'*uNight*fd,0.);':'float d=length(vec2(vQ.x-clamp(vQ.x,0.,vD.z),vQ.y));float a=(1.-smoothstep(vD.w*.45,vD.w,d))*vA*fd;gl_FragColor=vec4(vec3(.05,.03,.08)*a,a);'}}`}));m.frustumCulled=false;m.renderOrder=add?2:1;ms.add(m);return{P,D,p,d,m}};

const halo=marks(40,true,true);
function paste(){const on=only===-1;halo.m.visible=U.night.value>.01&&on&&grown!==0;if(halo.m.visible){for(let i=0;i<40;i++){const g=glows[i];if(!g){halo.P[i*4+3]=0;continue}halo.P.set([g[0],g[1],g[2],g[3]<3&&S.fl>.1?0:g[3]],i*4)}halo.p.needsUpdate=true}
 W.uE.value=Math.max(.05,Math.sin(S.e));W.uSun.value.copy(sun.color).multiplyScalar(sun.intensity);W.uS.value.copy(sky.color).multiplyScalar(sky.intensity);W.uG.value.copy(sky.groundColor).multiplyScalar(sky.intensity);W.uM.value=sun.shadow.map.texture;W.uV.value.copy(cam.position).sub(look).normalize();W.uClip.value.copy(U.cut.value);
 R.setClearColor(0,0);R.setRenderTarget(mv);R.render(ms,cam);R.setRenderTarget(null);R.render(os,fc)}
// ---- who is there: the people of the site's own model at their own size and proportions, children and a few adults, in one family of indigos
// walkers: a loop of points; the rest: x, z, height of the floor, heading, and 1 if they are on the exhibit itself
const PATHS=[[[-3.6,-2.6],[0,-3.1],[3.6,-2.9],[4.4,0],[3.6,2.9],[0,3.2],[-3.6,2.7],[-4.2,0]],[[5.2,3.6],[2.8,4.6],[-1,4.5],[-4.4,4.2],[-5.6,1],[-5.2,-3],[-1,-4.4],[4.4,-4.3],[5.8,-.6]],[[7,7],[4.5,6],[3.4,3],[5.6,1.8],[8,4]],[[-6.5,-4.5],[-4,-6.5],[0,-6],[1.5,-4.5],[-2.5,-3.9]],[[10.5,10],[8.6,11.6],[6.6,13],[5.4,11.5],[8,9]]];
const ON=[[0,0],[1,.1],[0,.5],[2,.3],[3,.2],[1,.55],[4,.4],[2,.8],[3,.7],[1,.8]];
const STAND=[[2.75,.05,0,-1.57],[2.62,-1.1,0,-1.5],[-.25,1.62,0,3.3],[-2.6,.5,0,1.5],[3.3,.75,0,-2],[.45,-.35,.13,-1.9,1],[-1.05,-1.25,0,.25],[2.95,-1.65,0,-1.1],[-1.5,2.15,0,2.6]];
const SIT=[[-.62,.3,.5,1.57,1],[-.62,-.3,.5,1.57,1],[-.62,.9,.5,1.57,1],[-3.3,2.3,0,2.2],[-3.75,1.75,0,1.4],[3.9,2.5,0,-2.4],[1.1,.39,.13,.1,1]];
// how solid people are: ghosted, so the exhibit reads through them, as in the realistic model. One layer each, so limbs don't show through bodies.
const GHOST=q.get('ghost')||'.72';
const SKIP=new Set([2,4,7,9,10,13,15,17,22,23,24,25]);let move=null,born=1;const uBorn={value:1};
async function populate(){await pause();const H=window.growth.head,B=window.growth.buf,r8=new Uint8Array(B),hold=raw;raw=r8;
const FK=H.people,IW=1024,tot=FK.reduce((a,f)=>{f.off=a;return a+f.n*f.f},0),ih=Math.ceil(tot/IW),quad4=new Int16Array(IW*ih*4);
// Smooth normals are worked out here for every pose and travel in the fourth number, so bodies look round, not ribbed. Each part is first turned right side out.
for(const f of FK){await pause();const p=points(f.p[0],f.n*f.f,3,f.q),X=f.X=Uint32Array.from(index(f.i[0],f.ni)),n=f.n,up=Int32Array.from({length:n},(_,i)=>i),root=i=>{while(up[i]!==i)i=up[i]=up[up[i]];return i};
 for(let i=0;i<X.length;i+=3){up[root(X[i+1])]=root(X[i]);up[root(X[i+2])]=root(X[i])}
 const c=new Float32Array(n*4),vol=new Float32Array(n);for(let i=0;i<n;i++){const r=root(i)*4;c[r]+=p[i*3];c[r+1]+=p[i*3+1];c[r+2]+=p[i*3+2];c[r+3]++}
 const cross=(k,a,b,d)=>{const A=(k+a)*3,Bb=(k+b)*3,D_=(k+d)*3,ux=p[Bb]-p[A],uy=p[Bb+1]-p[A+1],uz=p[Bb+2]-p[A+2],vx=p[D_]-p[A],vy=p[D_+1]-p[A+1],vz=p[D_+2]-p[A+2];return[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx]};
 for(let i=0;i<X.length;i+=3){const r=root(X[i]),a=X[i]*3,m=c[r*4+3],w=cross(0,X[i],X[i+1],X[i+2]);vol[r]+=w[0]*(p[a]-c[r*4]/m)+w[1]*(p[a+1]-c[r*4+1]/m)+w[2]*(p[a+2]-c[r*4+2]/m)}
 for(let i=0;i<X.length;i+=3)if(vol[root(X[i])]<0){const s=X[i+1];X[i+1]=X[i+2];X[i+2]=s}
 for(let k=0;k<f.f;k++){const N=new Float32Array(n*3),o=k*n;for(let i=0;i<X.length;i+=3){const w=cross(o,X[i],X[i+1],X[i+2]);for(let j=0;j<3;j++){const a=X[i+j]*3;N[a]+=w[0];N[a+1]+=w[1];N[a+2]+=w[2]}}
  for(let i=0;i<n;i++){let x=N[i*3],y=N[i*3+1],z=N[i*3+2];const l=Math.abs(x)+Math.abs(y)+Math.abs(z)||1;x/=l;y/=l;z/=l;if(y<0){const s=x;x=(1-Math.abs(z))*(s<0?-1:1);z=(1-Math.abs(s))*(z<0?-1:1)}
   const u=(f.off+o+i)*4,q3=(o+i)*3;quad4[u]=p[q3]*1000;quad4[u+1]=p[q3+1]*1000;quad4[u+2]=p[q3+2]*1000;quad4[u+3]=Math.round((x*.5+.5)*255)*256+Math.round((z*.5+.5)*255)-32768}}}
const poses=new T.DataTexture(quad4,IW,ih,T.RGBAIntegerFormat,T.ShortType);poses.internalFormat='RGBA16I';poses.unpackAlignment=1;poses.needsUpdate=true;
const act=new Float32Array(FK.length*8),actT=new T.DataTexture(act,FK.length,2,T.RGBAFormat,T.FloatType),WEAR=['#7d84ea','#b4baf8','#9299f0','#cdcffb','#7f9bee','#aaa0f2'].map(C3);
const PE=FK.map((f,i)=>{const w=i%6;if(f.mode===0){const[a,o]=ON[i],L=PATHS[a].map(p=>p.map(x=>x*K));return{c:w,path:L,o,v:(f.s<.9?8.5:10)*(1+rnd(i)*.25)}}const e=f.mode===1?STAND[i-10]:SIT[i-19];return{c:w,x:e[0]*K,z:e[1]*K,y:(e[2]-(f.mode===2?e[2]>.3?f.step:.07:0))*K,h:e[3],on:e[4]}});
// loops become smooth curves, measured so everyone keeps one speed
for(const e of PE)if(e.path){const c=new T.CatmullRomCurve3(e.path.map(([x,z])=>new V(x,0,z)),true);e.q=c.getSpacedPoints(160);e.len=c.getLength()}
{let nv=0,ni=0;for(const f of FK){nv+=f.n;ni+=f.ni}const who=new Float32Array(nv*2),ix=new Uint32Array(ni),cols=new Float32Array(nv*3);let v=0,t=0;FK.forEach((f,a)=>{const X=f.X,w=WEAR[PE[a].c];for(let i=0;i<f.ni;i++)ix[t++]=X[i]+v;for(let j=0;j<f.n;j++,v++){who[v*2]=a;who[v*2+1]=j;const c=f.c[0]+j*3,l=.72+.5*Math.sqrt((r8[c]*.3+r8[c+1]*.5+r8[c+2]*.2)/255);cols[v*3]=w.r*l;cols[v*3+1]=w.g*l;cols[v*3+2]=w.b*l}});
 const g=new T.BufferGeometry();g.setAttribute('who',new T.BufferAttribute(who,2));g.setAttribute('tint',new T.BufferAttribute(cols,3));g.setIndex(new T.BufferAttribute(ix,1));
 const vert=ink=>`precision highp isampler2D;uniform isampler2D uF;uniform sampler2D uA;uniform mat4 uT;uniform float uBorn;uniform vec2 uP;attribute vec2 who;attribute vec3 tint;varying vec3 vW,vC,vN;varying vec4 vS;
 ivec4 get(int i){return texelFetch(uF,ivec2(i%${IW},i/${IW}),0);}
 vec3 nor(int w){w+=32768;vec2 e=vec2(float(w/256),float(w%256))/127.5-1.;vec3 n=vec3(e.x,1.-abs(e.x)-abs(e.y),e.y);if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x<0.?-1.:1.,n.z<0.?-1.:1.);return normalize(n);}
 void main(){int a=int(who.x+.5),k=int(who.y+.5);vec4 p=texelFetch(uA,ivec2(a,0),0),m=texelFetch(uA,ivec2(a,1),0);vC=tint;if(m.w<.5){gl_Position=vec4(2.,2.,2.,1.);return;}ivec4 A=get(int(m.x)+k),B=get(int(m.y)+k);vec3 l=mix(vec3(A.xyz),vec3(B.xyz),m.z)/1000.*uBorn,n=normalize(mix(nor(A.w),nor(B.w),m.z)+1e-5);float c=cos(p.w),s=sin(p.w);vN=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s);vW=p.xyz+vec3(l.x*c+l.z*s,l.y,l.z*c-l.x*s);${ink?'vW+=vN*min(.17,2.5*uP.y/projectionMatrix[1][1])*uBorn;':''}vS=uT*vec4(vW,1.);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`;
 // the body, then a fine line around each person in a deeper tone of their own color
 const us={uF:{value:poses},uA:{value:actT},uBorn};for(const ink of[0,1]){const m=new T.Mesh(g,mover({side:ink?T.BackSide:T.DoubleSide,uniforms:us,vertexShader:vert(ink),fragmentShader:HEAD+(ink?`varying vec3 vW,vC,vN;varying vec4 vS;void main(){${HID}if(gl_FragCoord.z>zz+.00005)discard;gl_FragColor=vec4(vC*mix(.2,.1,uNight)*.8,.8);}`:BODY.replace('vW,vC;','vW,vC,vN;').replace('vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(n,uV)<0.)n=-n;','vec3 n=normalize(vN);').replace('+uSun','+uSun*(.5+.5*s)').replace('*s);float',');float').replace('uNight*(.16','uNight*(.32').replace('gl_FragColor=vec4(c,1.)','c=mix(c,vC*(.94+.13*n.y),.75*(1.-uNight));gl_FragColor=vec4(c,1.)').replace('gl_FragColor=vec4(c,1.)','gl_FragColor=vec4(c*GHOST,GHOST)'.replaceAll('GHOST',GHOST)).replace('max(dot(n,uD),0.)','max(dot(n,uD)*.75+.25,0.)'))}));m.frustumCulled=false;m.renderOrder=3;ms.add(m)}}
raw=hold;const shade=marks(PE.length),a4=new V(),b4=new V();
move=function(x){const hl=Math.hypot(sunD.x,sunD.z),f0=-sunD.x/hl,f1=-sunD.z/hl,cast=Math.min(16,12*hl/sunD.y),dark=mixf(.26,.15,U.night.value),own=S.ex>.02||S.fl>.02||only!==-1;
 PE.forEach((e,i)=>{const f=FK[i];let px=e.x,py=e.y||0,pz=e.z,h=e.h,a=0,b=0,w=0;if(e.q){const u=(((x*e.v)/e.len+e.o)%1+1)%1*160,j=u|0,t=u-j;a4.lerpVectors(e.q[j],e.q[(j+1)%160],t);b4.copy(e.q[(j+2)%160]).sub(e.q[(j+159)%160]);px=a4.x;pz=a4.z;h=Math.atan2(b4.x,b4.z);const k=(((x*e.v/(f.s*K)/f.stride*1.1+e.o*9)%1)+1)%1*f.f;a=k|0;b=(a+1)%f.f;w=k-a}
  else{const t=(x/2.1+i*.37)%(2*f.f-2),k=t<f.f-1?t:2*f.f-2-t;a=Math.min(f.f-2,k|0);b=a+1;w=ss(k-a,0,1)}
  const o=i*4,o2=(PE.length+i)*4,on=+(only===-1&&!(own&&(e.on||Math.hypot(px,pz)<(S.fl>.02?64:34)))&&px*U.cut.value.x+pz*U.cut.value.z<U.cut.value.w-3.5&&!SKIP.has(i));act.set([px,py,pz,h],o);act.set([f.off+a*f.n,f.off+b*f.n,w,on],o2);shade.P.set([px,py>1?1.35:.06,pz,on*dark*(e.y>1.5&&e.y<4?.0:1)],o);shade.D.set([f0,f1,f.mode===2?3:cast,f.mode===2?2.6:1.5],o)});
 actT.needsUpdate=true;uBorn.value=born;shade.p.needsUpdate=shade.d.needsUpdate=true;paste()}}
// Trees, grass and flowers of the schoolyard.
async function plant(){const H=window.growth.head;window.growth.buf=await unzip(bytes(window.growth.packed));const hold=raw;raw=new Uint8Array(window.growth.buf);
 const leaf=await new Promise(r=>new T.TextureLoader().load(window.growth.leaf,t=>{t.encoding=T.sRGBEncoding;t.anisotropy=4;t.flipY=q.has('flip');t.needsUpdate=true;r(t)}));
 for(const h of H.tree){await pause();const g=geometry(h),n=H.trees.length,lf=h.w==='leaf';if(lf){g.setAttribute('uv',new T.BufferAttribute(Float32Array.from(raw.subarray(h.u[0],h.u[0]+h.nv*2),x=>x/255),2));const N=new Float32Array(h.nv*3);for(let i=0;i<N.length;i+=3){N[i+1]=.8;N[i]=(g.attributes.position.array[i])*.008;N[i+2]=g.attributes.position.array[i+2]*.008}g.setAttribute('normal',new T.BufferAttribute(N,3))}else g.computeVertexNormals();
  const m=new T.InstancedMesh(g,skin(lf?{map:leaf,alphaTest:.32}:{color:h.w==='trunk'?'#a98a78':'#8d7466'},{ctx:1,leafy:1,lift:lf?.34:0}),n);H.trees.forEach((t,j)=>{const a=t.m;mt4.set(a[0],a[3],a[6],a[9]*K,a[1],a[4],a[7],a[10]*K,a[2],a[5],a[8],a[11]*K,0,0,0,1);m.setMatrixAt(j,mt4);if(lf)m.setColorAt(j,C3('#'+t.c).lerp(C3(['#ffe9a8','#d7f0b0','#ffd9c2','#e8ffd0'][j%4]),.35))});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;if(lf)canopy=m;grove.add(m)}
 await pause();{const h=H.blade,n=h.n,b=points(h.p[0],n,2,1500),s=new Int8Array(window.growth.buf,h.s[0],n*5),c=raw.subarray(h.c[0],h.c[0]+n),P=new Float32Array(n*9),N=new Float32Array(n*9),Cc=new Float32Array(n*9),hu=['#a9d676','#c4e892','#93c86c'].map(hue);
 for(let i=0;i<n;i++){const x=b[i*2],z=b[i*2+1],ex=s[i]/1e3*K*1.5,ez=s[n+i]/1e3*K*1.5,tx=s[2*n+i]/1e3*K,ty=s[3*n+i]/1e3*K*1.15,tz=s[4*n+i]/1e3*K;P.set([x-ex,0,z-ez,x+ex,0,z+ez,x+tx,ty,z+tz],i*9);for(let j=0;j<3;j++){N[i*9+j*3+1]=1;Cc.set(hu[c[i]].map(v=>v*(j===2?1.12:.9)),i*9+j*3)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(Cc,3));const m=new T.Mesh(g,skin({vertexColors:true},{ctx:1,leafy:1}));m.receiveShadow=true;m.frustumCulled=false;meadow.add(m);
 // small flowers, where the grass grows
 const F=[],Fn=[],Fc=[],fc_=['#ffffff','#ffd84f','#f59ac0','#ffffff','#a99bf2'].map(hue);for(let i=0;i<n;i+=1+Math.floor(rnd(i)*70)){const x=b[i*2]+rnd(i+.3)*2,z=b[i*2+1]+rnd(i+.7)*2;if(Math.hypot(x/1.2,z)<24)continue;const r=.2+.16*rnd(i+.1),y=.55+.35*rnd(i+.2),cl=fc_[Math.floor(rnd(Math.round(x/17)*31+Math.round(z/17)*7)*5)];for(let k=0;k<6;k++){const a=k/3*Math.PI,d=(k+1)/3*Math.PI;F.push(x,y,z,x+Math.cos(a)*r,y+.05,z+Math.sin(a)*r,x+Math.cos(d)*r,y+.05,z+Math.sin(d)*r);for(let j=0;j<3;j++){Fn.push(0,1,0);Fc.push(...cl)}}}
 const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(F,3));e.setAttribute('normal',new T.Float32BufferAttribute(Fn,3));e.setAttribute('color',new T.Float32BufferAttribute(Fc,3));const w=new T.Mesh(e,skin({vertexColors:true},{ctx:1,leafy:1}));w.frustumCulled=false;meadow.add(w)}raw=hold;dirty=lit=true}
let canopy;

// Where every stud is: standing in the frame, or laid out flat. s is 0 standing, 1 flat.
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};let flatAt=-1;
function layout(f){if(f===flatAt)return;flatAt=f;for(const s of studs){const u=typeof f==='function'?f(s):ease(f*1.5-s.i/studs.length*.5);s.m.position.lerpVectors(s.o,s.fo,u);s.m.position.y+=Math.sin(Math.PI*u)*5;s.m.quaternion.slerpQuaternions(s.Q,s.fq,u)}}
const tall1=()=>{const a=innerWidth/innerHeight;return S.z/Math.max(.0001,Math.min(1,a*.95))*(a<1?.62:1)};
let shown=1;
function draw(){const a=innerWidth/innerHeight,h=tall1(),pl=mode==='plan',ph=small(),view=k=>{Object.assign(cam,{left:S.cx-h*a*k,right:S.cx+h*a*k,top:S.cy+h*k,bottom:S.cy-h*k});cam.updateProjectionMatrix()};unit=2*h/innerHeight;view(1);look.y=S.ty;
 cam.position.set(look.x+Math.sin(S.a)*Math.cos(S.e)*440,S.ty+Math.sin(S.e)*440,look.z+Math.cos(S.a)*Math.cos(S.e)*440);cam.lookAt(look);cam.updateMatrixWorld();
 for(const s of SETS){const f=FAR[s];sets[s].g.position.set(f[0]*S.ex,f[1]*S.ex,f[2]*S.ex);sets[s].g.visible=only===-1||only===s}
 if(show<0)layout(S.fl);
 const wf=S.wv*NS+(S.wv>=.999?TAIL:0);web.visible=(only===-1)&&S.wv>.0005;web.position.set(WEB[0]*S.ex,WEB[1]*S.ex,WEB[2]*S.ex);WV.uW.value=wf;WV.uPx.value=unit*(innerWidth<720?1:1.15);WV.uEye.value.copy(cam.position).sub(look).normalize();WV.uLift.value.copy(web.position);beadwork(wf);sheet.geometry.setDrawRange(0,sheetAt[Math.max(0,Math.min(NS,Math.floor(wf-TAIL*.4)))]);
 const sg=signAt*(1-ss(S.fl,0,.25));signs.forEach((s,i)=>{const o=OUT[s.t],f=FAR[HOST[s.t]],k=Math.max(.0001,ease(sg*1.6-i*.1));s.g.visible=k>.001&&(only===-1||only===HOST[s.t]);s.g.scale.setScalar(k);s.g.position.set(s.mid.x*(1-k)+(f[0]+o[0])*S.ex,s.mid.y*(1-k)+(f[1]+o[1])*S.ex,s.mid.z*(1-k)+(f[2]+o[2])*S.ex)});
 mat.visible=S.fl>.01;mat.material.opacity=ss(S.fl,.1,.8);mat.material.depthWrite=S.fl>.9;meadow.visible=S.fl<.6;U.fade.value=Math.max(pl&&!yard?.12:0,Math.min(1,S.ex*1.6)*.22,S.fl*.35,only!==-1?.5:0);around.visible=true;grove.visible=!(pl&&!yard)&&grown!==0;
 {const k=pl||mode==='section'?1e5:68+Math.max(0,S.z-62)*6;U.front.value.set(Math.sin(S.a),Math.cos(S.a),S.z>130?1e5:k);U.eye.value.copy(cam.position).sub(look).normalize();U.hole.value.set(pl||mode==='section'||S.fl>.5||only!==-1?0:(27+16*S.ex)*(1-ss(S.z,70,110)),13+14*S.ex)}
 if(lit){R.shadowMap.needsUpdate=true;lit=false}
 R.setClearColor(CLR,.5);R.setRenderTarget(rt);R.render(sc,cam);
 // the one dark line: everything that is the exhibit, or each group on its own when it is apart
 const ap=S.ex>.03||only!==-1,kit=S.fl>.5;cam.layers.set(1);R.setClearColor(0,0);ink.uniforms.apart.value=+ap;ink.uniforms.soft.value=1;ink.uniforms.vis.value=kit?ss(S.fl,.9,.995):shown*(1-ss(S.fl,.002,.1));
 const CH={A:0,B:1,C:2,D:3,E:0,F:1,X:2};for(const s of SETS){const c=CH[s],m=sets[s].mask;m.uniforms.k.value.set(...(ap?[0,1,2,3].map(i=>+(i===c)):[1,0,1,0]));m.depthTest=!ap}const wm=sheet.material;wm.uniforms.k.value.set(...(ap?[0,0,0,1]:[1,0,1,0]));wm.depthTest=!ap;
 const keep=[];const put=(o,m)=>{keep.push([o,o.material,o.visible]);o.material=m};for(const s of studs)put(s.m,s.S.mask),s.m.visible=!kit;for(const s of signs)for(const o of s.g.children)if(o.isMesh&&o.layers.test(cam.layers))put(o,s.mask),o.visible=!kit;put(mat,matMask);mat.visible=kit;
 const wide=Math.max(1,(40+22*S.ex+22*S.fl+Math.abs(S.cx))/(h*a),(36+46*S.ex+Math.abs(S.cy))/h);ink.uniforms.far.value=wide;R.setRenderTarget(mt);if(wide>1){view(wide);R.render(sc,cam);plug(ap?4:3);view(1);R.setRenderTarget(mt)}
 R.render(sc,cam);for(const[o,m,v]of keep){o.material=m;o.visible=v}cam.layers.set(0);if(wide===1)plug(ap?4:3);R.setRenderTarget(page);R.render(fs,fc);
 names(h,ph)}
// Names beside each group: two columns, kept from running into each other, with a fine line to the group.
function names(h,ph){const on=S.ex>.35&&mode==='apart',W_=innerWidth,H_=innerHeight,L=[];let P='';
 for(const t of tags){const me=on&&(only===-1||only===t.s);t.e.style.opacity=me?1:0;t.e.style.visibility=me?'visible':'hidden';t.e.classList.toggle('one',only===t.s);if(!me)continue;
  if(only===t.s){t.e.style.transform=`translate(${ph?18:32}px,${ph?140:112}px)`;continue}
  const f=t.s==='W'?WEB:FAR[t.s],c=t.s==='W'?v3.set(-5,13,0):v3.copy(sets[t.s].mid);if(t.s==='A')c.set(-13,18,4);if(t.s==='F')c.set(4,1,-2);c.x+=f[0]*S.ex;c.y+=f[1]*S.ex;c.z+=f[2]*S.ex;c.project(cam);L.push({t,x:(.5+c.x/2)*W_,y:(.5-c.y/2)*H_})}
 if(L.length){const mid_=W_/2+(ph?0:0);for(const side of[-1,1]){let g=L.filter(l=>(l.x<mid_?-1:1)===side);const gap=ph?34:54;g.sort((a,b)=>a.y-b.y);let y=ph?150:110;for(const l of g){l.ty=Math.max(y,Math.min(H_-(ph?170:190)-(g.length-1-g.indexOf(l))*gap,l.y-12));y=l.ty+gap}
   for(const l of g){const w=l.t.e.offsetWidth,x=ph?side<0?10:W_-w-10:side<0?Math.max(32,W_/2-W_*.36-w*.35):Math.min(W_-w-32,W_/2+W_*.3);l.t.e.style.transform=`translate(${x}px,${l.ty}px)`;const sx=side<0?x+w+8:x-8,sy=l.ty+(ph?11:10);P+=`<path d="M${sx} ${sy}H${side<0?Math.max(sx+4,Math.min(l.x-14,sx+26)):Math.min(sx-4,Math.max(l.x+14,sx-26))}L${l.x} ${l.y}"/><circle cx="${l.x}" cy="${l.y}" r="2.4"/>`}}}
 $('lead').innerHTML=P;
 for(const s of spots){const on=s.row?mode==='kit'&&S.fl>.9:s.w==='plan'+yard&&mode==='plan'&&S.e>1.3&&(!s.near||unit<(yard?.3:.055));s.e.hidden=!on;if(!on)continue;v3.set(s.x,s.y,s.z).project(cam);s.e.style.transform=`translate(${(.5+v3.x/2)*W_}px,${(.5-v3.y/2)*H_}px) translate(${s.row?'-104%':'-50%'},-50%)`}
 if(mode==='string'){const n=Math.round(Math.min(1,S.wv)*NS);$('str').value=n;$('strand').textContent=`${n} of ${NS}`}}

function size(){const r=Math.max(1.5,Math.min(devicePixelRatio||1,2));R.setPixelRatio(r);R.setSize(innerWidth,innerHeight,false);const w=innerWidth*r|0,h=innerHeight*r|0;for(const t of[rt,mt,page,mv])t.setSize(w,h);const lw=Math.ceil(innerWidth/STEP),lh=Math.ceil(innerHeight/STEP);lt.setSize(lw,lh);px=new Uint8Array(lw*lh*4);fill=new Uint8Array(lw*lh*4);stack=new Int32Array(lw*lh);holes&&holes.dispose();holes=new T.DataTexture(fill,lw,lh);holes.magFilter=holes.minFilter=T.LinearFilter;ink.uniforms.h.value=holes;lm.uniforms.s.value=STEP*r;ink.uniforms.p.value.set(1/w,1/h);ink.uniforms.r.value=(small()?2.6:4.4)*r;dirty=true}addEventListener('resize',()=>{size();frame()});size();
let clock=+(q.get('clock')||40),last=0,away=false;
// The Realistic switch. That model is its own page in a frame, fetched only when someone asks for it; only one of the two draws at a time.
const sw=$('swap');let frameEl=null,ready=false,want=false,met=false;
const say=t=>{$('wait').textContent=t||'';sw.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.w==='real')===want))};
const post=m=>frameEl.contentWindow.postMessage({par:m},location.origin==='null'?'*':location.origin);
// Same spot, turn, tilt and size in both: the drawing slides its window sideways, the realistic model moves the point it looks at. Meters there, tenths here.
const hand=()=>{const own=mode==='whole'||mode==='string'||mode==='plan'||mode==='section',v=own?S:{...MAIN,a:S.a,z:small()?45:31},ca=Math.cos(v.a),sa=Math.sin(v.a),ce=Math.cos(v.e),se=Math.sin(v.e),h=2*v.z/Math.max(.0001,Math.min(1,innerWidth/innerHeight*.95))*(innerWidth<innerHeight?.62:1);return{view:{x:(ca*v.cx-sa*se*v.cy)/K,y:(v.ty+ce*v.cy)/K,z:(-sa*v.cx-ca*se*v.cy)/K,a:v.a,e:v.e,s:h/K},time:S.t,play}};
function back(o){const v=o.view,moved=!sent||Math.abs(v.x-sent.x)+Math.abs(v.y-sent.y)+Math.abs(v.z-sent.z)+Math.abs(v.a-sent.a)+Math.abs(v.e-sent.e)+Math.abs(v.s-sent.s)>.05;
 if(moved){if(mode!=='whole')set('whole');const ca=Math.cos(v.a),sa=Math.sin(v.a),ce=Math.cos(v.e),se=Math.sin(v.e),x=v.x*K,y=v.y*K-G.ty,z=v.z*K,g={a:v.a,e:Math.max(.06,Math.min(1.5,v.e)),z:Math.max(4,Math.min(260,S.z*v.s*K/(2*tall1()))),cx:ca*x-sa*z,cy:-sa*se*x+ce*y-ca*se*z,ex:0,fl:0,wv:1,ty:G.ty};Object.assign(S,g);Object.assign(G,g)}
 S.t=G.t=Math.max(8,o.time);daylight(S.t);play=o.play;playing();dirty=lit=true}let sent=null;
addEventListener('message',e=>{if(!frameEl||e.source!==frameEl.contentWindow||!e.data)return;const m=e.data.par;if(!m)return;
 if(m.hello)met=true;
 if(m.ready){ready=true;if(want)give()}
 if(m.failed){want=false;say('The realistic model could not start here.');frameEl.remove();frameEl=null}
 if(m.shown&&want){away=true;say();frameEl.classList.add('on');document.body.classList.add('real')}
 if(m.state&&!want&&away){back(m.state);away=false;requestAnimationFrame(()=>requestAnimationFrame(()=>{frameEl.classList.remove('on');document.body.classList.remove('real')}))}});
const give=()=>{const h=hand();sent=h.view;post({show:h})};
function swap(real){if(want===real)return;want=real;if(!real){say();if(away)post({hide:true});return}
 if(ready){say();give();return}
 say('Loading the realistic model…');if(frameEl)return;met=false;const f=frameEl=document.createElement('iframe');f.id='real';f.title='Paramorphic, realistic model';f.allow='fullscreen';f.allowFullscreen=true;f.src='realistic.html?embedded=1&drawn=1';f.onload=()=>setTimeout(()=>{if(met||frameEl!==f)return;f.remove();frameEl=null;want=false;say('The realistic model could not load here.')},4000);$('c').after(f)}
sw.querySelectorAll('button').forEach(b=>b.onclick=()=>swap(b.dataset.w==='real'));

// The arrival follows how it was built: studs on the grass, the deck and low frame first, then bench, ties, shade frames, posts and table; then one string is woven strand by strand; signs clip on and the children come.
const ORDER={F:.5,E:.95,B:1.15,X:1.35,A:1.55,C:2.05,D:2.3},FLY=.95,WOOD_=3.5,SPIN=4.6,DONE=WOOD_+SPIN,GROW=1.2;let show=still||q.has('m')||q.has('only')?-1:0,grown=-1,filled=false,furnished=false,since=0,odd=0,signAt=1;
const out3=x=>1-(1-Math.max(0,Math.min(1,x)))**3;
function arrive(t){const end=t>90;around.scale.y=end?1:Math.max(.03,out3((t-.05)/1.1));shown=end?1:ss(t,WOOD_-.5,WOOD_+.3);signAt=end?1:ease((t-DONE+.9)/.8);S.fl=0;
 layout(end?0:s=>1-ease((t-ORDER[s.s]-.35*s.S.studs.indexOf(s)/s.S.studs.length)/FLY));
 // the string starts slowly enough to follow one strand, then gathers pace
 const w=Math.max(0,Math.min(1,(t-WOOD_+.1)/SPIN));S.wv=G.wv=end?1:w*(.35+.65*w);
 const k=end?1:ease(t/3.6);S.z=mixf(G.z*1.55,G.z,k);S.e=mixf(.78,G.e,k);S.a=mixf(G.a-.35,G.a,k);S.ty=mixf(4,G.ty,k)}
function sprout(t){const e=Math.max(.0015,out3(t/1));grove.scale.y=e;grove.position.y=-3*(1-e);grove.visible=t>0}
const ui=on=>document.body.classList.toggle('arriving',!on);
function settle(){if(show<0)return;show=-1;flatAt=-1;arrive(99);ui(true);dirty=lit=true}
const skip=()=>{settle();if(grown>=0){grown=-1;sprout(99);dirty=lit=true}};for(const e of['pointerdown','wheel','keydown'])addEventListener(e,skip,{capture:true,passive:true});
async function furnish(){await later;await plant();filled=true}
function loop(now){if(away){last=now;requestAnimationFrame(loop);return}const dt=Math.min(show>=0||grown>=0?.05:.1,(now-last)/1e3||0),hold=window.arrival.hold;last=now;let m=0;
 // trees grow and people come while the string is being woven
 if(filled&&!furnished&&(show<0||show>WOOD_-.6)){furnished=true;grown=0;loop.s=now;sprout(0)}
 if(grown>=0){if(!hold)grown+=dt;if(!hold&&(grown>GROW||now-loop.s>2600))grown=-1;if(!hold||loop.g!==grown){loop.g=grown;sprout(grown<0?99:grown);dirty=true;lit=lit||grown<0||hold||(odd^=1)>0}}
 else if(furnished&&!move&&!loop.asked){loop.asked=true;populate().then(()=>{born=0;dirty=true;window.ready=true}).catch(e=>console.error(e))}
 if(show>=0){if(!hold)show+=dt;since||=now;if(show>WOOD_)ui(true);if(!hold&&(show>=DONE||now-since>14000))settle();else if(!hold||loop.was!==show){loop.was=show;arrive(show);dirty=true;lit=lit||hold||show<WOOD_+.1&&(odd^=1)>0}}
 if(weaving){S.wv=G.wv=Math.min(1,S.wv+dt/13*(.4+1.2*S.wv));dirty=true;if(S.wv>=1)weaving=false}
 if(born<1)born=Math.min(1,born+dt/1.1);
 if(show<0){for(const k in S){if(k==='wv'&&mode==='string')continue;const d=G[k]-S[k],r=k==='fl'?3.4:k==='wv'?4.5:k==='t'?5:5.5;if(Math.abs(d)>(k==='fl'||k==='wv'||k==='ex'?4e-4:1e-3)){S[k]+=still?d:d*(1-Math.exp(-dt*r));m=1;if(k==='ex'||k==='fl')lit=true;if(k==='t'){daylight(S.t);lit=true}}else S[k]=G[k]}
  const fx=only!==-1?focus:v3.set(0,0,0);if(look.distanceToSquared(v3.set(fx===focus?focus.x:0,look.y,fx===focus?focus.z:0))>1e-4){look.lerp(v3,still?1:1-Math.exp(-dt*5.5));m=1}}
 const re=m||dirty;if(re){dirty=false;draw()}if(play&&move)clock+=dt;if(move){if(re||play||born<1)move(clock)}else if(re)paste();requestAnimationFrame(loop)}
for(const i of['bar','day','swap'])$(i).hidden=false;if(q.has('x'))axis=q.get('x');pos=q.has('at')?+q.get('at'):axis==='x'?.56:.42;if(q.has('y'))yard=+q.get('y');if(q.has('t'))G.t=S.t=+q.get('t');$('at').value=pos;daylight(S.t);set(q.get('m')||'whole');if(q.has('only'))pick(q.get('only'));for(const k of['a','e','z','cx','cy','wv','ty'])if(q.has(k))G[k]=+q.get(k);if(still||show>=0){Object.assign(S,G);if(only!==-1)look.copy(focus)}
const open=()=>{$('msg').remove();$('c').classList.add('on');$('plot').classList.add('off');setTimeout(()=>$('plot').remove(),700)};
window.arrival={hold:q.has('hold'),DONE,get at(){return show},get grown(){return grown},get planted(){return filled},go(t){show=t},grow(t){show=-1;flatAt=-1;arrive(99);furnished=true;grown=t}};
if(still)document.body.classList.add('now');if(show<0){await furnish();furnished=true;await populate();window.step(1);open();ui(true);window.ready=true}
else{window.step(1);draw();paste();arrive(0);draw();paste();await new Promise(r=>setTimeout(r,120));open();furnish().catch(e=>console.error(e))}
requestAnimationFrame(loop);
})().catch(e=>{const m=document.getElementById('msg');if(m)m.textContent='Opening the realistic model…';console.error(e);if(!window.ready)location.replace('realistic.html'+location.search)});
