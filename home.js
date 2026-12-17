const gallery = document.querySelector("#projects .works");
const feature = document.querySelector(".feature");
const strip = document.getElementById("triptych");
const field = name => document.getElementById("feature-" + name);
const photos = [...strip.querySelectorAll(".view")];
const labels = [...document.querySelectorAll("#view-names button")];
const pair = document.getElementById("paired");
const reset = document.getElementById("all-views");
const coverMotion = createCoverMotion({feature, strip, photos, labels, pair});
let current, activeView = -1;
let coverRequest = 0;

function setView(n) {
  const study = studies[current.slug], sheet = study.cover[n]?.[1];
  activeView = n;
  if (sheet) {
    strip.dataset.view = String(n);
    pair.firstElementChild.src = sheet.src;
    pair.firstElementChild.alt = sheet.title + ", " + current.title;
    pair.setAttribute("aria-label", "Enlarge " + sheet.title);
  } else {
    delete strip.dataset.view;
  }
  pair.disabled = reset.hidden = !sheet;
  study.cover.forEach(([label, drawing], i) => {
    const selected = i === n;
    const action = selected ? "Return to all views" : "Show " + drawing.title;
    photos[i].disabled = !!sheet && !selected;
    photos[i].setAttribute("aria-label", label + ". " + action);
    labels[i].firstChild.nodeValue = label;
    labels[i].setAttribute("aria-label", label + ". " + action);
    labels[i].setAttribute("aria-pressed", String(selected));
  });
  document.getElementById("study-title").textContent = sheet?.title || "";
  document.getElementById("study-note").textContent = sheet?.note || study.question;
  field("model").href = studyModel(current, sheet);
  field("portfolio").href = projectLink(current) + (sheet ? "&page=" + sheet.page : "");
}

// Settle any earlier gesture before handling a new one. A slow decode must
// never replace a more recent choice or the view restored by Back.
async function chooseView(i) {
  coverMotion.finish();
  const request = ++coverRequest;
  selected = featured.indexOf(current);
  const n = i===activeView ? -1 : i;
  if (n>=0) {
    const sheet = new Image();
    sheet.src = studies[current.slug].cover[n][1].src;
    const pending = [sheet.decode()];
    if (activeView>=0) {
      // Retrace the old sheet while the next one decodes.
      pending.push(new Promise(resolve => coverMotion.section(activeView,-1,()=>setView(-1),resolve)));
    }
    await Promise.allSettled(pending);
    if (coverRequest!==request) return;
  }
  coverMotion.section(activeView,n,()=>setView(n));
}
photos.forEach((button, i) => {
  labels[i].onclick = button.onclick = () => chooseView(i);
  button.onpointerenter = () => labels[i].classList.add("aim");
  button.onpointerleave = () => labels[i].classList.remove("aim");
});
pair.onclick = () => {
  coverMotion.finish();
  if (activeView<0) return;
  openPlates(studies[current.slug].cover.map(([, sheet]) => ({work: current, sheet})), activeView);
};
reset.onclick = () => {
  const prior = activeView;
  chooseView(-1);
  photos[prior]?.focus({preventScroll:true});
};

// Each spread lists left, center and right, with horizontal crop percentages.
// Numbers reference gallery views. Named renders are exclusive to the cover.
const spreads = {
  "velare":       [[3, 32], [2, 48], ["theatre-steps", 48, "Velare’s entrance and theatre steps in sunlight"]],
  "sana-nova":    [[3, 50], [2, 21], [1, 52]],
  "wave-station": [[3, 52], [1, 50], [4, 48]],
  "catasta":      [[2, 41], [1, 52], [3, 65]],
  "paramorphic":  [[2, 50], [1, 35], ["shade", 35, "The timber shade structure on the exhibition lawn"]],
  "water-cherry": [["bath-garden", 45, "The garden seen from the timber-lined bath"], [2, 51], [3, 49]]
};
// The cover has its own project order.
const coverOrder = ["sana-nova", "wave-station", "velare", "water-cherry"];
const featured = [
  ...coverOrder.map(slug => projects.find(p => p.slug === slug)).filter(Boolean),
  ...projects.filter(p => !coverOrder.includes(p.slug))
];
let selected = 0;
const arrangement = project => spreads[project.slug] || [[2, 50], [1, 50], [3, 50]];
function spreadImage(project, view) {
  return typeof view === "number" ? asset(project, view - 1) : "assets/" + project.slug + "-" + view + ".webp";
}

function spreadPhotos(project, initial) {
  return arrangement(project).map(([view, focus, alt], i) => {
    const img = initial ? photos[i].firstElementChild : new Image();
    const path = spreadImage(project, view);
    if (path !== img.getAttribute("src")) img.src = path;
    img.alt = alt ?? project.views[view - 1];
    img.classList.toggle("side",i!==1);
    img.style.objectPosition = focus + "% center";
    return img;
  });
}

async function selectProject(n, initial = false) {
  if (current) coverMotion.finish();
  const request = ++coverRequest;
  const forward = n>selected;
  selected = (n + featured.length) % featured.length;
  const project = featured[selected];
  const images = spreadPhotos(project, initial);
  if (initial) return showProject(project, images);
  if (project===current) return;
  await Promise.allSettled(images.map(img => img.decode()));
  if (request!==coverRequest) return;
  coverMotion.project(current, project, images, activeView, forward, ()=>showProject(project, images));
}

function showProject(project, images) {
  current = project;
  photos.forEach((button,i) => {
    if (button.firstElementChild!==images[i]) button.replaceChildren(images[i]);
  });
  setView(-1);
  field("type").textContent = project.type;
  field("title").textContent = project.title;
  const recognition = document.getElementById("award-" + project.slug);
  const award = field("award");
  award.hidden = !recognition;
  if (recognition) {
    award.href = "#" + recognition.id;
    award.querySelector("span").textContent = recognition.querySelector("h3").textContent;
  }
  field("title").href = field("gallery").href = projectLink(project) + "#overview";
}

// Portraits in Projects can use a different gallery view and crop from the carousel.
const portraits = {
  "velare": { cover: 1, focus: "49%" },
  "water-cherry": { cover: 1, focus: "44%" }
};
let mode = "renders";
const cards = projects.map((project, i) => {
  const card = document.createElement("article");
  card.className = "work";
  card.id = project.slug;
  const { cover = 0, focus = project.focus } = portraits[project.slug] ?? {};
  const image = asset(project, cover);
  const sources = cover === 0 ? asset(project, 0, "-medium") + " 1080w, " + image + " 1900w" : image + " 1900w";
  card.style.setProperty("--focus", focus);
  card.innerHTML = `
    <a class="frame" href="${projectLink(project)}#overview" aria-label="Open ${project.title}">
      <img src="${image}" alt="${project.views[cover]}" srcset="${sources}"
           sizes="(max-width:650px) 130vw, min(58vw,98svh)" loading="lazy">
    </a>
    <button type="button" class="frame technical" aria-haspopup="dialog" hidden>
      <img alt="" loading="lazy"><span class="enlarge" aria-hidden="true">+</span>
    </button>
    <h3><a href="${projectLink(project)}#overview">${project.title}</a></h3>
    <p class="study-kind" hidden></p>
    <p class="work-type">${project.type}</p>`;
  gallery.append(card);
  const detail=card.querySelector(".technical");
  detail.onclick=()=>openPlates(projects.map(work=>({work,sheet:studies[work.slug].drawings})),i);
  return {project,card,detail,render:card.querySelector("a.frame"),kind:card.querySelector(".study-kind"),type:card.querySelector(".work-type")};
});
const modeButtons = document.querySelectorAll(".switch [data-mode]");
function showMode(next) {
  if (!["drawings","renders"].includes(next)||mode === next) return;
  mode = next;
  gallery.dataset.mode = mode;
  modeButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.mode === next)));
  for (const {project,card,detail,render,kind,type} of cards) {
    const sheet=mode==="drawings"&&studies[project.slug].drawings;
    render.hidden=type.hidden=!!sheet;
    detail.hidden=kind.hidden=!sheet;
    if(sheet){
      const img=detail.firstElementChild;
      img.src=sheet.src;
      img.alt=sheet.title+", "+project.title;
      img.style.setProperty("--sheet-position", sheet.focus + "% " + sheet.focusY + "%");
      img.style.setProperty("--sheet-zoom", sheet.zoom / 100);
      img.classList.toggle("fine-lines",sheet.src.endsWith(".png"));
      detail.setAttribute("aria-label","Enlarge "+img.alt);
      kind.textContent=sheet.title;
    }
    if(!matchMedia("(prefers-reduced-motion: reduce)").matches)
      (sheet?detail:render).animate([{opacity:.12},{opacity:1}],{duration:380,easing:"ease-out"});
  }
}
modeButtons.forEach(button => button.onclick = () => showMode(button.dataset.mode));

selectProject(selected, true);
coverMotion.arrive();
const requestedView = new URLSearchParams(location.search).get("view");
if (requestedView === "drawings") showMode(requestedView);
feature.querySelector(".previous").onclick = () => selectProject(selected - 1);
feature.querySelector(".next").onclick = () => selectProject(selected + 1);

function changeWithKeys(event) {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "Escape" && activeView !== -1) return reset.click();
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  event.preventDefault();
  selectProject(selected + (event.key === "ArrowRight" ? 1 : -1));
}
feature.addEventListener("keydown", changeWithKeys);

let startTouch;
strip.addEventListener("touchstart", e => {
  startTouch = e.touches.length === 1 ? e.touches[0] : null;
}, { passive: true });
strip.addEventListener("touchcancel", () => { startTouch = null; }, { passive:true });
strip.addEventListener("touchend", e => {
  if (!startTouch) return;
  const dx = e.changedTouches[0].clientX - startTouch.clientX;
  const dy = e.changedTouches[0].clientY - startTouch.clientY;
  startTouch = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > 1.4 * Math.abs(dy)) {
    if (e.cancelable) e.preventDefault();
    selectProject(selected + (dx < 0 ? 1 : -1));
  }
}, { passive: false });


journey.remember("home",()=>({selected:featured.indexOf(current),activeView,mode,layout:gallery.dataset.layout,left:gallery.scrollLeft,
    paired:reader.open&&sequence.length===3,sheet:reader.open&&!document.querySelector("#axon[open]")?position:null}),
  data=>{
    selectProject(data.selected,true);setView(data.activeView);showMode(data.mode);
    document.querySelector('#projects button[data-layout="'+data.layout+'"]')?.click();
    gallery.scrollLeft=data.left;
    if(data.sheet!=null){
      if(data.paired)pair.click();
      else cards[data.sheet]?.detail.click();
      showPlate(data.sheet);
    }
  });
