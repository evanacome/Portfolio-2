// The loading screen of every 3D model and walkthrough. It runs before the page's own scripts:
// the project assembles on a turning axon until the real thing is ready, then hands over.
(() => {
  const script=document.currentScript,{model,title,kind="model"}=script.dataset;
  const base=new URL("arrive/",script.src).href,walk=kind==="walk",version="?v=2";
  // The line that fills takes the project's color, the same one its controls use.
  const color={"sana-nova":"#03808a","wave-station":"#2f7d4c",velare:"#7c1f3f",catasta:"#d12a50",paramorphic:"#4a4fb3","water-cherry":"#4a6b8a"}[model]||"#141413";
  // The site's own font, so the title is light on every computer.
  try{const face=new FontFace("Inter Site","url("+new URL("assets/fonts/inter-4.woff2",script.src).href+")",{weight:"100 900",display:"swap"});document.fonts.add(face);face.load().catch(()=>{})}catch{}
  const host=document.createElement("div");
  host.id="model-loading";
  const root=host.attachShadow({mode:"open"});
  const pan=model==="paramorphic"?"Right-drag":"Shift + drag";
  const mouse=walk?["WASD to walk","Drag to look"]:["Drag to orbit","Scroll to zoom",pan+" to pan"];
  const touch=walk?["Pad to walk","Drag to look"]:["Drag to orbit","Pinch to zoom","Two fingers to pan"];
  const keys=(names,list)=>`<span class="${names}">${list.map(text=>`<span>${text}</span>`).join("")}</span>`;
  root.innerHTML=`
    <style>
      :host {all:initial;position:fixed;inset:0;z-index:2147483646;display:block;overflow:hidden;
        background:#fff;color:#141413;cursor:default;isolation:isolate;opacity:1;
        font:400 14px/1.35 "Inter Site","Helvetica Neue",HelveticaNeue,Helvetica,Arial,sans-serif;letter-spacing:-.01em;
        -webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%;transition:opacity .95s cubic-bezier(.4,0,.3,1)}
      :host([data-leaving]) {opacity:0;pointer-events:none}
      * {box-sizing:border-box}
      canvas {position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .5s}
      canvas.on {opacity:1}
      header {font-size:14px;position:absolute;left:max(28px,env(safe-area-inset-left));top:max(24px,env(safe-area-inset-top))}
      h1 {font:inherit;font-size:clamp(34px,3.5vw,60px);font-weight:250;line-height:1.05;letter-spacing:-.034em;margin:0 0 8px}
      .wait {display:block;margin-top:2px}
      .wait i {font-style:normal;animation:wait 1.5s infinite}
      .wait i:nth-child(2) {animation-delay:.2s}
      .wait i:nth-child(3) {animation-delay:.4s}
      @keyframes wait {0%,70%,100%{opacity:1}35%{opacity:.15}}
      footer {color:#4c4c48}
      footer {position:absolute;left:28px;right:28px;bottom:max(26px,env(safe-area-inset-bottom));display:grid;gap:12px}
      .row {display:flex;justify-content:space-between;align-items:end;gap:20px;min-height:44px}
      .mouse,.touch {display:flex;flex-wrap:wrap;gap:4px 20px;padding-bottom:4px}
      .touch {display:none}
      @media (pointer:coarse),(hover:none) {.mouse{display:none}.touch{display:flex}}
      .track {height:1px;background:#e2e2de;overflow:hidden}
      .track i {display:block;height:100%;background:${color};transform:scaleX(0);transform-origin:0 0}
      button {font:inherit;letter-spacing:inherit;color:#141413;background:none;border:0;margin:0 -10px 0 0;padding:0 10px;height:44px;cursor:pointer;opacity:0;visibility:hidden;transition:opacity .3s}
      :host([data-ready]) button {opacity:1;visibility:visible}
      button:hover,button:focus-visible {text-decoration:underline;text-underline-offset:4px}
      .say {position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
      @media (max-width:600px) {header{left:20px;top:max(20px,env(safe-area-inset-top))}footer{left:20px;right:20px;font-size:14px}}
      @media (max-height:360px) {.mouse,.touch{display:none}}
      @media (prefers-reduced-motion:reduce) {.wait i{animation:none}:host{transition-duration:.2s}}
    </style>
    <canvas aria-hidden="true"></canvas>
    <header><h1></h1><span class="wait">Loading ${walk?"walkthrough":"3D model"}<i>.</i><i>.</i><i>.</i></span></header>
    <footer><div class="row">${keys("mouse",mouse)}${keys("touch",touch)}<button type="button">Skip</button></div><div class="track" aria-hidden="true"><i></i></div></footer>
    <p class="say" role="status">Loading ${walk?"walkthrough":"3D model"}</p>`;
  const find=q=>root.querySelector(q),line=find(".track i"),canvas=find("canvas");
  find("h1").textContent=title;
  document.body.append(host);

  const still=matchMedia("(prefers-reduced-motion: reduce)").matches,began=performance.now();
  let seen=false;
  try{seen=sessionStorage.getItem("arrive-"+model)==="1";sessionStorage.setItem("arrive-"+model,"1")}catch{}
  // The full build plays once per visit. After that the same project comes together faster.
  const speed=seen?2.1:1;
  let teller=null,playing=false,failed=false,ready=false,gone=false,timer,worker=null,run=null;
  const tell=message=>{if(teller)teller(message)};
  const size=()=>({w:innerWidth,h:innerHeight});
  function heard(message){
    if(message.type==="start"){playing=true;canvas.className="on"}
    if(message.type==="leave")dismiss();
    if(message.type==="fail"){failed=true;canvas.remove();if(ready)dismiss()}
  }
  const plan={name:model,kind,still,speed,dpr:devicePixelRatio||1,url:base+model+".bin"+version,...size()};
  if(!window.DecompressionStream)heard({type:"fail"});
  else if(canvas.transferControlToOffscreen&&window.Worker){
    try{
      worker=new Worker(base+"player.js"+version);
      worker.onmessage=event=>heard(event.data);
      worker.onerror=()=>heard({type:"fail"});
      const screen=canvas.transferControlToOffscreen();
      worker.postMessage({...plan,canvas:screen},[screen]);
      teller=message=>worker.postMessage(message);
    }catch{heard({type:"fail"})}
  }else{
    const player=document.createElement("script");
    player.src=base+"player.js"+version;
    player.onerror=()=>heard({type:"fail"});
    player.onload=async()=>{try{run=arrival(canvas,await openPieces(plan.url),{...plan,...size()},heard);teller=message=>run?.tell(message);if(ready)tell({ready:true})}catch{heard({type:"fail"})}};
    document.head.append(player);
  }
  // The line follows the build, and the last stretch waits for the page itself.
  line.animate([{transform:"scaleX(0)"},{transform:"scaleX(.9)"}],{duration:(still?2500:7200)/speed,fill:"forwards",easing:"cubic-bezier(.25,.1,.5,1)"});

  function dismiss(){
    if(gone)return;
    gone=true;
    observer.disconnect();
    clearTimeout(timer);
    removeEventListener("resize",resize);
    document.removeEventListener("keydown",key,true);
    const held=host.contains(document.activeElement);
    host.setAttribute("data-leaving","");
    if(held||!walk)document.getElementById("stage")?.focus({preventScroll:true});
    setTimeout(()=>{tell({stop:true});worker?.terminate();host.remove()},still?260:1000);
  }
  function resize(){tell(size())}
  function key(event){
    if(ready&&(event.key==="Escape"||event.key==="Enter")){event.preventDefault();event.stopPropagation();dismiss()}
  }
  const cover=()=>document.querySelector("#load, #loading, #intro");
  const opened=()=>{
    if(!walk)return document.body.matches(".ready,[data-ready='yes']");
    const old=document.querySelector("#load, #loading");
    return document.body.dataset.ready==="yes"||!!old&&(old.hidden||old.classList.contains("gone")||old.style.opacity==="0");
  };
  function check(){
    if(gone||ready)return;
    // Let each page show its own error, drawing link, or fallback.
    const old=cover(),words=old?.textContent||"";
    if(document.body.dataset.ready==="error"||document.body.classList.contains("gallery")||/could not|unavailable|enable webgl/i.test(words))return dismiss();
    if(!opened())return;
    ready=true;
    observer.disconnect();
    host.setAttribute("data-ready","");
    find(".say").textContent=walk?"Walkthrough ready":"3D model ready";
    line.animate([{transform:"scaleX(1)"}],{duration:900,fill:"forwards",easing:"ease-out"});
    clearTimeout(timer);
    timer=setTimeout(dismiss,16000);
    tell({ready:true});
    if(failed)setTimeout(dismiss,Math.max(300,1500-(performance.now()-began)));
    // The page is open but the pieces never arrived: do not keep anyone waiting.
    else setTimeout(()=>setTimeout(()=>{if(!playing)dismiss()},500),4500);
  }
  const observer=new MutationObserver(check);
  observer.observe(document.documentElement,{attributes:true,subtree:true,childList:true,characterData:true,attributeFilter:["class","data-ready","hidden","style"]});
  document.addEventListener("DOMContentLoaded",check,{once:true});
  document.addEventListener("keydown",key,true);
  addEventListener("resize",resize);
  find("button").onclick=dismiss;
  timer=setTimeout(dismiss,walk?120000:45000);
  window.arriving=true;

  // On computers, get the scene's materials ready before the scene starts. Phones use lighter materials, so they skip this.
  window.arrivalReady=(async()=>{
    if(!matchMedia("(pointer:fine)").matches||!navigator.hardwareConcurrency||navigator.hardwareConcurrency<4)return;
    try{
      await new Promise((done,fail)=>{const tag=document.createElement("script");tag.src=base+"materials.js"+version;tag.onload=done;tag.onerror=fail;document.head.append(tag)});
      await prepareMaterials(base+model+(walk?"-walk":"")+".mat"+version);
    }catch(error){console.warn("Materials will be prepared by the scene itself.",error)}
  })();
  // The scene's own scripts wait in the page until then, already downloaded.
  document.addEventListener("DOMContentLoaded",async()=>{
    await arrivalReady;
    for(const tag of document.querySelectorAll('script[type="text/arrive"]')){
      const next=document.createElement("script");
      next.src=tag.dataset.src;next.async=false;
      tag.replaceWith(next);
    }
  },{once:true});
})();
