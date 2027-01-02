(async()=>{
// Limen Station as a drawing. building.js is the building and ground of the site's own 3D model sorted into levels, growth.js its planting and furniture, life.js its people, cars and leaves.
const load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)}),later=Promise.all([load('drawn/growth.js?v=1'),load('drawn/life.js?v=1')]);later.catch(()=>{});
// Long work is cut into short turns, so the page keeps moving while it is done.
let turn=performance.now();const pause=async(ms=9)=>{if(performance.now()-turn>ms){await new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)});turn=performance.now()}};
const T=THREE,$=i=>document.getElementById(i),N=4,V=T.Vector3;T.ColorManagement.enabled=true;T.ColorManagement.legacyMode=false;
const q=new URLSearchParams(location.search),PAPER='#f4f4ee',INK='#17332b',LIFT=[0,36,70,110],TZ=-17;
// Colors from Evan's own Limen drawings: cream floors, sage edges, white shell, coral stairs and lifts.
const col={shell:'#e3e8e2',sky:'#c6dacf',frame:'#eef2ee',glass:'#bcd6d2',pane:'#bcd6d2',rail:'#5d7f74',slab:'#f3eee2',floor:'#f2ecdf',yard:'#e6ddcb',grass:'#c3d8ab',water:'#b9dbe2',wood:'#dcc29c',stair:'#cf6440',lift:'#c4522f',wall:'#fbf9f2',col:'#fbfbf8',sign:'#1f4a3e',lamp:'#fbe9c4',
 road:'#c8cac6',walk:'#f0ebdf',ballast:'#cfd6d1',plat:'#f7f1e1',land:'#c6d8b0',stripe:'#e6cd8c',rails:'#7f908a',ties:'#a9b2ab'};
const ATTR=new Set(['own','plant','prop','canopy','ctx','near','soil','bush','bloom','trunk','train','car']);
const unzip=async b=>new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),bytes=t=>new Blob([Uint8Array.from(atob(t),c=>c.charCodeAt(0))]);
const tex=s=>new Promise(r=>new T.TextureLoader().load(s,t=>{t.encoding=T.sRGBEncoding;t.anisotropy=4;r(t)}));
const un=(a,l,n)=>{const v=new Uint32Array(l);for(let j=0;j<n;j++)for(let i=0;i<l;i++)v[i]|=raw[a+j*l+i]<<8*j;return v},zag=v=>v>>>1^-(v&1);
function geometry(h){const p=new Float32Array(h.nv*3),I=new Uint32Array(h.ni);for(let j=0;j<3;j++){const d=un(h.p[0]+j*h.nv*2,h.nv,2);let a=0;for(let i=0;i<h.nv;i++){a=(a+zag(d[i]))<<16>>16;p[i*3+j]=a/h.q}}const d=un(h.i[0],h.ni,4);let a=0;for(let i=0;i<h.ni;i++){a+=zag(d[i]);I[i]=a}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setIndex(new T.BufferAttribute(I,1));if(h.c)g.setAttribute('color',new T.BufferAttribute(Float32Array.from(raw.subarray(h.c[0],h.c[0]+h.nv*3),x=>{x/=255;return x<.04045?x/12.92:((x+.055)/1.055)**2.4}),3));if(h.u)g.setAttribute('uv',new T.BufferAttribute(Float32Array.from(raw.subarray(h.u[0],h.u[0]+h.nv*2),x=>x/255),2));return g}
const R=new T.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance'});R.localClippingEnabled=true;R.shadowMap.enabled=true;R.shadowMap.autoUpdate=false;R.shadowMap.type=T.PCFSoftShadowMap;R.outputEncoding=T.sRGBEncoding;
const sc=new T.Scene();const cam=new T.OrthographicCamera(-1,1,1,-1,1,900);
const sky=new T.HemisphereLight('#ffffff','#dfe6de',.86);sc.add(sky);const sun=new T.DirectionalLight('#fff6ea',.52);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-150,right:150,top:150,bottom:-130,near:1,far:620});sun.shadow.normalBias=.16;sun.shadow.bias=-.0005;sun.target.position.set(0,0,TZ);sc.add(sun,sun.target);sky.layers.enable(1);sun.layers.enable(1);
const P3=new T.Plane(new V(0,0,-1),1e4),P4=P3.clone(),U={night:{value:0},top:{value:-1e6},thin:{value:new T.Color(INK)},paper:{value:new T.Color(PAPER)},fade:{value:0},cut:{value:new T.Vector4(0,0,0,-1e6)},ink:{value:new T.Color(INK)}};
const layers=Array.from({length:N},()=>{const g=new T.Group();sc.add(g);return{g,mask:new T.ShaderMaterial({uniforms:{k:{value:new T.Vector4(1,0,0,0)}},clipping:true,clippingPlanes:[P3],side:T.DoubleSide,blending:T.CustomBlending,blendEquation:T.MaxEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,vertexShader:'#include <clipping_planes_pars_vertex>\nvoid main(){vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;\n#include <clipping_planes_vertex>\n}',fragmentShader:'uniform vec4 k;\n#include <clipping_planes_pars_fragment>\nvoid main(){\n#include <clipping_planes_fragment>\ngl_FragColor=k;}'})}});
const around=new T.Group();sc.add(around);const rooms=[],solids=[],strokes=[];
const GLOW={slab:.36,floor:.36,stair:.55,lift:.5,own:.5,wall:.5,wood:.5,shell:.2,frame:.5,col:.55,plant:.24,sign:.9,rail:.5,grass:.3},WARM='vec3(1.,.76,.48)';
// Where the lamps' light falls after dark: one map seen from above, a channel for each level and one for the ground outside.
const LN=920,LX=-230,LZ=-247,lmD=new Uint8Array(LN*LN*4),lmT=new T.DataTexture(lmD,LN,LN);lmT.minFilter=lmT.magFilter=T.LinearFilter;const glows=[];
function lightmap(){const D=window.limen,f=new Float32Array(LN*LN*4),spot=(c,x,z,r,v)=>{const R=r*2,a=(x-LX)*2,b=(z-LZ)*2;for(let j=Math.max(0,b-R|0);j<Math.min(LN,b+R);j++)for(let i=Math.max(0,a-R|0);i<Math.min(LN,a+R);i++){const d=1-((i-a)**2+(j-b)**2)/(R*R);if(d>0)f[(j*LN+i)*4+c]+=v*d*d}};glows.length=0;
 for(const[x,y,z,L]of D.lights){if(L>2)continue;if(L<0){const far=Math.hypot(x,z+17);if(far>210)continue;spot(3,x,z,z<-34?6:6.5,.8)}else spot(L,x,z,4.6,.75);glows.push([x,y,z,L,L<0?1.5:.95])}
 // ceiling lights, every six meters wherever a level has a floor
 const seen=new Set();for(const{k,L,p,u}of parts)if(k==='floor'||k==='slab'&&L>0)for(let i=0;i<u.length;i+=3){const a=u[i]*3,b=u[i+1]*3,c=u[i+2]*3;const X=[p[a],p[b],p[c]],Z=[p[a+2],p[b+2],p[c+2]],ar=(X[1]-X[0])*(Z[2]-Z[0])-(X[2]-X[0])*(Z[1]-Z[0]);if(Math.abs(ar)<.05)continue;for(let x=Math.ceil(Math.min(...X)/6)*6;x<=Math.max(...X);x+=6)for(let z=Math.ceil(Math.min(...Z)/6)*6;z<=Math.max(...Z);z+=6){const s=((X[1]-x)*(Z[2]-z)-(X[2]-x)*(Z[1]-z))/ar,t=((X[2]-x)*(Z[0]-z)-(X[0]-x)*(Z[2]-z))/ar,o=L+','+x+','+z;if(s<0||t<0||s+t>1||seen.has(o))continue;seen.add(o);spot(L,x+(Math.round(z/6)&1)*3,z,6.6,.33);if(L===0)spot(3,x,z,17,.16)}}
 // low lights around the edge of the hall's paving, and the street lamps
 const Q=window.FLOOR;let left=0;Q.forEach((a,i)=>{const b=Q[(i+1)%Q.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(;left<l;left+=4.5){const x=a[0]+(b[0]-a[0])*left/l,z=a[1]+(b[1]-a[1])*left/l;if(z<-32)continue;spot(3,x,z,5,.5);spot(0,x,z,4,.5);glows.push([x,1.1,z,0,.8])}left-=l});
 for(const[x,y,z]of window.life?.lamps||[]){spot(3,x,z,9,.85);glows.push([x,y+6.4,z,-1,2.1])}
 for(let i=0;i<f.length;i++)lmD[i]=255*(1-Math.exp(-f[i]*1.15));lmT.needsUpdate=true}
// Every surface: flat color, softer with distance, and dark where the section cuts into it.
function skin(o,{ctx=0,leafy=0,lift=0,solid=0,glow=0,win=0,lamp=0,edge=0,land=0,lv=3,part=0}={}){const m=new T.MeshLambertMaterial({side:T.DoubleSide,...o});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uPaper:U.paper,uFade:U.fade,uCut:U.cut,uInk:U.ink,uNight:U.night,uTop:U.top,uLM:{value:lmT}});
 s.vertexShader='varying vec3 vW;varying float vY;\n'+s.vertexShader.replace('#include <project_vertex>','vec4 w_=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw_=instanceMatrix*w_;\n#endif\nvW=(modelMatrix*w_).xyz;vY=w_.y;\n#include <project_vertex>');
 s.fragmentShader='varying vec3 vW;varying float vY;uniform sampler2D uLM;uniform vec3 uPaper,uInk;uniform float uFade,uNight,uTop;uniform vec4 uCut;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>${edge?'\n{vec3 n_=normalize(cross(dFdx(vW),dFdy(vW)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.60,.52),step(abs(n_.y),.6));}':''}`).replace('#include <dithering_fragment>',`${lift?`gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.66,.78,.56)*mix(vec3(1.),vec3(.17,.25,.38),uNight),${lift.toFixed(2)});`:''}
 vec4 lm_=texture2D(uLM,(vW.xz-vec2(${LX}.,${LZ}.))/${LN/2}.);
 ${glow?`gl_FragColor.rgb+=diffuseColor.rgb*${WARM}*uNight*(${glow.toFixed(2)}*${part===1?'(.5+2.2*(1.-smoothstep(6.,27.,vY)))':part===2?'(.55+1.5*exp(-max(vY-3.,0.)/8.))':'1.'}+${part===1?'0.':`lm_.${'rgba'[lv]}*.62`});`:''}
 ${ctx?`gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.72,.42)*uNight*lm_.a*.95*(1.-smoothstep(3.4,5.6,vY));`:''}${part===3?'gl_FragColor.rgb+=vec3(.16,.5,.52)*uNight;':''}${edge?'if(abs(normalize(cross(dFdx(vW),dFdy(vW))).y)<.6)gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.,.8,.5),uNight*.8);':''}
 ${win?`gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.,.76,.44),uNight*.85);`:''}${lamp?`gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.25,1.02,.7),uNight);`:''}
 ${ctx?`float far_=smoothstep(118.,205.,length(vW.xz-vec2(0.,${TZ}.)));if(far_>.96&&vY>3.)discard;gl_FragColor.rgb=mix(gl_FragColor.rgb,uPaper,max(far_,uFade));`:''}${land?'if(!gl_FrontFacing)gl_FragColor.rgb=uPaper;':''}
 ${ctx?'':'if(vW.y<uTop)gl_FragColor.rgb=mix(gl_FragColor.rgb,uPaper,.6);'}
 ${solid?'if(uCut.w>-1e5&&!gl_FrontFacing&&abs(dot(vW,uCut.xyz)-uCut.w)<1.2)gl_FragColor.rgb=uInk;':''}
 gl_FragColor.a=${win?'gl_FragColor.a*(1.-.62*uNight)':leafy?'.5':ctx?'mix(1.,.5,max(far_,uFade))':'1.'};`)};m.customProgramCacheKey=()=>[ctx,leafy,lift,solid,glow,win,lamp,edge,land,lv,part].join();return m}
const lineHook=m=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uPaper:U.paper,uFade:U.fade});s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <project_vertex>','vW=(modelMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>');s.fragmentShader='varying vec3 vW;uniform vec3 uPaper;uniform float uFade;\n'+s.fragmentShader.replace('#include <fog_fragment>',`gl_FragColor.rgb=mix(gl_FragColor.rgb,uPaper,max(smoothstep(112.,190.,length(vW.xz-vec2(0.,${TZ}.))),uFade));`)};m.customProgramCacheKey=()=>'line';return m};
const MASK=new Set(['shell','sky','glass','slab','floor','wall','wood']),SEE=new Set(['sky','glass','pane']),HIDE=new Set(['own','plant','pane','lamp','lift','sign','shell','sky','glass','wall','wood']),FLAT=new Set(['land','road','walk','stripe','water','grass','floor','ties']);
const parts=[],autos={};let trainG,canopy,leafA,leafB;
// The building is in pieces, in the order it goes up: hall floor, then each level's slab, stairs and rooms, then steel, shell and glass.
const pieces=[];function piece(L,k){const w=k==='floor'?'plot':!L?'base':L===3?k==='frame'||k==='shell'?k:'glass':/slab|col|stair|rail|pane|grass|wood|water/.test(k)?'slab':'room';let p=pieces.find(p=>p.L===L&&p.w===w);if(!p){p={L,w,g:new T.Group(),t:{plot:0,base:.6,slab:[0,.95,1.45][L],room:[0,1.1,1.6][L],frame:2.05,shell:2.55,glass:3}[w]};layers[L].g.add(p.g);pieces.push(p)}return p.g}
// Furniture, lamps and plants of each level, and everything that grows around the station.
const things=[0,1,2,3].map(L=>{const g=new T.Group();layers[L].g.add(g);return g}),grove=new T.Group();around.add(grove);
let raw,buf;async function build(D,late){buf=await unzip(bytes(D.packed));raw=new Uint8Array(buf);const home=(L,k)=>L<0?late?grove:around:late||/own|plant|lamp/.test(k)?things[L]:piece(L,k);
for(const h of D.head){await pause();const g=geometry(h),k=h.k,ctx=h.L<0;if(k==='train'){trainG=g;continue}if(k==='car')autos[h.n.split(/[ /]+/)[1]]??=g;
 const green=/plant|leaf|bush|bloom/.test(k),vc=ATTR.has(k)&&h.c,map=k==='leaf3'||k==='leaf4'||h.map>2?leafB:h.map===2?leafA:null;
 if(green){const n=new Float32Array(h.nv*3);for(let i=1;i<n.length;i+=3)n[i]=1;g.setAttribute('normal',new T.BufferAttribute(n,3))}else g.computeVertexNormals();
 if(vc&&!/plant|leaf|bush|bloom|trunk|car/.test(k)){const c=g.attributes.color,w=new T.Color(k==='own'?'#f3efe4':'#f6f4ea'),t=k==='near'?.72:k==='own'?.5:.38;for(let i=0;i<c.count;i++)c.setXYZ(i,c.getX(i)+(w.r-c.getX(i))*t,c.getY(i)+(w.g-c.getY(i))*t,c.getZ(i)+(w.b-c.getZ(i))*t)}
 const m=skin({color:vc||green?'#ffffff':col[k]||'#ffffff',vertexColors:!!h.c,flatShading:!green&&!/shell|sky|glass/.test(k),map,alphaTest:map?.3:0,clippingPlanes:[ctx?P4:P3],clipShadows:true,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1},{lv:ctx?3:Math.min(h.L,2),part:k==='shell'?1:k==='frame'?2:k==='water'&&ctx?3:k==='sky'?4:0,ctx:+ctx,leafy:+(green||k==='trunk'),lift:green?.3:0,solid:+(!ctx&&/shell|slab|wall/.test(k)),glow:ctx?0:GLOW[k]||0,win:+(SEE.has(k)&&!ctx),lamp:+(k==='lamp'),edge:+(k==='slab'),land:+(k==='land')});
 if(SEE.has(k)){m.transparent=true;m.opacity=k==='sky'?.62:k==='glass'?.34:.4;m.depthWrite=k!=='pane'}
 let me;if(h.m){const W=new Float32Array(buf,h.m[0],h.m[1]/4),n=W.length/12;me=new T.InstancedMesh(g,m,n);const M=new T.Matrix4();for(let j=0;j<n;j++){const w=W.subarray(j*12,j*12+12);M.set(w[0],w[3],w[6],w[9],w[1],w[4],w[7],w[10],w[2],w[5],w[8],w[11],0,0,0,1);me.setMatrixAt(j,M);if(h.ic)me.setColorAt(j,new T.Color().setRGB(raw[h.ic[0]+j*3]/255,raw[h.ic[0]+j*3+1]/255,raw[h.ic[0]+j*3+2]/255,T.SRGBColorSpace))}}else me=new T.Mesh(g,m);
 me.frustumCulled=false;me.castShadow=!FLAT.has(k)&&!SEE.has(k);me.receiveShadow=!SEE.has(k);if(SEE.has(k))me.renderOrder=2;home(h.L,k).add(me);if(k==='canopy')canopy=me;
 if(!ctx){if(MASK.has(k)){me.layers.enable(1);solids.push([me,m,layers[h.L].mask,k==='floor'])}if(HIDE.has(k))rooms.push(me)}
 if(/shell|sky|glass|slab|floor|wall|land|plat|col|wood|yard/.test(k)&&!h.m)parts.push({k,L:h.L,p:g.attributes.position.array,u:g.index.array})}
for(const h of D.lines){await pause();const d=un(h.p[0],h.n,2),p=new Float32Array(h.n),a=[0,0,0];for(let i=0;i<h.n;i++){a[i%3]=(a[i%3]+zag(d[i]))<<16>>16;p[i]=a[i%3]/h.q}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const ctx=h.L<0;
 const e=new T.LineBasicMaterial({color:ctx?h.k==='near'?'#9aa69f':'#b3b6a5':h.k==='stair'?'#8f3a1f':/floor|yard|water/.test(h.k)?'#9aa79c':'#2f4f45',transparent:true,opacity:h.k==='stair'?.55:.8,clippingPlanes:[ctx?P4:P3]});strokes.push([e,e.color.clone(),h.L,e.opacity]);const l=new T.LineSegments(g,ctx?Object.assign(lineHook(e),{blending:T.CustomBlending,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}):e);l.frustumCulled=false;home(h.L,h.k).add(l);if(!ctx&&HIDE.has(h.k))rooms.push(l)}}
await build(window.limen,false);
// The cut itself, drawn as solid dark strokes on the cutting plane.
const cutG=new T.BufferGeometry(),cutM=new T.Mesh(cutG,new T.MeshBasicMaterial({side:T.DoubleSide}));cutM.material.color=U.ink.value;cutM.frustumCulled=false;cutM.visible=false;sc.add(cutM);
// The earth under the hall, left white, with the ground line carried up to the hall floor.
const fillG=new T.BufferGeometry(),fillM=new T.Mesh(fillG,new T.ShaderMaterial({uniforms:{p:U.paper},side:T.DoubleSide,vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 p;void main(){gl_FragColor=vec4(p,.5);}'}));fillM.frustumCulled=false;fillM.visible=false;sc.add(fillM);
function slice(ax,v){const A='xyz'.indexOf(ax),B=ax==='x'?2:0,E=ax==='y'?2:1,P=[],L=[],Q=[],to=ax==='x'?-1:1;let off=0;const quad=(u0,y0,u1,y1,r)=>{const l=Math.hypot(u1-u0,y1-y0);if(l<.004)return;const du=(u1-u0)/l*r,dy=(y1-y0)/l*r,c=[[u0-du-dy,y0-dy+du],[u1+du-dy,y1+dy+du],[u1+du+dy,y1+dy-du],[u0-du+dy,y0-dy-du]];for(const i of[0,1,2,0,2,3]){const t=[0,0,0];t[A]=v+off;t[B]=c[i][0];t[E]=c[i][1];P.push(...t)}};
 for(const{k,p,u}of parts){off=ax!=='y'&&k!=='land'?to*.06:0;const ground=k==='land';if(ax==='y'&&/land|plat|yard|floor/.test(k))continue;const r=ground?.34:/glass|sky/.test(k)?.07:/plat|yard/.test(k)?.14:ax==='y'?.16:.15;
  for(let i=0;i<u.length;i+=3){const a=u[i]*3,b=u[i+1]*3,c=u[i+2]*3,x=p[a+A]-v,y=p[b+A]-v,z=p[c+A]-v;if(x>0&&y>0&&z>0||x<0&&y<0&&z<0)continue;const h=[];for(const[e,f,g,j]of[[a,b,x,y],[b,c,y,z],[c,a,z,x]])if(g<0!==j<0){const t=g/(g-j);h.push([p[e+B]+(p[f+B]-p[e+B])*t,p[e+E]+(p[f+E]-p[e+E])*t])}if(h.length===2){quad(...h[0],...h[1],r);if(ax!=='y'){if(ground)L.push([...h[0],...h[1]]);else if(k==='floor'&&Math.abs(h[0][0]-h[1][0])>.02)Q.push(h[0][0]<h[1][0]?[...h[0],...h[1]]:[...h[1],...h[0]])}}}}
 const F3=[];if(Q.length){let a=Q[0],b=Q[0];for(const s of Q){const t=[s[0],s[1],s[2],s[3]],tri=i=>{const o=[0,0,0];o[A]=v+to*.03;o[B]=i[0];o[E]=i[1];F3.push(...o)},c=[[t[0],t[1]],[t[2],t[3]],[t[2],-14],[t[0],-14]];for(const i of[0,1,2,0,2,3])tri(c[i]);if(s[0]<a[0])a=s;if(s[2]>b[2])b=s;off=to*.06;quad(...t,.3)}
  const land=x=>{let y=-5;for(const s of L)if((s[0]-x)*(s[2]-x)<=0&&Math.abs(s[0]-s[2])>1e-4)y=s[1]+(s[3]-s[1])*(x-s[0])/(s[2]-s[0]);return y};quad(a[0],a[1],a[0],Math.min(a[1],land(a[0])),.3);quad(b[2],b[3],b[2],Math.min(b[3],land(b[2])),.3)}
 fillG.setAttribute('position',new T.Float32BufferAttribute(F3,3));fillG.attributes.position.needsUpdate=true;
 cutG.setAttribute('position',new T.Float32BufferAttribute(P,3));cutG.attributes.position.needsUpdate=true}

// Two passes for the lines: thin ink where depth jumps, one heavy line around the building.
const tgt=(n,samples)=>{const t=new T.WebGLRenderTarget(4,4,{samples,type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter});t.depthTexture=new T.DepthTexture(4,4);t.depthTexture.type=T.UnsignedIntType;return t},rt=tgt(0,4),mt=(t=>{t.texture.type=T.UnsignedByteType;return t})(tgt(1,0)),fs=new T.Scene(),fc=new T.OrthographicCamera(-1,1,1,-1,0,1);
const full='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const ink=new T.ShaderMaterial({uniforms:{c:{value:rt.texture},d:{value:rt.depthTexture},m:{value:mt.texture},md:{value:mt.depthTexture},h:{value:null},p:{value:new T.Vector2()},w:{value:1},r:{value:3},apart:{value:0},soft:{value:1},far:{value:1},ink:U.ink,thin:U.thin},vertexShader:full,
 fragmentShader:`varying vec2 v;uniform sampler2D c,d,m,md,h;uniform vec2 p;uniform float w,r,apart,soft,far;uniform vec3 ink,thin;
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
if(apart<.5&&near<890.&&q<near-1.5&&(soft<.5||abs(a.a-.5)>.04))g*=0.;
float e=max(max(g.r,g.g),max(g.b,g.a));gl_FragColor=vec4(mix(o,ink,e),e>.02?near/900.:1.);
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
const siteM=layers[0].mask.clone();siteM.clippingPlanes=[P3];
const HOME=-.5976,MAIN={a:HOME,e:.56,z:74,ex:0,ty:10,cx:0,cy:0,t:10.4},S={...MAIN},G={...MAIN};let mode='whole',dirty=true,lit=true,only=-1,axis='x',pos=.5,level=0;
const ss=T.MathUtils.smoothstep,still=matchMedia('(prefers-reduced-motion:reduce)').matches||q.has('still');
// The light follows the same day as the realistic model: morning sun, warm evening, blue night with the lamps on.
const C3=x=>new T.Color(x),DAY={paper:C3(PAPER),dusk:C3('#f3dcc8'),night:C3('#0d1724'),sun:C3('#fff6ea'),low:C3('#ffad62'),moon:C3('#9cbeff'),sky:C3('#ffffff'),skyD:C3('#f5e4dc'),skyN:C3('#85abf1'),gr:C3('#dfe6de'),grN:C3('#5f7389'),ink:C3(INK),inkN:C3('#ffe9cb'),thin:C3('#07131a')},sunD=new V(),CLR=new T.Color();
function daylight(h){const s=Math.max(0,Math.min(1,(h-8)/11)),n=ss(h,17.55,20.38),w=ss(h,15.1,18.45),d=ss(h,16.1,18.5)*(1-ss(h,18.5,20.2)),f=(s-.5)*3.72+1.23;
 sunD.set(Math.sin(f)*100,26+Math.sin(s*Math.PI)*82-13*w,Math.cos(f)*100).applyAxisAngle(new V(0,1,0),-1.16).lerp(new V(-106,279,-173),ss(h,18.93,20.32)).normalize();
 sun.position.copy(sunD).multiplyScalar(300).add(sun.target.position);sun.color.copy(DAY.sun).lerp(DAY.low,w*.77).lerp(DAY.moon,n);sun.intensity=T.MathUtils.lerp(.52+.55*w,.15,n);
 sky.color.copy(DAY.sky).lerp(DAY.skyD,d*.8).lerp(DAY.skyN,n);sky.groundColor.copy(DAY.gr).lerp(DAY.grN,n);sky.intensity=T.MathUtils.lerp(.86-.06*d,.25,n);
 U.night.value=n;U.paper.value.copy(DAY.paper).lerp(DAY.dusk,d*.9).lerp(DAY.night,n);CLR.copy(U.paper.value).multiplyScalar(2);U.ink.value.copy(DAY.ink).lerp(DAY.inkN,ss(n,.35,.9));U.thin.value.copy(DAY.ink).lerp(DAY.thin,n);
 for(const[m,c]of strokes)m.color.copy(c).lerp(DAY.thin,n*.72);
 const b=document.body;b.classList.toggle('night',n>.5);b.style.setProperty('--paper',U.paper.value.getStyle());const m=Math.round(h*60);$('clock').textContent=`${(m/60|0)%12||12}:${String(m%60).padStart(2,'0')} ${m<720?'AM':'PM'}`;$('sun').value=h;$('dark').setAttribute('aria-pressed',n>.5)}
const names=[['Ticketing hall','Level with the trains'],['Dining gallery','Looks down into the hall'],['Concourse','Crosses the tracks, garden above the offices'],['Roof','Shell, glass and steel frame']];
// Height of each level in the model, where its plan is cut, and its middle when pulled apart.
const PLAN=[['Ticketing hall',.5,2.3],['Dining gallery',5.42,7.1],['Concourse',9.94,11.7],['Planted terrace',14.25,16.4]],MIDY=[3,7,12,24];
const tags=names.map(([a,b])=>{const e=document.createElement('button');e.innerHTML='<b></b><span></span>';e.firstChild.textContent=a;e.lastChild.textContent=b;$('tags').append(e);return e});
// Names follow the plans, exploded drawing and captions on the Limen Station page.
const label=(f,x,z,n,near=0)=>{const e=document.createElement('i');e.textContent=n;e.hidden=true;if(near>0)e.className='near';$('tags').append(e);return{e,x,y:PLAN[f][1]+1,z,f,near}};
const spots=[[0,6,-21,'Tickets'],[0,9.3,-1.6,'Café'],[0,19,25,'Music steps'],[0,-15,-9.4,'Elevators'],[0,28,-9.4,'Elevators'],[0,-8,-88,'Platform'],[0,-8,-59,'Platform'],[0,-8,-40,'Platform'],[0,-41,10,'Park'],[0,-50.8,78,'Pool'],[0,-3.5,17,'Stairs',1],[0,37,17,'Stairs',1],
[1,0,-27,'Dining'],[1,-15,-9.4,'Elevators'],[1,28,-9.4,'Elevators'],[1,9.3,-.5,'Planting over the café',1],[1,14,30,'Open to the hall'],[1,-3,6,'Stairs',1],[1,31,6,'Stairs',1],
[2,10,-24,'Offices'],[2,-4.4,-59,'Concourse'],[2,6,-44,'Open to the trains'],[2,16,-74.7,'Open to the trains'],[2,8,8,'Open to the hall'],[2,-15,-9.4,'Elevators'],[2,28,-9.4,'Elevators'],[2,17.5,-87.7,'Elevators',1],[2,17.4,-61.6,'Elevators',1],[2,-4,6,'Stairs',1],[2,31,6,'Stairs',1],
[3,0,-24.5,'Planted terrace'],[3,6,-50,'Concourse below'],[3,14,15,'Ticketing hall below']].map(a=>label(...a));
const touch=matchMedia('(pointer:coarse)').matches?'pinch to zoom':'scroll to zoom',small=()=>innerWidth<720,press=()=>{document.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));document.querySelectorAll('[data-x]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.x===axis));document.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.f===level));$('gapL').hidden=mode!=='apart'||only>=0;$('cutL').hidden=mode!=='section';$('floorL').hidden=mode!=='plan';$('back').hidden=only<0;document.body.dataset.m=mode;$('hint').textContent=mode==='plan'?`Drag to move, ${touch}`:`Drag to turn, ${touch}`};
const frame=()=>{const ph=small();G.cx=G.cy=0;if(mode==='section'){G.z=axis==='x'?ph?142:58:ph?64:40;G.ty=ph?14:13}else if(mode==='plan'){G.cx=ph?0:-2;G.cy=ph?-14:-17;G.z=ph?118:112;G.ty=0}else{G.z=(74+46*G.ex)*(ph?1.7-.3*G.ex:1);G.ty=(ph?10:8)+G.ex*52}dirty=lit=true};
function knife(){const on=mode==='section',pl=mode==='plan',v=pl?PLAN[level][2]:axis==='z'?66-pos*164:-34+pos*66;cutM.visible=on||pl;fillM.visible=on;U.top.value=pl&&level?PLAN[level][1]-1.1:-1e6;for(const[m,,L,o]of strokes)m.opacity=L>=0&&pl&&L<Math.min(level,2)?o*.3:o;
 if(pl){U.cut.value.set(0,1,0,v);P3.normal.set(0,-1,0);P3.constant=v;P4.normal.set(0,0,-1);P4.constant=1e4;slice('y',v)}
 else{const sg=axis==='x'?-1:1;U.cut.value.set(axis==='x'?sg:0,0,axis==='z'?1:0,on?v*sg:-1e6);P3.normal.set(axis==='x'?-sg:0,0,axis==='z'?-1:0);P3.constant=on?v*sg:1e4;P4.copy(P3);if(on)slice(axis,v)}
 dirty=lit=true}
function set(m,v){const was=mode;mode=m;only=-1;rooms.forEach(r=>r.visible=m!=='walk');G.ex=v??(m==='apart'?1:0);$('gap').value=G.ex;if(m==='section'){G.a=axis==='z'?0:-Math.PI/2;G.e=.14}else if(m==='plan'){G.a=0;G.e=1.5697}else{G.e=m==='apart'?.5:.56;if(was==='plan'||was==='section')G.a=HOME}press();frame();knife()}
function pick(i){only=i;mode='apart';G.cx=G.cy=0;G.e=q.has('top')?1.5:i===3?.62:.95;G.ex=1;G.ty=LIFT[i]+MIDY[i];G.z=(i===1?64:82)*(small()?1.35:1);press();dirty=lit=true}
const storey=f=>{level=f;press();knife()};PLAN.forEach(([n],f)=>{const b=document.createElement('button');b.dataset.f=f;b.textContent=n;b.onclick=()=>storey(f);$('floorL').append(b)});
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>set(b.dataset.m));document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{axis=b.dataset.x;$('at').value=pos=axis==='z'?.4:.5;set('section')});
$('back').onclick=()=>set('apart');tags.forEach((t,i)=>t.onclick=()=>pick(i));
$('gap').oninput=e=>{G.ex=S.ex=+e.target.value;frame()};$('at').oninput=e=>{pos=+e.target.value;knife()};
$('sun').oninput=e=>{G.t=S.t=+e.target.value;daylight(S.t);dirty=lit=true};let before=MAIN.t;$('dark').onclick=()=>{if(G.t>18.9)G.t=before;else{before=G.t;G.t=20.85}dirty=true};
let play=!still;const playing=()=>{$('play').textContent=play?'Pause':'Play';$('play').setAttribute('aria-label',play?'Pause people, trains and traffic':'Play people, trains and traffic')};$('play').onclick=()=>{play=!play;playing()};playing();
const pt=new Map();let pin=0,unit=1;const C=$('c');C.onpointerdown=e=>{C.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY])};C.onpointermove=e=>{const p=pt.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===2){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pin)zoom(pin/d);pin=d}else if(mode==='plan'){G.cx=S.cx=Math.max(-90,Math.min(90,S.cx-dx*unit));G.cy=S.cy=Math.max(-90,Math.min(90,S.cy+dy*unit));dirty=true}else{G.a-=dx*.006;G.e=Math.max(.06,Math.min(1.5,G.e+dy*.005));dirty=true}};C.onpointerup=C.onpointercancel=e=>{pt.delete(e.pointerId);pin=0};
const zoom=k=>{G.z=Math.max(9,Math.min(190,G.z*k));dirty=true};C.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.001))},{passive:false});

// What moves is drawn on its own, over the finished drawing, so the building is only redrawn when the view changes.
const page=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:false}),mv=new T.WebGLRenderTarget(4,4,{samples:4,type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter}),ms=new T.Scene(),os=new T.Scene();
const over=new T.ShaderMaterial({uniforms:{a:{value:page.texture},b:{value:mv.texture}},vertexShader:full,fragmentShader:'varying vec2 v;uniform sampler2D a,b;void main(){vec4 m=texture2D(b,v);gl_FragColor=vec4(texture2D(a,v).rgb*(1.-m.a)+m.rgb,1.);\n#include <encodings_fragment>\n}',depthTest:false});os.add(new T.Mesh(new T.PlaneGeometry(2,2),over));
const W={uZ:{value:rt.depthTexture},uPage:{value:page.texture},uP:ink.uniforms.p,uE:{value:1},uD:{value:sunD},uSun:{value:C3(0)},uS:{value:C3(0)},uG:{value:C3(0)},uM:{value:null},uT:{value:sun.shadow.matrix},uV:{value:new V()},uClip:{value:new T.Vector4(0,0,0,1)},uPaper:U.paper,uFade:U.fade,uNight:U.night};
const HEAD='uniform sampler2D uZ,uPage,uM;uniform vec2 uP;uniform float uE,uFade,uNight;uniform vec3 uD,uSun,uS,uG,uV,uPaper;uniform vec4 uClip;\n#include <packing>\n',HID='vec2 at=gl_FragCoord.xy*uP;float zz=texture2D(uZ,at).r,ed=texture2D(uPage,at).a;if(dot(vW,uClip.xyz)>uClip.w||ed<.99&&gl_FragCoord.z*899.>ed*900.+.4)discard;',
 BODY=`uniform float uCtx;varying vec3 vW,vC;varying vec4 vS;void main(){${HID}if(gl_FragCoord.z>zz+.00005)discard;vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(n,uV)<0.)n=-n;vec2 u=vS.xy/vS.w;float s=all(lessThan(abs(u-.5),vec2(.49)))?step(vS.z/vS.w-.0015,unpackRGBAToDepth(texture2D(uM,u))):1.;
 vec3 c=vC*(mix(uG,uS,.5+.5*n.y)+uSun*max(dot(n,uD),0.)*s);float l=length(vW.xz-vec2(0.,-17.));c+=vC*vec3(1.,.74,.45)*uNight*(l<88.?.34:.12);c=mix(c,uPaper,max(smoothstep(118.,205.,l),uCtx*uFade));gl_FragColor=vec4(c,1.);}`;
const mover=(o)=>new T.ShaderMaterial({side:T.DoubleSide,transparent:true,blending:T.NoBlending,...o,uniforms:{...W,uCtx:{value:0},...o.uniforms}});
const marks=(n,add,air)=>{const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);const P=new Float32Array(n*4),D=new Float32Array(n*4),p=new T.InstancedBufferAttribute(P,4),d=new T.InstancedBufferAttribute(D,4);g.setAttribute('aP',p);g.setAttribute('aD',d);g.instanceCount=n;
 const m=new T.Mesh(g,mover({depthWrite:false,depthTest:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
 vertexShader:`attribute vec4 aP,aD;varying vec3 vW;varying vec2 vQ;varying vec4 vD;varying float vA;${add?'':'uniform sampler2D uM;uniform mat4 uT;\n#include <packing>\n'}void main(){vD=aD;${add?'vA=1.;vQ=position.xy;vW=aP.xyz+'+(air?'(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*vQ.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*vQ.y)':'vec3(vQ.x,0.,vQ.y)')+'*aP.w;':`vec4 s=uT*vec4(aP.xyz+vec3(0.,.25,0.),1.);vA=aP.w*(aD.z<2.7?mix(.25,1.,step(s.z/s.w-.002,unpackRGBAToDepth(texture2D(uM,s.xy/s.w)))):1.);vQ=vec2(mix(-aD.w,aD.z+aD.w,position.x*.5+.5),position.y*aD.w);vW=aP.xyz+vec3(aD.x*vQ.x-aD.y*vQ.y,0.,aD.y*vQ.x+aD.x*vQ.y);`}gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
 fragmentShader:HEAD+`varying vec3 vW;varying vec2 vQ;varying vec4 vD;varying float vA;void main(){${HID}${air?'if(gl_FragCoord.z>zz+.0022)discard;':'if(abs(gl_FragCoord.z-zz)*899.*uE>.3)discard;'}float fd=1.-max(smoothstep(118.,205.,length(vW.xz-vec2(0.,-17.))),uFade);${add?'float d=max(0.,1.-dot(vQ,vQ));gl_FragColor=vec4('+(air?'vec3(1.,.74,.4)*(d*d*d*.55+smoothstep(.86,.97,d)*.9)':'vD.rgb*d*d')+'*uNight*fd,0.);':'float d=length(vec2(vQ.x-clamp(vQ.x,0.,vD.z),vQ.y));float a=(1.-smoothstep(vD.w*.45,vD.w,d))*vA*fd;gl_FragColor=vec4(vec3(.05,.03,.08)*a,a);'}}`}));m.frustumCulled=false;m.renderOrder=add?2:1;ms.add(m);return{P,D,p,d,m}};

// The moving layer over the finished drawing; before the people are there it holds only the glow of the lamps.
function paste(){const go=only<0,pl=mode==='plan';halo.m.visible=U.night.value>.01&&mode!=='walk'&&show<0;if(halo.m.visible){glows.slice(0,600).forEach(([x,y,z,L,r],i)=>{halo.P.set([x,y+(L>0?S.ex*LIFT[L]:0),z,(L<0?go:go||L===only)&&!(pl&&L>=0&&y>PLAN[level][2])?r:0],i*4)});halo.p.needsUpdate=true}
 W.uE.value=Math.max(.05,Math.sin(S.e));W.uSun.value.copy(sun.color).multiplyScalar(sun.intensity);W.uS.value.copy(sky.color).multiplyScalar(sky.intensity);W.uG.value.copy(sky.groundColor).multiplyScalar(sky.intensity);W.uM.value=sun.shadow.map.texture;W.uV.value.copy(cam.position).sub(v3.set(0,S.ty,TZ)).normalize();mode==='section'?W.uClip.value.copy(U.cut.value):W.uClip.value.set(0,0,0,1);
 R.setClearColor(0,0);R.setRenderTarget(mv);R.render(ms,cam);R.setRenderTarget(null);R.render(os,fc)}
let move=null,born=1;const uBorn={value:1};const halo=marks(600,true,true);
async function populate(){await pause();const F=window.life,crowd=await unzip(bytes(F.packed));
const FK=F.folk,PE=F.people,IW=1024,tot=FK.reduce((a,f)=>{f.off=a;return a+f.n*f.f},0),ih=Math.ceil(tot/IW),quad4=new Int16Array(IW*ih*4);for(const f of FK){const a=new Int16Array(crowd,f.p[0],f.p[1]/2);for(let i=0;i<f.n*f.f;i++)for(let j=0;j<3;j++)quad4[(f.off+i)*4+j]=a[i*3+j]}
const poses=new T.DataTexture(quad4,IW,ih,T.RGBAIntegerFormat,T.ShortType);poses.internalFormat='RGBA16I';poses.unpackAlignment=1;poses.needsUpdate=true;
const act=new Float32Array(PE.length*8),actT=new T.DataTexture(act,PE.length,2,T.RGBAFormat,T.FloatType);
// Limen's people wear the colors of Evan's drawings: coral, deep green, sage and stone.
const WEAR=['#cf5c36','#2f5a4b','#8fb3a1','#b9b3a4'].map(C3);
{let nv=0,ni=0;for(const e of PE){nv+=FK[e.a].n;ni+=FK[e.a].i}const who=new Float32Array(nv*2),ix=new Uint32Array(ni),cols=new Float32Array(nv*3);let v=0,t=0;PE.forEach((e,a)=>{const f=FK[e.a],X=new Uint16Array(crowd,f.x[0],f.i),c=new Uint8Array(crowd,f.c[0],f.n*3),w=WEAR[e.t];for(let i=0;i<f.i;i++)ix[t++]=X[i]+v;for(let j=0;j<f.n;j++,v++){who[v*2]=a;who[v*2+1]=j;const r=c[j*3]/255,g=c[j*3+1]/255,b=c[j*3+2]/255,l=.55+.75*(r*.3+g*.6+b*.1),skinny=r>g*1.12&&g>b*1.05&&r>.35?.25:.82;cols[v*3]=r**2.2*(1-skinny)+w.r*l*skinny;cols[v*3+1]=g**2.2*(1-skinny)+w.g*l*skinny;cols[v*3+2]=b**2.2*(1-skinny)+w.b*l*skinny}});
 const g=new T.BufferGeometry();g.setAttribute('who',new T.BufferAttribute(who,2));g.setAttribute('tint',new T.BufferAttribute(cols,3));g.setIndex(new T.BufferAttribute(ix,1));
 const m=new T.Mesh(g,mover({uniforms:{uF:{value:poses},uA:{value:actT},uBorn},vertexShader:`precision highp isampler2D;uniform isampler2D uF;uniform sampler2D uA;uniform mat4 uT;uniform float uBorn;attribute vec2 who;attribute vec3 tint;varying vec3 vW,vC;varying vec4 vS;
 vec3 at(int i){return vec3(texelFetch(uF,ivec2(i%${IW},i/${IW}),0).xyz)/2000.;}
 void main(){int a=int(who.x+.5),k=int(who.y+.5);vec4 p=texelFetch(uA,ivec2(a,0),0),m=texelFetch(uA,ivec2(a,1),0);vC=tint;if(m.w<.5){gl_Position=vec4(2.,2.,2.,1.);return;}vec3 l=mix(at(int(m.x)+k),at(int(m.y)+k),m.z);l.y*=uBorn;float c=cos(p.w),s=sin(p.w);vW=p.xyz+vec3(l.x*c+l.z*s,l.y,l.z*c-l.x*s);vS=uT*vec4(vW,1.);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:HEAD+BODY}));m.frustumCulled=false;m.renderOrder=3;ms.add(m);
 for(const e of PE)if(e.n){e.c=[0];for(let i=1;i<e.n.length;i++)e.c.push(e.c[i-1]+Math.hypot(...e.n[i].map((x,j)=>x-e.n[i-1][j])))}}
// Cars keep to the original's streets, trains to its tracks and timetable.
const ctxOn={uCtx:{value:1}},moveV='uniform mat4 uT;attribute vec3 color;varying vec3 vW,vC;varying vec4 vS;void main(){mat4 im=mat4(1.);vec3 tc=vec3(1.);\n#ifdef USE_INSTANCING\nim=instanceMatrix;\n#endif\n#ifdef USE_INSTANCING_COLOR\ntc=instanceColor;\n#endif\nvW=(modelMatrix*im*vec4(position,1.)).xyz;vC=color*tc;vS=uT*vec4(vW,1.);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}';
const kinds=Object.keys(autos),fleet={},cars=F.cars.map(([r,off,g,c],i)=>{const k=kinds[i%kinds.length],o={r:F.routes[r],off,g,k,col:C3(c).lerp(C3('#f3f1e8'),.35)};(fleet[k]??=[]).push(o);o.n=fleet[k].length-1;return o});for(const r of F.routes){r.c=[0];for(let i=1;i<r.q.length;i++)r.c.push(r.c[i-1]+Math.hypot(...r.q[i].map((x,j)=>x-r.q[i-1][j])))}
const wheels=new T.Group();ms.add(wheels);for(const k in fleet){const m=new T.InstancedMesh(autos[k],mover({uniforms:ctxOn,vertexShader:moveV,fragmentShader:HEAD+BODY}),fleet[k].length);fleet[k].forEach((c,i)=>m.setColorAt(i,c.col));m.frustumCulled=false;m.renderOrder=3;fleet[k].m=m;wheels.add(m)}
const trains=[0,1].map(()=>{const m=new T.Mesh(trainG,mover({uniforms:ctxOn,vertexShader:moveV.replace('uniform mat4 uT;','uniform mat4 uT;uniform float uNight;').replace('vC=color*tc;','vC=color*tc;if(vC.b<.06&&vC.g<.03)vC=mix(vC,vec3(3.2,2.4,1.45),uNight);'),fragmentShader:HEAD+BODY}));m.frustumCulled=false;m.renderOrder=3;wheels.add(m);return m});
const run=(r,s)=>{r=(r%54+54)%54;return r<20?(s?264:-365)*(1-r/20)**1.4:r<30?0:(s?-365:264)*((r-30)/24)**1.4};
const along=(Q,K,d,out)=>{let a=0,b=K.length-1;while(b-a>1){const m=a+b>>1;K[m]<=d?a=m:b=m}const t=Math.max(0,Math.min(1,(d-K[a])/(K[b]-K[a]||1)));for(let j=0;j<3;j++)out[j]=Q[a][j]+(Q[b][j]-Q[a][j])*t;out[3]=Math.atan2(Q[b][0]-Q[a][0],Q[b][2]-Q[a][2]);return out};
const shade=marks(PE.length+cars.length),pool=marks(cars.length,true),mt4=new T.Matrix4(),o4=[0,0,0,0],o5=[0,0,0,0];
move=function(x){const ex=S.ex,pl=mode==='plan',hi=PLAN[level][2]-.1,walk=mode==='walk',hl=Math.hypot(sunD.x,sunD.z),f0=-sunD.x/hl,f1=-sunD.z/hl,cast=Math.min(3,1.6*hl/sunD.y),dark=T.MathUtils.lerp(.3,.16,U.night.value);
 const seen=(L,y)=>(only<0||L===only)&&!(pl&&L>=0&&y>hi)&&!(walk&&L>0),rise=L=>L>0?ex*LIFT[L]:0;
 PE.forEach((e,i)=>{const f=FK[e.a];let[px,py,pz]=e.p,h=e.h,a=0,b=0,w=0;if(e.n){const s=e.c[e.c.length-1],d=(e.o*s+x*e.v)%(2*s),back=d>s,u=back?2*s-d:d;along(e.n,e.c,u,o4);px=o4[0];py=o4[1];pz=o4[2];along(e.n,e.c,Math.min(s,u+.7),o5);along(e.n,e.c,Math.max(0,u-.7),o4);h=Math.atan2(o5[0]-o4[0],o5[2]-o4[2])+(back?Math.PI:0);const B=x*e.v/1.33+e.o*9,k=((B%1)+1)%1*f.f;a=k|0;b=(a+1)%f.f;w=k-a}
  else if(f.f>1){const t=(x/.9+i*.37)%(2*f.f-2),k=t<f.f-1?t:2*f.f-2-t;a=Math.min(f.f-2,k|0);b=a+1;w=ss(k-a,0,1)}
  const on=+(seen(e.L,py)&&!(e.x&&(ex>.02||only>=0))),y=py+rise(e.L),o=i*4,o2=(PE.length+i)*4;act.set([px,y,pz,h],o);act.set([f.off+a*f.n,f.off+b*f.n,w,on],o2);shade.P.set([px,y+.05,pz,on*dark],o);shade.D.set([f0,f1,f.f===3?.4:cast,.32],o)});
 actT.needsUpdate=true;const go=only<0;wheels.visible=go;cars.forEach((c,i)=>{const L=c.r.L,z=c.g,M=((c.off+x*z)%L+L)%L;along(c.r.q,c.r.c,M,o4);const h=o4[3]+(z<0?Math.PI:0),dx=Math.sin(h),dz=Math.cos(h),on=go&&M>2.4&&M<L-2.4;mt4.makeRotationY(h).scale(v3.set(1,Math.max(.01,born),1)).setPosition(o4[0],on?o4[1]:-900,o4[2]);fleet[c.k].m.setMatrixAt(c.n,mt4);const o=(PE.length+i)*4;shade.P.set([o4[0]-dx*1.35+f0*.35,o4[1]+.05,o4[2]-dz*1.35+f1*.35,on?dark*1.25:0],o);shade.D.set([dx,dz,2.7,1.45],o);const l=i*4;pool.P.set([o4[0]+dx*6,o4[1]+.05,o4[2]+dz*6,on?4.4:0],l);pool.D.set([.42,.38,.29,0],l)});
 for(const k in fleet)fleet[k].m.instanceMatrix.needsUpdate=true;
 const x1=run(x+12.85,false),x2=run(x+9.8,true);trains[0].position.set(x1+32.5,1.36,-50.92+.00116*x1);trains[0].rotation.y=-.00116;trains[1].position.set(x2-32.5,1.36,-66.04+.00116*x2);trains[1].rotation.y=Math.PI-.00116;uBorn.value=born;
 shade.p.needsUpdate=shade.d.needsUpdate=true;pool.m.visible=U.night.value>.01;
 if(pool.m.visible){pool.p.needsUpdate=pool.d.needsUpdate=true}
 paste(mode)}}

function size(){const r=Math.max(1.5,Math.min(devicePixelRatio||1,2));R.setPixelRatio(r);R.setSize(innerWidth,innerHeight,false);const w=innerWidth*r|0,h=innerHeight*r|0;for(const t of[rt,mt,page,mv])t.setSize(w,h);const lw=Math.ceil(innerWidth/STEP),lh=Math.ceil(innerHeight/STEP);lt.setSize(lw,lh);px=new Uint8Array(lw*lh*4);fill=new Uint8Array(lw*lh*4);stack=new Int32Array(lw*lh);holes&&holes.dispose();holes=new T.DataTexture(fill,lw,lh);holes.magFilter=holes.minFilter=T.LinearFilter;ink.uniforms.h.value=holes;lm.uniforms.s.value=STEP*r;ink.uniforms.p.value.set(1/w,1/h);ink.uniforms.r.value=(small()?2.6:4.4)*r;dirty=true}addEventListener('resize',()=>{size();frame()});size();
const v3=new V();
function draw(){const a=innerWidth/innerHeight,h=S.z/Math.max(.0001,Math.min(1,a*.95))*(a<1?.62:1),pl=mode==='plan',view=k=>{Object.assign(cam,{left:S.cx-h*a*k,right:S.cx+h*a*k,top:S.cy+h*k,bottom:S.cy-h*k});cam.updateProjectionMatrix()};unit=2*h/innerHeight;view(1);cam.position.set(Math.sin(S.a)*Math.cos(S.e)*440,S.ty+Math.sin(S.e)*440,TZ+Math.cos(S.a)*Math.cos(S.e)*440);cam.lookAt(0,S.ty,TZ);cam.updateMatrixWorld();
 layers.forEach((L,i)=>{L.g.position.y=S.ex*LIFT[i];L.g.visible=pl?i<=Math.min(level,2)||i===3:only<0||only===i});U.fade.value=pl?.35:Math.min(1,S.ex*1.6)*.45;around.visible=only<0;if(canopy)canopy.visible=!pl;
 if(lit){R.shadowMap.needsUpdate=true;lit=false}
 R.setClearColor(CLR,.5);R.setRenderTarget(rt);R.render(sc,cam);
 cam.layers.set(1);R.setClearColor(0,0);const ap=S.ex>.03||only>=0;ink.uniforms.apart.value=+ap;ink.uniforms.soft.value=mode==='section'?0:ss(S.e,.24,.38);siteM.uniforms.k.value.set(+ap,+!ap,+!ap,0);siteM.depthTest=!ap;layers.forEach((L,i)=>{L.mask.uniforms.k.value.set(+(!ap||i===0),+(ap&&i===1),+(!ap||i===2),+(ap&&i===3));L.mask.depthTest=!ap});for(const e of solids)e[0].material=e[3]?siteM:e[2];const wide=Math.max(1,(96+Math.abs(S.cx))/(h*a),(80+S.ex*64+Math.abs(S.cy))/h);ink.uniforms.far.value=wide;R.setRenderTarget(mt);
 if(wide>1){view(wide);R.render(sc,cam);plug(ap?N:3);view(1);R.setRenderTarget(mt)}
 R.render(sc,cam);for(const e of solids){e[0].material=e[1]}cam.layers.set(0);
 if(wide===1)plug(ap?N:3);R.setRenderTarget(page);R.render(fs,fc);
 const on=S.ex>.3&&mode==='apart';let P='';const ph=small();tags.forEach((t,i)=>{const me=on&&(only<0||only===i);v3.set(0,MIDY[i]+S.ex*LIFT[i],TZ).project(cam);const y=(.5-v3.y/2)*innerHeight,w=78*innerHeight/(2*h),x0=innerWidth/2+w*.9,x=ph?innerWidth-122:Math.min(innerWidth-240,innerWidth/2+w*1.32);t.style.transform=only===i&&me?`translate(${ph?18:32}px,${ph?142:118}px)`:`translate(${x}px,${y-20}px)`;t.style.opacity=me?1:0;t.style.visibility=me?'visible':'hidden';if(me&&!ph&&only<0)P+=`<path d="M${x-10} ${y-9}H${Math.min(x0,x-34)}"/><circle cx="${Math.min(x0,x-34)}" cy="${y-9}" r="2"/>`});$('lead').innerHTML=P;
 const box=[];spots.forEach(({e,x,y,z,f,near})=>{e.hidden=!(pl&&f===level&&(!near||unit<(ph?.17:.13)));if(e.hidden)return;v3.set(x,y,z).project(cam);e.style.transform=`translate(${(.5+v3.x/2)*innerWidth}px,${(.5-v3.y/2)*innerHeight}px) translate(-50%,-50%)`})}
let clock=+(q.get('clock')||109),last=0,away=false;
// The Realistic switch. That model is its own page in a frame, fetched only when someone asks for it; only one of the two draws at a time.
const sw=$('swap'),tall=()=>{const a=innerWidth/innerHeight;return 2*S.z/Math.max(.0001,Math.min(1,a*.95))*(a<1?.62:1)};let frameEl=null,ready=false,want=false,met=false;
const say=t=>{$('wait').textContent=t||'';sw.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.w==='real')===want))};
const post=m=>frameEl.contentWindow.postMessage({limen:m},location.origin==='null'?'*':location.origin);
// Same spot, turn, tilt and size in both: the drawing slides its window sideways, the realistic model moves the point it looks at.
const hand=()=>{const lift=mode==='apart',ca=Math.cos(S.a),sa=Math.sin(S.a),ce=Math.cos(S.e),se=Math.sin(S.e),pl=mode==='plan',w=small()?126:74;return{view:{x:ca*S.cx-sa*se*S.cy,y:(lift?small()?10:8:S.ty)+ce*S.cy,z:TZ-sa*S.cx-ca*se*S.cy,a:S.a,e:S.e,s:lift?tall()*w/Math.max(w,S.z):tall()},time:S.t,clock,play,plan:pl,cut:pl?PLAN[level][2]:null}};
function back(o){const v=o.view,ca=Math.cos(v.a),sa=Math.sin(v.a),ce=Math.cos(v.e),se=Math.sin(v.e),z=v.z-TZ;if(o.cut!==null&&o.plan){level=0;PLAN.forEach((p,i)=>{if(p[1]<=o.cut)level=i});if(mode!=='plan')set('plan')}else if(mode==='plan'||mode==='section'&&Math.abs(v.a-S.a)+Math.abs(v.e-S.e)>.02)set('whole');press();knife();
 if(mode!=='apart'){const ty=mode==='plan'?0:mode==='section'?G.ty:small()?10:8,g={a:v.a,e:Math.min(1.5697,v.e),z:S.z*v.s/tall(),cx:ca*v.x-sa*z,cy:-sa*se*v.x+ce*(v.y-ty)-ca*se*z,ty,ex:0};Object.assign(S,g);Object.assign(G,g)}else{S.a=G.a=v.a;S.e=G.e=Math.min(1.5,v.e)}
 S.t=G.t=o.time;daylight(o.time);clock=o.clock;play=o.play;playing();dirty=lit=true}
addEventListener('message',e=>{if(!frameEl||e.source!==frameEl.contentWindow||!e.data)return;const m=e.data.limen;if(!m)return;
 if(m.hello)met=true;
 if(m.ready){ready=true;post(want?{show:hand()}:{rest:true})}
 if(m.failed){want=false;say('The realistic model could not start here.');frameEl.remove();frameEl=null}
 if(m.shown&&want){away=true;say();frameEl.classList.add('on');document.body.classList.add('real')}
 if(m.state&&!want&&away){back(m.state);away=false;requestAnimationFrame(()=>requestAnimationFrame(()=>{frameEl.classList.remove('on');document.body.classList.remove('real')}))}});
function swap(real){if(want===real)return;want=real;if(!real){say();if(away)post({hide:true});return}
 if(ready){say();post({show:hand()});return}
 say('Loading the realistic model…');if(frameEl)return;met=false;const f=frameEl=document.createElement('iframe');f.id='real';f.title='Limen Station, realistic model';f.allow='fullscreen';f.allowFullscreen=true;f.src='realistic.html?embedded=1&drawn=1';f.onload=()=>setTimeout(()=>{if(met||frameEl!==f)return;f.remove();frameEl=null;want=false;say('The realistic model could not load here.')},2500);$('c').after(f)}
sw.querySelectorAll('button').forEach(b=>b.onclick=()=>swap(b.dataset.w==='real'));
// The arrival follows how the station is built: ground and tracks rise, the hall floor is there, then dining and concourse drop in, then the steel, the shell and the glass. Planting and furniture grow once it stands; people, cars and trains come last.
const FALL=.7,HOP=.24,DONE=3+FALL+HOP,GROW=1;let show=still||q.has('m')||q.has('f')||q.has('only')?-1:0,grown=-1,filled=false,furnished=false,since=0,odd=0;
const out3=x=>1-(1-Math.max(0,Math.min(1,x)))**3,half=()=>{const a=innerWidth/innerHeight;return S.z/Math.max(.0001,Math.min(1,a*.95))*(a<1?.62:1)};
function arrive(t){around.scale.y=Math.max(.03,out3((t-.1)/1));
 for(const b of pieces){const u=b.w==='plot'?9:(t-b.t)/FALL,top=(half()+Math.sin(S.e)*96)/Math.cos(S.e)+S.ty-(b.L===3?4:0);b.g.visible=u>0;b.g.position.y=u<1?top*(1-Math.max(0,u)**2):u<1+HOP/FALL?.9*Math.sin((u-1)*FALL/HOP*Math.PI):0}}
function sprout(t){things.forEach((g,f)=>{const e=Math.max(.0015,out3((t-f*.08)/.55));g.scale.y=e;g.position.y=[.5,5.42,9.94,20][f]*(1-e);g.visible=e>.002});const e=Math.max(.0015,out3(t/.8));grove.scale.y=e;grove.position.y=-2*(1-e);grove.visible=t>0}
const ui=on=>document.body.classList.toggle('arriving',!on);
function settle(){if(show<0)return;show=-1;arrive(99);ui(true);dirty=lit=true}
const skip=()=>{settle();if(grown>=0){grown=-1;sprout(99);dirty=lit=true}};for(const e of['pointerdown','wheel','keydown'])addEventListener(e,skip,{capture:true,passive:true});
async function furnish(){await later;const L=window.life.leaves;[leafA,leafB]=await Promise.all([tex(L[2]),tex(L[3])]);const n=solids.length,r=rooms.length;await build(window.growth,true);if(mode==='walk')rooms.slice(r).forEach(o=>o.visible=false);lightmap()}
function loop(now){if(away){last=now;requestAnimationFrame(loop);return}const dt=Math.min(show>=0||grown>=0?.05:.1,(now-last)/1e3||0),hold=window.arrival.hold;last=now;let m=0;
 if(show>=0){if(!hold)show+=dt;since||=now;if(!hold&&(show>=DONE||now-since>7000))settle();else if(!hold||loop.was!==show){loop.was=show;arrive(show);dirty=true;lit=hold||(odd^=1)>0}}
 else if(grown>=0){if(!hold)grown+=dt;if(!hold&&(grown>GROW||now-since>2500))grown=-1;if(!hold||loop.was!==grown){loop.was=grown;sprout(grown<0?99:grown);dirty=lit=true}}
 else if(furnished&&!filled){filled=true;grown=0;since=now;sprout(0);dirty=lit=true}
 else if(filled&&!move&&!loop.asked){loop.asked=true;populate().then(()=>{born=0;dirty=true;window.ready=true}).catch(e=>console.error(e))}
 if(born<1)born=Math.min(1,born+dt/1.1);for(const k in S){const d=G[k]-S[k];if(Math.abs(d)>1e-3){S[k]+=still?d:d*(1-Math.exp(-dt*9));m=1;if(k==='ex')lit=true;if(k==='t'){daylight(S.t);lit=true}}else S[k]=G[k]}const re=m||dirty;if(re){dirty=false;draw()}if(play&&move)clock+=dt;if(move){if(re||play||born<1)move(clock)}else if(re)paste();requestAnimationFrame(loop)}
$('bar').hidden=$('day').hidden=sw.hidden=false;if(q.has('x'))axis=q.get('x');if(q.has('at'))pos=+q.get('at');if(q.has('f'))level=+q.get('f')-1;if(q.has('t'))G.t=S.t=+q.get('t');$('at').value=pos;daylight(S.t);set(q.get('m')||'whole');if(q.has('only'))pick(+q.get('only'));for(const k of['a','e','z','cx','cy'])if(q.has(k))G[k]=+q.get(k);if(still||show>=0)Object.assign(S,G);
lightmap();const open=()=>{$('msg').remove();$('c').classList.add('on');$('plot').classList.add('off');setTimeout(()=>$('plot').remove(),700)};
window.arrival={hold:q.has('hold'),DONE,get at(){return show},get grown(){return grown},get planted(){return furnished},go(t){show=t},grow(t){show=-1;arrive(99);grown=t}};
if(still)document.body.classList.add('now');if(show<0){await furnish();await populate();window.step(1);open();ui(true);window.ready=true}
else{window.step(1);// one unseen picture of everything, so the first floor doesn't wait for the graphics card
 draw();paste();sprout(-1);arrive(0);draw();paste();await new Promise(r=>setTimeout(r,120));open();furnish().then(()=>{furnished=true}).catch(e=>console.error(e))}
requestAnimationFrame(loop);
})().catch(e=>{const m=document.getElementById('msg');if(m)m.textContent='Opening the realistic model…';console.error(e);if(m)location.replace('realistic.html'+location.search)});
