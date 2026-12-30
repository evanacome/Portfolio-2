"use strict";
const computationSection=document.getElementById("computations");
const studyGallery=computationSection.querySelector(".works");
const inlineStudies=computationSection.tagName==="SECTION";
// The standalone page already includes the viewer. On the homepage only
// request it near Computation, preserving classic-script order and file URLs.
let viewerReady;
function loadViewer(){
  if(!inlineStudies)return Promise.resolve();
  return viewerReady ??= Promise.all([
    "axon-ink","axon-wrap","study-shapes","building-ink","room-plates","room-ink",
    "timber","process-ink","study-keys","experiments","axon"
  ].map(name=>new Promise((resolve,reject)=>{
    const script=document.createElement("script");
    script.async=false;
    script.onload=resolve;
    script.onerror=reject;
    script.src=name+".js?v="+(name==="axon"?65:60);
    document.head.append(script);
  })));
}
if(inlineStudies && "IntersectionObserver" in window){
  const nearStudies=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return;
    nearStudies.disconnect();
    loadViewer().catch(()=>{}); // Report a loading error if the viewer is requested.
  },{rootMargin:"850px 0px"});
  nearStudies.observe(computationSection);
}
let pendingStudy=0;
async function showAssembly(project,art,restore){
  const request=++pendingStudy;
  art.setAttribute("aria-busy","true");
  try{
    await loadViewer();
    if(request!==pendingStudy)return;
    await openAssembly(project,art,restore);
  }catch{
    if(!computationSection.querySelector("[role=alert]")){
      const notice=document.createElement("p");
      notice.setAttribute("role","alert");
      notice.textContent="The interactive study could not load. Refresh the page to try again.";
      computationSection.querySelector(".section-head").after(notice);
    }
  }finally{art.removeAttribute("aria-busy")}
}
// What each study does, in one or two short sentences.
const studyLines={
  "sana-nova":"The screen shades the labs without closing them in. The size of each hole sets how much light gets through.",
  "wave-station":"One curve sets the height of every roof section.",
  velare:"We turned the theater curtain toward the street. Six points pull its folds open at the balconies.",
  "the-rise":"Tubes trace the mountain profile. One curve spaces them around a place to sit.",
  paramorphic:"Straight threads between tilted timbers read as a curve. Each timber turns 10° from the last.",
  "designed-friction":"The frames line up from one eye position. Step aside and the view slips apart."
};
const entries=computationWorks.map((project,index)=>{
  const drawing=assemblies[project.slug],card=document.createElement("article");
  const [a,b,measure]=studyTitles[project.slug];
  const plate="axons/"+project.slug+"-plate",version=project.slug==="paramorphic"?59:40;
  card.id=inlineStudies?"study-"+project.slug:project.slug;
  card.className="work";
  setStudyColor(card,project);
  card.innerHTML=`<button class="frame technical" type="button" aria-haspopup="dialog" aria-label="Explore ${project.title}, ${a} ${b}">
      <img alt="${drawing.subject}" loading="lazy" decoding="async" sizes="(max-width:650px) 42vw,(max-width:1050px) 158px,14.2vw"
        srcset="${plate}-sm.webp?v=${version} 480w, ${plate}.webp?v=${version} 960w" src="${plate}.webp?v=${version}">
      <span class="plate-title" aria-hidden="true">
        <span class="plate-index">0${index+1}<i></i><span>${computationWorks.map((_,j)=>j===index?"<strong></strong>":"<i></i>").join("")}</span></span>
        <span class="plate-name">${a}<br>${b}</span>
        <span class="plate-key">${measure}</span>
      </span>
      <span class="enlarge" aria-hidden="true">+</span>
    </button>
    <h3><button type="button" aria-haspopup="dialog">${project.title}</button></h3>
    <p class="study-kind">${drawing.line||studyLines[project.slug]}</p>`;
  studyGallery.append(card);
  const art=card.querySelector(".technical");
  card.querySelectorAll("button").forEach(b=>b.onclick=()=>showAssembly(project,art));
  card.querySelector(".study-kind").onclick=()=>art.click();
  return {project,art};
});
const studySlug=new URLSearchParams(location.search).get("study");
const selectedStudy=!inlineStudies&&entries.find(({project})=>project.slug===studySlug&&(!project.book||project.hosted));
if(selectedStudy && window.parent!==window) {
  // A project hosts the same working drawing as the main computation gallery.
  // Keep book and model links in the parent project instead of nesting pages.
  const assembly=document.getElementById("axon");
  assembly.classList.add("project-study");
  for (const id of ["plate-prev","plate-next"]) document.getElementById(id).style.display="none";
  const send=(projectView,page,modelView)=>parent.postMessage({projectView,page,modelView},"*");
  const close=assembly.querySelector(".close");
  close.title=selectedStudy.project.book?"Back to the project page":"Back to Project Book";
  close.setAttribute("aria-label",close.title);
  assembly.addEventListener("close",()=>send("#portfolio"));
  for(const id of ["axon-book","plate-book","plate-model"]) {
    const a=document.getElementById(id);
    a.addEventListener("click",event=>{
      if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      const params=new URL(a.href).searchParams;
      if (id==="plate-model") send("#model",null,{moment:params.get("moment"),view:params.get("view")});
      else send("#portfolio",Number(params.get("page"))||1);
    });
  }
  if (!journey.previous?.computation?.assembly) selectedStudy.art.click();
} else if(!inlineStudies&&!journey.previous&&location.hash==="#paramorphic-weave"){
  const item=entries.find(entry=>entry.project.slug==="paramorphic");
  item?.art.click();
}
// From the wheel on the home page: open the one study, and return there on closing.
const wheelStudy=!inlineStudies&&window.parent===window&&entries.find(({project})=>"#"+project.slug===location.hash&&project.book);
if(wheelStudy){
  document.getElementById("axon").addEventListener("close",()=>location.replace("index.html#computation"));
  if(!journey.previous?.computation?.assembly)wheelStudy.art.click();
}
journey.remember("computation",()=>({
  layout:studyGallery.dataset.layout,left:studyGallery.scrollLeft,
  assembly:typeof openAssembly==="function"?openAssembly.snapshot():null,sheet:reader.open&&document.getElementById("axon").open?position:null
}),async data=>{
  computationSection.querySelector('button[data-layout="'+data.layout+'"]')?.click();
  studyGallery.scrollLeft=data.left;
  if(!data.assembly)return;
  const item=entries.find(e=>e.project.slug===data.assembly.slug);
  if(!item)return;
  item.art.focus({preventScroll:true});
  await showAssembly(item.project,item.art,data.assembly);
  if(data.sheet!=null){document.querySelector("#axon-sheet").click();showPlate(data.sheet)}
});
