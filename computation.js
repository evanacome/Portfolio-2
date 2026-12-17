"use strict";
const computationSection=document.getElementById("computations");
const studyGallery=computationSection.querySelector(".works");
const inlineStudies=computationSection.tagName==="SECTION";
const entries=computationWorks.map((project,index)=>{
  const drawing=assemblies[project.slug],card=document.createElement("article");
  const [a,b,measure]=studyTitles[project.slug];
  const plate="axons/"+project.slug+"-plate";
  card.id=inlineStudies?"study-"+project.slug:project.slug;
  card.className="work";
  setStudyColor(card,project);
  card.innerHTML=`<button class="frame technical" type="button" aria-haspopup="dialog" aria-label="Explore ${project.title}, ${a} ${b}">
      <img alt="${drawing.subject}" loading="lazy" decoding="async" sizes="(max-width:650px) 42vw,(max-width:1050px) 158px,14.2vw"
        srcset="${plate}-sm.webp?v=40 480w, ${plate}.webp?v=40 960w" src="${plate}.webp?v=40">
      <span class="plate-title" aria-hidden="true">
        <span class="plate-index">0${index+1}<i></i><span>${computationWorks.map((_,j)=>j===index?"<strong></strong>":"<i></i>").join("")}</span></span>
        <span class="plate-name">${a}<br>${b}</span>
        <span class="plate-key">${measure}</span>
      </span>
      <span class="enlarge" aria-hidden="true">+</span>
    </button>
    <h3><button type="button" aria-haspopup="dialog">${project.title}</button></h3>
    <p class="study-kind">${drawing.subject}</p>`;
  studyGallery.append(card);
  const art=card.querySelector(".technical");
  card.querySelectorAll("button").forEach(b=>b.onclick=()=>openAssembly(project,art));
  card.querySelector(".study-kind").onclick=()=>art.click();
  return {project,art};
});
journey.remember("computation",()=>({
  layout:studyGallery.dataset.layout,left:studyGallery.scrollLeft,
  assembly:openAssembly.snapshot(),sheet:reader.open&&document.getElementById("axon").open?position:null
}),async data=>{
  computationSection.querySelector('button[data-layout="'+data.layout+'"]')?.click();
  studyGallery.scrollLeft=data.left;
  if(!data.assembly)return;
  const item=entries.find(e=>e.project.slug===data.assembly.slug);
  if(!item)return;
  item.art.focus({preventScroll:true});
  await openAssembly(item.project,item.art,data.assembly);
  if(data.sheet!=null){document.querySelector("#axon-sheet").click();showPlate(data.sheet)}
});
