"use strict";
// Preserve the actual history entry: a link from a drawing can go to the book,
// through the full portfolio and back without losing the original viewport.
const journey=(()=>{
  const key="ea-navigation";
  const page=location.pathname.split("/").pop()||"index.html";
  const previous=history.state?.position;
  const archive=[];
  let origin=history.state?.originView;
  const put=data=>history.replaceState({...history.state,...data},"");
  try{
    const pending=JSON.parse(sessionStorage.getItem(key)||"null");
    sessionStorage.removeItem(key);
    if(pending&&pending.to===location.href&&Date.now()-pending.time<45000){
      origin=pending.origin;
      put({originView:origin});
    }
  }catch{} // Direct links also have a static parent when browser storage is disabled.
  const remember=(name,get,set)=>archive.push({name,get,set});
  function keep(){
    const p={x:scrollX,y:scrollY};
    for(const {name,get} of archive)p[name]=get();
    put({position:p,originView:origin});
  }
  const label=()=>{
    if(document.getElementById("plate-reader")?.open)return "Drawing";
    if(page==="computation.html"||document.querySelector("#axon[open]"))return "Computation";
    if(page==="studies.html")return "Studies";
    if(page==="extra-work.html")return "Extra Work";
    if(page==="project.html")return document.body.classList.contains("collection")?"Full Portfolio":"Project";
    const start=document.querySelector("#projects"),about=document.querySelector("#about");
    if(about?.getBoundingClientRect().top<innerHeight*.46)return "About";
    if(document.querySelector("#computations")?.getBoundingClientRect().top<innerHeight*.46)return "Computation";
    return start&&start.getBoundingClientRect().top<innerHeight*.64?"Projects":"Home";
  };
  function prepare(href){
    const dest=new URL(href,location.href);
    if(dest.pathname===location.pathname&&dest.search===location.search)return;
    if(!/\/(?:extra-book|project|extra-work|studies|computation)\.html$/.test(dest.pathname)||dest.origin!==location.origin)return;
    keep();
    try{
      sessionStorage.setItem(key,JSON.stringify({to:dest.href,time:Date.now(),origin:{label:label(),href:location.href}}));
    }catch{}
  }
  function backLink(link){
    if(!link||!origin)return;
    link.href=origin.href;
    link.textContent=origin.label;
    link.title="Back to "+origin.label;
    link.setAttribute("aria-label",link.title);
    link.dataset.back="";
  }
  document.addEventListener("click",e=>{
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)return;
    const link=e.target.closest("a[href]");
    if(!link||link.target||link.download)return;
    if(link.hasAttribute("data-back")&&origin&&history.length>1){
      e.preventDefault();history.back();return;
    }
    prepare(link.href);
  });
  document.addEventListener("DOMContentLoaded",()=>{
    document.querySelectorAll("[data-back]").forEach(backLink);
  });
  if(previous)history.scrollRestoration="manual";
  window.addEventListener("pagehide",keep);
  window.addEventListener("pageshow",async e=>{
    if(!previous||e.persisted)return;
    for(const {name,set} of archive)if(previous[name]!=null)await set(previous[name]);
    const restore=()=>window.scrollTo({top:previous.y,left:previous.x,behavior:"instant"});
    restore();requestAnimationFrame(()=>{restore();history.scrollRestoration="auto"});
  });
  return {remember,backLink,previous,origin,go(href){prepare(href);location.assign(href)}};
})();
