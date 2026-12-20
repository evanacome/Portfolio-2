const slug = new URLSearchParams(location.search).get("work") || "sana-nova";
const project = projects.find(item => item.slug === slug);
const el = id => document.getElementById(id);
const full = el("full");
const pane = full.querySelector(".zoom-pane");
let active = 0;
let collection = [];
let mode;

function imagePath(i, suffix = "") {
  return mode === "drawings" ? "drawings/" + drawings[slug][i].file + suffix + ".webp" + (slug === "wave-station" ? "?v=35" : slug === "velare" ? "?v=40" : "") :
    asset(project, i, suffix) + (slug === "velare" && project.galleryPlates?.[i] ? "?v=40" : "");
}

function showView(i) {
  active = (i + collection.length) % collection.length;
  el("view").alt = el("caption").textContent = collection[active];
  el("view").src = imagePath(active);
  el("count").textContent = el("position").textContent = (active + 1) + " / " + collection.length;
  Array.from(el("views").children).forEach((button, n) => {
    button.setAttribute("aria-pressed", String(n === active));
  });
  if (full.open) setEnlarged();
}

function switchMode(name) {
  mode = name;
  collection = name === "drawings" ? drawings[slug].map(sheet => sheet.label) : project.views;
  document.body.classList.toggle("sheets", name === "drawings");
  for (const id of ["drawings","gallery"]) {
    el(id).setAttribute("aria-pressed", String(name === id));
  }
  el("views").replaceChildren();
  collection.forEach((caption, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.title = caption;
    button.setAttribute("aria-label", caption);
    button.innerHTML = '<img src="' + imagePath(i, "-small") + '" alt="">';
    button.addEventListener("click", () => showView(i));
    el("views").append(button);
  });
  showView(0);
}

function zoom(on, x = .5, y = .5) {
  const img = el("large");
  pane.classList.toggle("zoomed", on);
  el("zoom").setAttribute("aria-pressed", String(on));
  el("zoom").textContent = on ? "Fit image" : "Zoom in";
  if (on) {
    img.style.width = Math.max(img.naturalWidth, pane.clientWidth * 1.65) + "px";
    pane.scrollLeft = x * img.clientWidth - pane.clientWidth / 2;
    pane.scrollTop = y * img.clientHeight - pane.clientHeight / 2;
  } else img.style.removeProperty("width");
}

function setEnlarged() {
  zoom(false);
  el("large").alt = collection[active];
  el("large").src = imagePath(active);
}

function renderProject() {
  document.title = project.title + " | Evan Acome";
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const params=new URLSearchParams(location.search);
  const main=document.querySelector(".presentation");
  const bar=document.querySelector(".project-bar"),room=el("model-room");
  bar.hidden=false;
  document.body.classList.add("has-project");
  el("trail-name").textContent=project.title;
  el("return").href="index.html#"+project.slug;
  if (params.get("from") === "models") {
    el("return").href = "index.html#models";
    el("return").textContent = "3D Models";
  }
  el("next").href=projectLink(next)+"#overview";
  el("next").textContent="Next project · "+next.title;
  el("following").title=next.title;
  const saved=journey.previous?.project;
  const startsAt=Number(params.get("page"));
  let start=saved?.page??(Number.isSafeInteger(startsAt)&&startsAt>0?startsAt-1:0);
  let page=start,view,frame=null,priorY=saved?.priorY||0;
  const seen={gallery:0,drawings:0,...saved?.seen};
  ["title", "type", "text", "context", "credit"].forEach(key => {
    if (project[key]) {
      el(key).textContent = project[key];
      el(key).hidden = false;
    }
  });
  const book=createBook(project,next,i=>{page=i});
  el("following").href=projectLink(next)+"#portfolio";
  const nav=bar.querySelector("nav");
  const tabs=new Map([["overview",el("overview-tab")],["portfolio",el("to-book")],["model",el("model")]]);
  const more=document.createElement("button");
  const extras=document.createElement("div");
  extras.id="interactive-views";
  function addView(id,name) {
    const link=document.createElement("a");
    link.href="#"+id;
    link.textContent=name;
    tabs.set(id,link);
    extras.append(link);
  }
  if (["sana-nova","wave-station","velare","catasta","paramorphic"].includes(slug)) addView("walkthrough","Walkthrough");
  if (["sana-nova","wave-station","velare","paramorphic"].includes(slug)) addView("computation","Computation");
  function expand(on) { more.setAttribute("aria-expanded",String(on)) }
  if (extras.childElementCount===1) {
    nav.append(extras.firstElementChild);
  } else if (extras.childElementCount) {
    more.type="button";
    more.className="more-views";
    more.setAttribute("aria-controls",extras.id);
    more.textContent="More";
    expand(false);
    nav.append(more,extras);
    more.onclick=()=>expand(more.getAttribute("aria-expanded")!=="true");
    document.addEventListener("click",e=>{if(!more.contains(e.target))expand(false)});
    document.addEventListener("focusin",e=>{if(!nav.contains(e.target))expand(false)});
    nav.addEventListener("keydown",e=>{
      if(e.key==="Escape"&&more.getAttribute("aria-expanded")==="true"){
        expand(false);
        more.focus();
      }
    });
    window.addEventListener("blur",()=>expand(false));
  }
  function launchScene(name,modelView){
    if(frame)return;
    let target;
    if (name==="walkthrough") {
      target=new URL("walks/"+slug+".html",location.href);
    } else if (name==="computation") {
      target=new URL("computation.html?study="+slug,location.href);
    } else {
      target=new URL(modelLink(project),location.href);
      target.searchParams.set("embedded","1");
      for(const key of ["moment","view"]){
        const value=modelView?modelView[key]:params.get(key);
        if(value)target.searchParams.set(key,value);
      }
    }
    frame=document.createElement("iframe");
    frame.title=project.title+" "+tabs.get(name).textContent;
    frame.allowFullscreen=true;
    frame.src=target.href;
    room.append(frame);
  }
  function route(hash,change=true,modelView){
    if (change && hash==="#overview" && view!=="overview" && mode==="drawings") hash="#sheets";
    const nextView=tabs.has(hash.slice(1))?hash.slice(1):["#sheets","#photos"].includes(hash)?"overview":"portfolio";
    if(mode)seen[mode]=active;
    if(view==="overview"&&nextView!=="overview")priorY=scrollY;
    if(full.open)full.close();
    const reading=nextView==="portfolio",exploring=!reading&&nextView!=="overview";
    if(change&&hash!==location.hash)history.replaceState(history.state,"",hash);
    document.body.classList.toggle("reading",reading);
    document.body.classList.toggle("exploring",exploring);
    main.hidden=nextView!=="overview";
    room.hidden=!exploring;
    // Only one WebGL scene or interactive drawing may run at a time.
    if(view!==nextView&&frame){frame.remove();frame=null}
    for(const [id,link] of tabs){
      if(nextView===id)link.setAttribute("aria-current","page");
      else link.removeAttribute("aria-current");
    }
    const title=tabs.get(nextView).textContent;
    const secondary=extras.contains(tabs.get(nextView));
    more.textContent=secondary?title:"More";
    more.setAttribute("aria-label",secondary?"More views, current view "+title:"More views");
    bar.classList.toggle("inverse",nextView==="computation");
    if(extras.contains(document.activeElement)&&more.offsetWidth)more.focus({preventScroll:true});
    expand(false);
    document.title=project.title+" | "+title+" | Evan Acome";
    book.setVisible(reading,start);
    if(reading)start=undefined;
    if(exploring)launchScene(nextView,modelView);
    if(nextView==="overview"){
      const name=hash==="#sheets"?"drawings":"gallery";
      if(mode!==name){switchMode(name);if(seen[name])showView(seen[name])}
      if(view&&view!=="overview")window.scrollTo({top:priorY,behavior:"instant"});
    }else window.scrollTo({top:0,behavior:"instant"});
    view=nextView;
  }
  bar.querySelectorAll("nav a").forEach(link=>link.addEventListener("click",event=>{
    if(event.metaKey||event.altKey||event.ctrlKey||event.shiftKey)return;
    event.preventDefault();route(link.hash);
  }));
  document.querySelector(".toc-links a").onclick=e=>{e.preventDefault();route("#sheets")};
  el("drawings").onclick=()=>route("#sheets");
  el("gallery").onclick=()=>route("#overview");
  window.addEventListener("hashchange",()=>route(location.hash,false));
  window.addEventListener("message",event=>{
    if(!frame||event.source!==frame.contentWindow)return;
    if(view==="computation" && event.data?.projectView==="#model"){
      route("#model",true,event.data.modelView);
      return;
    }
    if(view==="computation" && event.data?.projectView==="#portfolio" && Number.isSafeInteger(event.data.page)){
      start=event.data.page-1;
    }
    if(["#overview","#portfolio","#sheets"].includes(event.data?.projectView))route(event.data.projectView);
  });
  journey.remember("project",()=>({page,priorY,seen:{...seen,[mode]:active}}),()=>{});
  route(location.hash,false);
  document.querySelector(".enlarge").onclick = () => {
    setEnlarged();
    full.showModal();
  };
  el("prev").onclick = () => showView(active - 1);
  el("forward").onclick = () => showView(active + 1);
  el("zoom").onclick = () => zoom(!pane.classList.contains("zoomed"));
  pane.onclick = e => {
    if (pane.classList.contains("zoomed")) return zoom(false);
    const img = el("large");
    const r = img.getBoundingClientRect();
    const scale = Math.min(r.width / img.naturalWidth, r.height / img.naturalHeight);
    zoom(true, .5 + (e.clientX-r.x-r.width/2)/(img.naturalWidth*scale),
      .5 + (e.clientY-r.y-r.height/2)/(img.naturalHeight*scale));
  };
  document.addEventListener("keydown", event => {
    if (view!=="overview") return;
    if (event.ctrlKey || event.metaKey || event.altKey || (full.open && pane.classList.contains("zoomed"))) return;
    if (event.key === "ArrowRight") showView(active + 1);
    if (event.key === "ArrowLeft") showView(active - 1);
  });
}
if (slug === "all") openCollection();
else if (project) renderProject();
else location.replace("index.html#projects");
