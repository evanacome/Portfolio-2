// Mobile uses the same project selection, drawing pairings and links as the full cover.
(() => {
  const header = document.querySelector(".masthead");
  const nav = header.querySelector("nav");
  const compact = matchMedia("(max-width:760px), (max-width:960px) and (max-height:500px) and (pointer:coarse)");
  function panel(id, label, trigger, content) {
    const dialog = document.createElement("dialog");
    dialog.id = id;
    dialog.className = "phone-panel";
    dialog.setAttribute("aria-label", label);
    dialog.innerHTML = '<button class="dismiss" type="button" autofocus>Close</button>';
    dialog.append(content);
    document.body.append(dialog);
    trigger.setAttribute("aria-controls",id);
    trigger.setAttribute("aria-haspopup","dialog");
    trigger.setAttribute("aria-expanded","false");
    trigger.addEventListener("click", () => {
      dialog.showModal();
      trigger.setAttribute("aria-expanded","true");
      dialog.scrollTop=0;
    });
    dialog.addEventListener("click", event => {
      if (event.target.closest("a, .dismiss")) dialog.close();
      else if (event.target===dialog && event.clientY<dialog.getBoundingClientRect().top) dialog.close();
    });
    dialog.addEventListener("close",()=>trigger.setAttribute("aria-expanded","false"));
    compact.addEventListener("change",()=>{if (dialog.open) dialog.close()});
    window.addEventListener("pagehide",()=>{if (dialog.open) dialog.close()});
    return dialog;
  }

  const menu = document.createElement("button");
  menu.type="button";
  menu.className="phone-menu";
  menu.textContent="Menu";
  nav.before(menu);
  const links=nav.cloneNode(true);
  const siteMenu=panel("site-menu","Site navigation",menu,links);
  const onHome=!!document.querySelector(".opening");
  const topLink=document.createElement("a");
  topLink.className="menu-top";
  topLink.href=onHome?"#top":"index.html";
  topLink.textContent=onHome?"Back to top ↑":"← Home";
  siteMenu.append(topLink);

  const lower=document.querySelector(".opening .lower");
  if (!lower) return;

  // Keep the cover still as a reader switches projects. The expanded information
  // follows the active project, including the specific sheet or model moment.
  const info=document.createElement("button");
  info.type="button";
  info.textContent="Project info";
  info.className="phone-info";
  lower.prepend(info);
  const content=document.createElement("div");
  const dialog=panel("project-info","Project information",info,content);
  dialog.setAttribute("aria-labelledby","info-title");
  info.addEventListener("click",()=>{
    coverMotion.finish();
    const title=document.createElement("h2");
    title.id="info-title";
    title.textContent=current.title;
    const type=document.createElement("p");
    type.textContent=current.type;
    const note=document.createElement("p");
    note.className="info-note";
    note.textContent=document.getElementById("study-note").textContent;
    const actions=document.createElement("nav");
    actions.setAttribute("aria-label","Project views");
    for(const key of ["portfolio","model"]){
      const a=document.createElement("a");
      a.href=field(key).href;
      a.textContent=field(key).textContent;
      actions.append(a);
    }
    content.replaceChildren(title,type,note,actions);
  },true);
})();
