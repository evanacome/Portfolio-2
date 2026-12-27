// Prepares a page's materials while its loading screen plays.
// A scene normally asks the graphics card to translate its shaders one after another and waits for each.
// Here the whole list is translated side by side first, and the scene is handed the finished programs.
// A program is only handed over when its source text is identical, so the picture cannot change.
window.prepareMaterials=async(url,limit=20000)=>{
  if(!window.DecompressionStream||!window.WebGL2RenderingContext)return 0;
  const reply=await fetch(url);
  if(!reply.ok)return 0;
  const list=await new Response(reply.body.pipeThrough(new DecompressionStream("gzip"))).json();
  for(let i=0;!document.getElementById(list.id);i++){if(i>400)return 0;await new Promise(go=>setTimeout(go,25))}
  const probe=document.createElement("canvas").getContext("webgl2");
  if(!probe?.getExtension("KHR_parallel_shader_compile"))return 0;
  probe.getExtension("WEBGL_lose_context")?.loseContext();
  const gl=document.getElementById(list.id).getContext("webgl2",list.a||undefined);
  if(!gl)return 0;
  for(const name of list.ex)gl.getExtension(name);
  const done=gl.getExtension("KHR_parallel_shader_compile").COMPLETION_STATUS_KHR;
  const G=WebGL2RenderingContext.prototype,text=list.src.map(rows=>rows.map(n=>list.lines[n]).join("\n"));
  const shaders=new Map(),shelf=new Map(),began=performance.now();
  const shader=(n,type)=>{
    if(!shaders.has(n)){const s=gl.createShader(type);gl.shaderSource(s,text[n]);gl.compileShader(s);shaders.set(n,s)}
    return shaders.get(n);
  };
  const names=binds=>binds.map(([at,name])=>at+name).join();
  const all=list.progs.map(([v,f,binds])=>{
    const p=gl.createProgram();
    gl.attachShader(p,shader(v,gl.VERTEX_SHADER));gl.attachShader(p,shader(f,gl.FRAGMENT_SHADER));
    for(const [at,name] of binds)gl.bindAttribLocation(p,at,name);
    gl.linkProgram(p);
    const key=text[v]+"\0"+text[f]+"\0"+names(binds);
    if(!shelf.has(key))shelf.set(key,[]);
    shelf.get(key).push(p);
    return p;
  });
  gl.flush();
  let left=all;
  while(left.length&&performance.now()-began<limit){
    await new Promise(go=>setTimeout(go,16));
    left=left.filter(p=>!gl.getProgramParameter(p,done));
  }
  // From here the scene's own requests are answered from the shelf.
  const source=new WeakMap(),kind=new WeakMap(),parts=new WeakMap(),twin=new WeakMap(),late=new WeakSet();
  const own=(name,use)=>{const old=G[name];gl[name]=function(...a){return use(old,a)}};
  const of=p=>{let r=parts.get(p);if(!r)parts.set(p,r={shaders:[],binds:[]});return r};
  own("createShader",(old,a)=>{const s=old.apply(gl,a);if(s)kind.set(s,a[0]);return s});
  own("shaderSource",(old,a)=>{source.set(a[0],a[1]);old.apply(gl,a)});
  own("compileShader",(old,a)=>{late.add(a[0])});
  const wake=s=>{if(late.has(s)){late.delete(s);G.compileShader.call(gl,s)}};
  own("getShaderParameter",(old,a)=>{wake(a[0]);return old.apply(gl,a)});
  own("attachShader",(old,a)=>{of(a[0]).shaders.push(a[1]);old.apply(gl,a)});
  own("bindAttribLocation",(old,a)=>{of(a[0]).binds.push([a[1],a[2]]);old.apply(gl,a)});
  let used=0,missed=0;
  own("linkProgram",(old,a)=>{
    const p=a[0],{shaders:s,binds}=of(p),v=s.find(x=>kind.get(x)===gl.VERTEX_SHADER),f=s.find(x=>kind.get(x)===gl.FRAGMENT_SHADER);
    const ready=shelf.get(source.get(v)+"\0"+source.get(f)+"\0"+names(binds))?.pop();
    if(ready){twin.set(p,ready);used++;return}
    missed++;s.forEach(wake);old.apply(gl,a);
  });
  // Every later call about that program goes to its finished twin.
  for(const name of ["useProgram","getProgramParameter","getProgramInfoLog","getActiveUniform","getActiveAttrib","getUniformLocation","getAttribLocation","getUniform","getUniformIndices","getActiveUniforms","getUniformBlockIndex","getActiveUniformBlockParameter","getActiveUniformBlockName","uniformBlockBinding","getFragDataLocation","validateProgram"]){
    own(name,(old,a)=>{const t=a[0]&&twin.get(a[0]);if(t)a[0]=t;return old.apply(gl,a)});
  }
  own("deleteProgram",(old,a)=>{const t=a[0]&&twin.get(a[0]);if(t)old.call(gl,t);old.apply(gl,a)});
  window.materialReport=()=>({took:Math.round(took),used,missed,spare:[...shelf.values()].reduce((n,x)=>n+x.length,0),unfinished:left.length});
  const took=performance.now()-began;
  return all.length-left.length;
};
