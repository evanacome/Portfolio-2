// This page opens on its own with the assembling loading screen, or inside the drawing (index.html) behind its Realistic switch.
// Inside the drawing it loads quietly, takes over the drawing's view, time and people, and gives them back.
(()=>{
 const inside=window!==parent&&new URLSearchParams(location.search).get("drawn")==="1";
 if(!inside){document.write('<script src="../model-loading.js?v=70" data-model="paramorphic" data-title="Paramorphic"><\/script>');return}
 const style=document.createElement("style");
 // The switch sits top middle, or top right on phones, so this page's own buttons make room for it.
 style.textContent="header .nav{display:none!important}@media(max-width:720px){header .tools{top:64px!important}}";
 document.head.append(style);
 const up=m=>parent.postMessage({par:m},"*"),frames=(n,f)=>n?requestAnimationFrame(()=>frames(n-1,f)):f();
 addEventListener("message",e=>{
  const m=e.source===parent&&e.data&&e.data.par;if(!m||!window.realistic)return;
  if(m.show){window.hold=false;realistic.set(m.show);frames(3,()=>up({shown:true}))}
  if(m.hide){window.hold=true;up({state:realistic.get()})}
  if(m.rest)window.hold=true;
 });
 up({hello:true});
 document.addEventListener("DOMContentLoaded",()=>{for(const tag of document.querySelectorAll('script[type="text/arrive"]')){const next=document.createElement("script");next.src=tag.dataset.src;next.async=false;tag.replaceWith(next)}},{once:true});
 const wait=()=>{if(document.body.dataset.ready==="yes")up({ready:true});else if(/unavailable|needs WebGL/.test(document.querySelector("#load span")?.textContent||""))up({failed:true});else setTimeout(wait,120)};wait();
})();
