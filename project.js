const slug = document.documentElement.dataset.work || new URLSearchParams(location.search).get("work") || "sana-nova";
const project = projects.concat(pageProjects).find(item => item.slug === slug);
const hasBook = !!chapters[slug];
const el = id => document.getElementById(id);

function renderProject() {
  document.title = project.title + " | Evan Acome";
  const onWheel = wheelOrder.includes(slug), following = wheelOrder[(wheelOrder.indexOf(slug) + 1) % wheelOrder.length];
  const next = projects.includes(project) ? projects[(projects.indexOf(project) + 1) % projects.length] : projects.concat(pageProjects).find(p => p.slug === following);
  const params=new URLSearchParams(location.search);
  const bar=document.querySelector(".project-bar"),room=el("model-room");
  bar.hidden=false;
  document.body.classList.add("has-project");
  el("trail-name").textContent=project.title;
  el("return").href="index.html#"+(onWheel?project.slug:"computation");
  // A project that is not on the Projects wheel is reached from the Computation wheel.
  if (!onWheel) el("return").textContent = "Computation";
  const source = params.get("from");
  if (source === "models" || source === "walkthroughs") {
    el("return").href = "index.html#" + source;
    el("return").textContent = "Immersive";
  }
  const saved=journey.previous?.project;
  const startsAt=Number(params.get("page"));
  let start=saved?.page??(Number.isSafeInteger(startsAt)&&startsAt>0?startsAt-1:0);
  let page=start,view,frame=null;
  const none={setVisible(){}};
  const book=hasBook?createBook(project,next,i=>{page=i}):none;
  const column=hasBook?createColumn({books:[project],next,reader:book}):none;
  el("following").href=projectLink(next)+"#portfolio";
  const nav=bar.querySelector("nav");
  // A project with a story opens on it, and keeps its book one tab away.
  const story=stories[slug]&&createStory({project,next:projects.concat(pageProjects).find(p=>p.slug===following),room:el("story"),links:[...(hasBook?[["#portfolio","Project book"]]:[]),...(hasModel(project)?[["#model","Explorable"]]:[]),...(walkthroughs[slug]?[["#walkthrough","Playable"]]:[]),...(project.links||[])]});
  const tabs=new Map(hasBook?[["portfolio",el("to-book")]]:[]);
  if(hasModel(project))tabs.set("model",el("model"));
  else el("model").remove();
  if(story){
    const link=document.createElement("a");
    link.href="#project";
    link.textContent="Project";
    nav.prepend(link);
    tabs.set("project",link);
  }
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
  if (walkthroughs[slug]) addView("walkthrough","Playable");
  if (["sana-nova","wave-station","velare","paramorphic","schwarz-diamond"].includes(slug)) addView("computation","Computation");
  function expand(on) { more.setAttribute("aria-expanded",String(on)) }
  // One tab alone needs no menu.
  if(!hasBook){
    el("to-book").remove();
    nav.hidden=tabs.size<2;
  }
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
      target.searchParams.set("v","95");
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
    if (name==="walkthrough") frame.focus({preventScroll:true});
  }
  const intro=el("walk-intro");
  // The book underneath also handles Escape and the arrow keys.
  intro.addEventListener("keydown", event=>event.stopPropagation());
  function teachWalk(){
    if(intro.open)return;
    // Keep the current view intact until the visitor chooses to start.
    const direct=!view;
    if(direct)route("",false);
    expand(false);
    el("walk-name").textContent=project.title;
    intro.querySelector("img").src="assets/preview/walk-"+slug+".webp?v=108";
    function dismiss(){
      intro.close();
      if(direct && source==="walkthroughs") {
        el("return").click();
        return;
      }
      if(location.hash==="#walkthrough")history.replaceState(history.state,"","#"+view);
      const button=tabs.get("walkthrough");
      (button.offsetWidth ? button : more).focus({preventScroll:true});
    }
    el("walk-close").onclick=dismiss;
    intro.oncancel=event=>{event.preventDefault();dismiss()};
    el("walk-start").onclick=()=>{
      intro.close();
      activate("walkthrough",true);
    };
    intro.showModal();
    intro.scrollTop=0;
  }
  function route(hash,change=true,modelView){
    // Legacy photo and overview links open the same book as the project cover.
    // A drawings link from a model skips the opening render.
    const nextView=tabs.has(hash.slice(1)) ? hash.slice(1) : story && (!hasBook || hash!=="#sheets" && !params.has("page")) ? "project" : "portfolio";
    if(nextView==="walkthrough" && view!==nextView)return teachWalk();
    if(intro.open)intro.close();
    if(hash==="#sheets") start=2;
    activate(nextView,change || !!hash,modelView);
  }
  function activate(nextView,updateHash,modelView){
    const reading=nextView==="portfolio",telling=nextView==="project";
    const routeHash="#"+nextView;
    if (updateHash && routeHash!==location.hash)
      history.replaceState(history.state,"",routeHash);
    document.body.classList.toggle("reading",reading);
    document.body.classList.toggle("exploring",!reading&&!telling);
    document.body.classList.toggle("telling",telling);
    room.hidden=reading||telling;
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
    column.setVisible(reading);
    if(reading)start=undefined;
    story?.setVisible(telling);
    if(!reading&&!telling)launchScene(nextView,modelView);
    window.scrollTo({top:0,behavior:"instant"});
    view=nextView;
  }
  bar.querySelectorAll("nav a").forEach(link=>link.addEventListener("click",event=>{
    if(event.metaKey||event.altKey||event.ctrlKey||event.shiftKey)return;
    event.preventDefault();route(link.hash);
  }));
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
  journey.remember("project",()=>({page}),()=>{});
  route(location.hash,false);
}
if (slug === "all") openCollection();
else if (project) renderProject();
else location.replace("index.html#projects");
