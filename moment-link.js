// The shared project bar owns cross-page navigation in the embedded model.
// Keep each viewer's own controls for changing cameras and leaving a moment.
(()=>{
 if(window===parent||new URLSearchParams(location.search).get("embedded")!=="1")return;
 const inside=()=>{
   const style=document.createElement("style");
   style.textContent=`header #sheets-link,header #sheets,header .head .nav,body.study .masthead,header #project[data-parent-link]{visibility:hidden!important;pointer-events:none!important}`;
   document.head.append(style);
   const project=document.querySelector("header #project");
   if(project){
     const fix=()=>{
       const destination=project.textContent.trim();
       project.toggleAttribute("data-parent-link",destination==="Projects");
       if(destination==="Overview"){
         for(const part of project.childNodes)if(part.nodeType===3)part.nodeValue=part.nodeValue.replace("Overview","All views");
       }
     };
     new MutationObserver(fix).observe(project,{childList:true,subtree:true,characterData:true});fix();
   }
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",inside);else inside();
 document.addEventListener("click",e=>{
   const a=e.target.closest("a[href]");
   if(!a||!/(^|\/)project\.html$/.test(a.pathname))return;
   e.preventDefault();
   parent.postMessage({projectView:a.hash==="#sheets"?"#sheets":a.hash==="#photos"?"#overview":"#portfolio"},"*");
 },true);
})();
// Use the model's existing camera stops. A normal model link keeps its original start.
(() => {
  const name = new URLSearchParams(location.search).get("moment");
  if (!name) return;
  function enter() {
    if (!document.body.matches(".ready, [data-ready=yes]")) return;
    observer.disconnect();
    const stop = [...document.querySelectorAll("button.pin, #places button")].find(button => {
      const label = button.getAttribute("aria-label");
      return label === name || label === "Explore " + name;
    });
    if (stop) {
      document.querySelector("#intro:not([hidden])")?.click();
      stop.click();
    }
  }
  const observer = new MutationObserver(enter);
  observer.observe(document.body, {attributes:true, attributeFilter:["class", "data-ready"]});
  enter();
})();
