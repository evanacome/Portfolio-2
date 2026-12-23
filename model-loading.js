// Run at the start of each viewer, before its geometry or rendering bundle.
// The existing WebGL and fallback lifecycles stay in charge of readiness.
(() => {
  const {model,title}=document.currentScript.dataset;
  const host=document.createElement("div");
  host.id="model-loading";
  const root=host.attachShadow({mode:"open"});
  const detail={
    "sana-nova":"Choose a numbered point to see the garden and labs up close.",
    "wave-station":"Choose a numbered point to see the station up close.",
    "velare":"Choose a numbered point to explore the theatre and tower.",
    "catasta":"Use the layers icon to move through all eight floors.",
    "water-cherry":"Use the layers icon to reveal the two levels of the house.",
    "paramorphic":"Use the pin icon to reveal the numbered viewpoints."
  };
  const pan=model==="paramorphic"?"Right-drag":"Shift + drag";
  root.innerHTML=`
    <style>
      :host {
        all:initial;position:fixed;inset:0;z-index:2147483646;
        display:grid;overflow:auto;overscroll-behavior:contain;
        color:#141413;background:#fff;cursor:default;isolation:isolate;
        font-family:"Helvetica Neue",HelveticaNeue,Helvetica,Arial,sans-serif;
        font-size:clamp(14px,1vw,17px);font-weight:400;line-height:1.35;
        letter-spacing:-.02em;text-align:center;-webkit-font-smoothing:antialiased;
        -webkit-text-size-adjust:100%;transition:opacity .32s ease;
      }
      * {box-sizing:border-box}
      article {width:100%;max-width:1100px;margin:auto;padding:30px 18px}
      h1 {font:inherit;font-size:clamp(28px,min(9vw,8.6vh),88px);font-weight:500;
        letter-spacing:-.061em;line-height:1.06;margin:0;text-wrap:balance}
      svg {display:block;fill:none;stroke:currentColor;stroke-width:1.25;
        stroke-linecap:round;stroke-linejoin:round;margin:auto}
      .axon {width:clamp(76px,11.5vh,120px);margin-bottom:clamp(18px,3.3vh,38px)}
      .guides {stroke:#aaa9a3;stroke-width:.8}
      .track {height:1px;width:clamp(112px,11vw,166px);background:#d9d9d5;overflow:hidden;margin:0 auto}
      .track::after {content:"";display:block;height:100%;width:42%;background:#171715;
        animation:trace 1.45s ease-in-out infinite alternate}
      @keyframes trace {from{transform:translateX(-48%)}to{transform:translateX(188%)}}
      .state {position:relative;margin:clamp(20px,3vh,34px) auto 0;min-height:44px}
      .status,button {display:block;margin:auto;font:inherit;letter-spacing:-.018em;
        font-size:clamp(13px,.96vw,16px);line-height:44px}
      .status {color:#666660}
      button {display:none;background:none;border:0;color:inherit;cursor:pointer;padding:0 14px}
      button:hover,button:focus-visible {text-decoration:underline;text-underline-offset:4px}
      :host([data-ready]) .status {display:none}
      :host([data-ready]) button {display:block}
      :host([data-ready]) .track::after {width:100%;animation:none;transform:none}
      :host([data-leaving]) {opacity:0;pointer-events:none}
      .guide {display:grid;grid-template-columns:repeat(3,1fr);width:min(100%,34em);
        margin:clamp(26px,6vh,74px) auto 0}
      .gesture {position:relative}
      .gesture + .gesture::before {content:"";position:absolute;left:0;top:7%;bottom:7%;width:1px;background:#e1e1dd}
      .gesture svg {width:26px;height:26px;stroke-width:1.35}
      strong {display:block;font-weight:500;font-size:1.08em;margin:10px 0 2px;letter-spacing:-.035em}
      .action,p {color:#656561;font-size:clamp(13px,.96vw,16px)}
      p {margin:clamp(22px,4.5vh,52px) auto 0;max-width:48ch;text-wrap:balance}
      .touch {display:none}
      @media (pointer:coarse), (hover:none) {
        .mouse {display:none}
        .touch {display:inline}
      }
      @media (max-width:600px) {
        article {padding-inline:12px}
        .guide {margin-top:38px}
        .gesture svg {width:24px;height:24px}
        p {max-width:33ch;margin-top:30px}
        .action {display:block;padding-inline:4px;text-wrap:balance}
      }
      @media (max-height:500px) {
        article {padding-block:12px}
        .axon {display:none}
        .state {margin-top:14px}
        .guide {margin-top:12px}
        strong {margin-top:5px}
        p {margin-top:16px}
      }
      @media (max-height:300px) {
        .gesture svg {display:none}
        p {margin-top:10px}
        .guide {margin-top:2px}
      }
      @media (prefers-reduced-motion:reduce) {
        :host {transition:none}
        .track::after {animation:none}
      }
    </style>
    <article aria-labelledby="model-name">
      <svg class="axon" viewBox="0 0 116 96" aria-hidden="true">
        <g class="guides">
          <path d="M58 3v90 M5 21l106 54 M5 75l106-54 M10 36l48-24 48 24 M10 60l48 24 48-24"/>
          <path stroke-dasharray="2 3" d="M58 16v32L27 64 M58 48l31 16"/>
          <ellipse cx="58" cy="48" rx="55" ry="16" transform="rotate(-12 58 48)" stroke-dasharray="2 2"/>
        </g>
        <path d="M27 32l31-16 31 16v32L58 80 27 64z M27 32l31 16 31-16 M58 48v32"/>
        <path stroke-width=".7" d="M35 36v32 M43 40v32 M51 44v32"/>
        <path d="M5 56c1 9 25 13 57 6 26-6 46-16 49-24"/>
        <circle cx="111" cy="38" r="2.5" fill="currentColor"/>
      </svg>
      <h1 id="model-name"></h1>
      <div class="state">
        <div class="track" aria-hidden="true"></div>
        <span class="status" role="status">Loading 3D model</span>
        <button type="button">Enter model <span aria-hidden="true">→</span></button>
      </div>
      <div class="guide" role="group" aria-label="Model controls">
        <div class="gesture">
          <svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="8.5"/><path d="M6 12C-5 17 5 22 18 17S26 8 22 9m-.5-3L22 9l3 .8"/></svg>
          <strong>Orbit</strong>
          <span class="action"><span class="mouse">Click and drag</span><span class="touch">One-finger drag</span></span>
        </div>
        <div class="gesture">
          <svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M18 18l6.5 6.5M8.5 12h7M12 8.5v7"/></svg>
          <strong>Zoom</strong>
          <span class="action"><span class="mouse">Scroll</span><span class="touch">Pinch</span></span>
        </div>
        <div class="gesture">
          <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3v22M3 14h22M10 7l4-4 4 4M10 21l4 4 4-4M7 10l-4 4 4 4M21 10l4 4-4 4"/></svg>
          <strong>Pan</strong>
          <span class="action"><span class="mouse">${pan}</span><span class="touch">Two-finger drag</span></span>
        </div>
      </div>
      <p></p>
    </article>`;
  root.querySelector("h1").textContent=title;
  root.querySelector("p").textContent=detail[model];
  document.body.append(host);

  // Fast loads still leave enough time to read the controls. The visitor
  // can enter immediately once the viewer reports its first rendered frame.
  const started=performance.now();
  const ready=()=>document.body.matches(".ready,[data-ready='yes']");
  const observer=new MutationObserver(check);
  let timer;
  function dismiss(){
    if(host.hasAttribute("data-leaving"))return;
    observer.disconnect();
    clearTimeout(timer);
    document.removeEventListener("keydown",key);
    host.setAttribute("data-leaving","");
    if(host.hasAttribute("data-ready") && root.activeElement)document.getElementById("stage")?.focus({preventScroll:true});
    host.addEventListener("transitionend",()=>host.remove(),{once:true});
    setTimeout(()=>host.remove(),370);
  }
  function key(event){
    if(event.key==="Escape" || event.key==="Enter"){
      event.preventDefault();
      dismiss();
    }
  }
  function check(){
    if(ready()){
      observer.disconnect();
      clearTimeout(timer);
      // On slower loads fade straight through, without flashing a button.
      const remaining=2900-(performance.now()-started);
      if(remaining<600)return dismiss();
      host.setAttribute("data-ready","");
      document.addEventListener("keydown",key);
      host.addEventListener("click",dismiss,{once:true});
      timer=setTimeout(dismiss,remaining);
      return;
    }
    // Let each viewer show its own error, drawing link, or render fallback.
    const status=document.querySelector("#intro #status, #load span");
    if(document.body.classList.contains("gallery") || /could not|unavailable|webgl/i.test(status?.textContent||""))dismiss();
  }
  observer.observe(document.body,{attributes:true,attributeFilter:["class","data-ready"]});
  document.addEventListener("DOMContentLoaded",()=>{
    if(host.hasAttribute("data-leaving")||host.hasAttribute("data-ready"))return;
    const message=document.querySelector("#intro #status, #load span");
    if(message)observer.observe(message,{childList:true,subtree:true,characterData:true});
    check();
  },{once:true});
  timer=setTimeout(dismiss,45000);
})();
