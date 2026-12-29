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
    photos[i].dataset.label = label;
    labels[i].setAttribute("aria-label", label + ". " + action);
    labels[i].setAttribute("aria-pressed", String(selected));
  });
  document.getElementById("study-title").textContent = sheet?.title || "";
  document.getElementById("study-note").textContent = sheet?.note || study.question;
  field("model").href = studyModel(current, sheet);
  field("walk").hidden = !walkthroughs[current.slug];
  field("walk").href = projectLink(current, "from=walkthroughs") + "#walkthrough";
  field("portfolio").href = projectLink(current, sheet ? "page=" + sheet.page : "") + "#portfolio";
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
  "sana-nova":    [[3, 50], ["overall-axon", 38, "Overall axonometric drawing of Sana Nova and its street"], [1, 52]],
  "wave-station": [[3, 52], ["park-walk", 42, "Drawing of the park walk beneath Limen Station’s canopy"], [4, 48]],
  "catasta":      [[2, 39], ["kingston", 50, "Catasta’s galleries and market seen from above West Kingston Avenue"], [3, 53]],
  "paramorphic":  [[2, 50], [1, 35], ["shade", 35, "The timber shade structure on the exhibition lawn"]],
  "water-cherry": [["bath-garden", 45, "The garden seen from the timber-lined bath"], ["garden-view", 50, "Drawing of the Water Cherry House in its garden, with pools and cherry trees"], [3, 49]]
};
// The cover has its own project order.
const coverOrder = ["sana-nova", "wave-station", "velare", "catasta", "water-cherry"];
const featured = [
  ...coverOrder.map(slug => projects.find(p => p.slug === slug)).filter(Boolean),
  ...projects.filter(p => !coverOrder.includes(p.slug))
];
const coverSlug = new URLSearchParams(location.search).get("cover");
let selected = Math.max(0, featured.findIndex(project => project.slug === coverSlug));
const arrangement = project => spreads[project.slug] || [[2, 50], [1, 50], [3, 50]];
// The phone illustration includes more of Wilmore so both wings fit a tall tile.
const tallCover = matchMedia("(max-width:760px) and (orientation:portrait)");
function spreadImage(project, view) {
  if (view === "kingston" && tallCover.matches) view = "kingston-wide";
  return typeof view === "number" ? asset(project, view - 1) : "assets/" + project.slug + "-" + view + ".webp";
}

// Full-resolution artwork stays in the individual project viewers.
function preview(path, width) {
  return path.replace("assets/","assets/preview/").replace(".webp","-" + width + ".webp");
}
function previewSet(path) {
  return preview(path,768) + " 768w, " + preview(path,1280) + " 1280w";
}
function spreadPhotos(project, initial) {
  return arrangement(project).map(([view, focus, alt], i) => {
    const img = initial ? photos[i].firstElementChild : new Image();
    const path = spreadImage(project, view);
    if (preview(path,768) !== img.getAttribute("src")) {
      img.sizes = "(max-width:760px) 76vw, min(40vw,66svh)";
      img.srcset = previewSet(path);
      img.src = preview(path,768);
    }
    img.alt = alt ?? project.views[view - 1];
    img.classList.toggle("side",i!==1);
    img.style.objectPosition = focus + "% center";
    return img;
  });
}

tallCover.addEventListener("change", () => {
  coverMotion.finish();
  if (current?.slug === "catasta") spreadPhotos(current, true);
});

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
  const ready = await coverMotion.prepare(current, project, images, activeView, forward);
  if (request!==coverRequest) return;
  coverMotion.project(project, images, activeView, forward, ready, ()=>showProject(project, images));
}

// Fetch the neighbors once the page is quiet, so an arrow answers at once.
const warmed = new Map();
function warmNeighbors() {
  if (navigator.connection?.saveData) return;
  for (const step of [1,-1]) {
    const project = featured[(featured.indexOf(current) + step + featured.length) % featured.length];
    if (warmed.has(project.slug)) continue;
    const images = spreadPhotos(project, false);
    warmed.set(project.slug, images);
    images.forEach(img => img.decode().catch(() => warmed.delete(project.slug)));
  }
}
function warmWhenQuiet() {
  if (document.readyState !== "complete") return window.addEventListener("load", warmWhenQuiet, {once:true});
  if ("requestIdleCallback" in window) requestIdleCallback(warmNeighbors, {timeout:2000});
  else setTimeout(warmNeighbors, 300);
}

// Set the headline to the exact width of the three pictures in any typeface.
const headline = feature.querySelector("h1");
function fitHeadline() {
  headline.style.fontSize = "";
  if (getComputedStyle(headline).whiteSpace !== "nowrap") return;
  const range = document.createRange();
  range.selectNodeContents(headline);
  const width = range.getBoundingClientRect().width;
  if (width) headline.style.fontSize = (parseFloat(getComputedStyle(headline).fontSize) * (feature.clientWidth - 1) / width).toFixed(2) + "px";
}
fitHeadline();
document.fonts?.ready.then(fitHeadline);
window.addEventListener("resize", fitHeadline);

// One short, silent walk plays over its own first frame. The still remains
// for reduced motion, data saving, slow connections and every transition.
const loops = {};
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const loopButton = document.getElementById("loop-toggle");
let loop = null, loopStopped = false, loopVisible = true;
function runLoop() {
  if (!loop?.src) return;
  if (loopStopped || !loopVisible || document.hidden) loop.pause();
  else loop.play().catch(() => { /* The still stays in place. */ });
}
function playLoop(project) {
  loop?.pause();
  loop?.remove();
  loop = null;
  loopButton.hidden = true;
  const item = loops[project.slug];
  if (!item || calm.matches || navigator.connection?.saveData) return;
  const still = photos[item.view].firstElementChild;
  const video = document.createElement("video");
  video.className = "loop";
  video.muted = video.loop = video.playsInline = true;
  video.setAttribute("muted","");
  video.setAttribute("playsinline","");
  video.disablePictureInPicture = true;
  video.setAttribute("aria-hidden","true");
  video.tabIndex = -1;
  video.style.objectPosition = still.style.objectPosition;
  // Let the photographs and covers arrive first.
  function load() {
    if (video !== loop) return;
    video.src = item.file + ".mp4?v=3";
    runLoop();
  }
  video.addEventListener("playing", () => {
    if (video !== loop) return;
    video.classList.add("on");
    loopButton.hidden = false;
  }, {once:true});
  still.currentFrame = () => {
    if (video !== loop || !video.classList.contains("on") || !video.videoWidth) return "";
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video,0,0);
    return canvas.toDataURL("image/jpeg",.92);
  };
  still.after(video);
  loop = video;
  if (document.readyState === "complete") load();
  else window.addEventListener("load",load,{once:true});
}
loopButton.onclick = () => {
  loopStopped = !loopStopped;
  loopButton.setAttribute("aria-label", loopStopped ? "Play the film" : "Pause the film");
  loopButton.toggleAttribute("data-stopped", loopStopped);
  runLoop();
};
document.addEventListener("visibilitychange", runLoop);
calm.addEventListener("change", () => { if (current) playLoop(current); });
if ("IntersectionObserver" in window) new IntersectionObserver(([entry]) => {
  loopVisible = entry.isIntersecting;
  runLoop();
}).observe(strip);

function showProject(project, images) {
  current = project;
  photos.forEach((button,i) => {
    if (button.firstElementChild!==images[i]) button.replaceChildren(images[i]);
  });
  playLoop(project);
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
  for (const link of [field("title"), field("project"), document.getElementById("study-project")]) {
    link.href = projectLink(project);
  }
  warmWhenQuiet();
}

// Portraits in Projects can use a different gallery view and crop from the carousel.
// Named pictures belong to the covers and leave the project galleries unchanged.
// The "light" ones are lighter color grades of the same renders, kept only as previews.
const portraits = {
  "sana-nova": { picture: "light" },
  "wave-station": { picture: "park-walk", focus: "42%", alt: "Drawing of the park walk beneath Limen Station’s canopy" },
  "catasta": { picture: "kingston", focus: "46%", alt: "Catasta’s galleries and market seen from above West Kingston Avenue" },
  "paramorphic": { picture: "motion-light", alt: "Children moving around the outdoor chemistry exhibit" },
  "velare": { cover: 1, picture: "light", focus: "49%" },
  "water-cherry": { cover: 1, picture: "light", focus: "44%" }
};
let mode = "renders";
const cards = projects.map((project, i) => {
  const card = document.createElement("article");
  card.className = "work";
  card.id = project.slug;
  const { cover = 0, focus = project.focus, picture, alt = project.views[cover] } = portraits[project.slug] ?? {};
  const image = picture ? "assets/" + project.slug + "-" + picture + ".webp" : asset(project, cover);
  card.style.setProperty("--focus", focus);
  card.innerHTML = `
    <a class="frame" href="${projectLink(project)}" aria-label="Open ${project.title}">
      <img alt="${alt}"
           sizes="(max-width:760px) min(135vw,74svh), 31vw" loading="lazy" decoding="async" fetchpriority="low">
    </a>
    <button type="button" class="frame technical" aria-haspopup="dialog" hidden>
      <img alt="" loading="lazy"><span class="enlarge" aria-hidden="true">+</span>
    </button>
    <h3><a href="${projectLink(project)}">${project.title}</a></h3>
    <p class="study-kind" hidden></p>
    <p class="work-type">${project.type}</p>`;
  gallery.append(card);
  const detail=card.querySelector(".technical");
  detail.onclick=()=>openPlates(projects.map(work=>({work,sheet:studies[work.slug].drawings})),i);
  return {project,image,card,detail,render:card.querySelector("a.frame"),kind:card.querySelector(".study-kind"),type:card.querySelector(".work-type")};
});
// Native lazy loading can download the whole next gallery on first paint.
// Reserve its layout and request the renders as the reader approaches it.
function loadPortraits() {
  for (const {image, render} of cards) {
    const img=render.firstElementChild;
    img.srcset=previewSet(image);
    img.src=preview(image,768);
  }
}
if ("IntersectionObserver" in window) {
  const nearProjects=new IntersectionObserver(([entry])=>{
    if (!entry.isIntersecting) return;
    nearProjects.disconnect();
    loadPortraits();
  }, {rootMargin:"430px 0px"});
  nearProjects.observe(gallery);
} else loadPortraits();
// Share the covers between the folded stack and the two immersive views.
// These are lighter color grades, matching the Portfolio covers above.
// Only a project's own page starts a WebGL viewer.
const modelGallery = document.querySelector("#models .works");
const experienceButtons = document.querySelectorAll("#models-tools [data-experience]");
const detailHover = matchMedia("(min-width:761px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
// Wait for a deliberate pause on a walk. Phones and quick passes never
// request the second photograph, and neither image loads a live scene.
function addWalkDetail(link,slug) {
  let timer;
  function queue() {
    clearTimeout(timer);
    if (!detailHover.matches || modelGallery.dataset.mode !== "walkthroughs" || link.querySelector(".walk-detail")) return;
    timer = setTimeout(async () => {
      if (modelGallery.dataset.mode !== "walkthroughs" || modelGallery.inert) return;
      const detail = new Image(880,1375);
      detail.alt = "";
      detail.className = "walk-detail";
      detail.src = "assets/preview/detail-" + slug + "-light.webp?v=102";
      link.querySelector(".walk-preview").after(detail);
      try {
        await detail.decode();
        detail.classList.add("visible");
      } catch { detail.remove(); }
    }, 450);
  }
  link.addEventListener("pointerenter",queue);
  link.addEventListener("focus",queue);
  link.addEventListener("pointerleave",()=>clearTimeout(timer));
  link.addEventListener("blur",()=>clearTimeout(timer));
}
const experiences = projects.map(project => {
  const link = document.createElement("a");
  link.className = "work";
  link.innerHTML = `
    <span class="frame">
      <img src="assets/preview/model-${project.slug}-light.webp?v=${modelVersions[project.slug]}&amp;cover=104" alt="" width="1000" height="1562" loading="lazy" decoding="async">
      <svg class="orbit" viewBox="0 0 36 32" aria-hidden="true" fill="none" stroke-linejoin="round" stroke-linecap="round">
        <path d="m18 2 10 5.5v11L18 24 8 18.5v-11L18 2Zm0 22V13L8 7.5M18 13l10-5.5"/>
        <path d="M5 18c-2 1.1-3 2.5-3 4 0 3.4 7.2 6 16 6s16-2.6 16-6c0-1.5-1-2.9-3-4M14.5 25.5 18 28l-3.5 2.5"/>
      </svg>
      <svg class="orbit on-foot" viewBox="0 0 36 32" aria-hidden="true" fill="none" stroke-linejoin="round" stroke-linecap="round">
        <circle cx="21" cy="4" r="2.25"/>
        <path d="m10 15 2-5 7-2.2 3 5.5 5 1.8M19 8l-3 9 5 4 1.5 7M16 17l-3 7-4 3M8 21l-5 9h30l-5-9"/>
      </svg>
    </span>
    <h3>${project.title}</h3>
    <p class="work-type">${project.type}</p>`;
  modelGallery.append(link);
  const walk = walkthroughs[project.slug];
  if (walk) addWalkDetail(link,project.slug);
  return {project, link, walk, caption:link.querySelector("p")};
});

function showExperience(view) {
  const walking = view === "walkthroughs";
  modelGallery.dataset.mode = view;
  experienceButtons.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.experience === view));
  });
  for (const {project,link,walk,caption} of experiences) {
    link.hidden = walking && !walk;
    if (link.hidden) continue;
    if (walking && !link.querySelector(".walk-preview")) {
      const img = new Image(880,1375);
      img.className = "walk-preview";
      img.alt = "";
      img.decoding = "async";
      img.src = "assets/preview/walk-" + project.slug + "-light.webp?v=108";
      link.querySelector(".frame img").after(img);
    }
    link.href = projectLink(project, walking ? "from=walkthroughs" : "from=models") + (walking ? "#walkthrough" : "#model");
    link.setAttribute("aria-label",walking ? "Walk through " + project.title : "Explore " + project.title + " in 3D");
    caption.textContent = walking ? walk : project.type;
  }
}
experienceButtons.forEach(button => {
  const view = button.dataset.experience;
  const count = view === "models" ? experiences.length : experiences.filter(item=>item.walk).length;
  button.querySelector("sup").textContent = String(count).padStart(2,"0");
  button.addEventListener("click",() => {
    if (modelGallery.dataset.mode !== view) {
      showExperience(view);
      modelGallery.scrollLeft = 0;
      if (location.hash === "#models" || location.hash === "#walkthroughs") {
        history.replaceState(history.state,"","#" + view);
      }
    }
  });
});
showExperience("models");
journey.remember("models", () => ({
  layout: modelGallery.dataset.layout, mode: modelGallery.dataset.mode
}), data => {
  showExperience(data.mode || "models");
  document.querySelector('#models button[data-layout="' + data.layout + '"]')?.click();
});

// The photograph drifts a little against the pointer inside its frame.
const drift = matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
for (const row of document.querySelectorAll("#catalog .works")) {
  row.addEventListener("pointermove", event => {
    if (!drift.matches || event.pointerType === "touch") return;
    const cover = event.target.closest(".work");
    if (!cover) return;
    const box = cover.querySelector(".frame:not([hidden])").getBoundingClientRect();
    const side = (value, start, size) => Math.max(-1, Math.min(1, 2 * (value - start) / size - 1)).toFixed(3);
    cover.style.setProperty("--px", side(event.clientX, box.left, box.width));
    cover.style.setProperty("--py", side(event.clientY, box.top, box.height));
  }, {passive:true});
}

const modeButtons = document.querySelectorAll("#projects .switch [data-mode]");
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
    selectProject(data.selected,true);setView(data.activeView);
    document.querySelector('#projects button[data-layout="'+data.layout+'"]')?.click();
    gallery.scrollLeft=data.left;
    if(data.sheet!=null){
      if(data.paired)pair.click();
      else cards[data.sheet]?.detail.click();
      showPlate(data.sheet);
    }
  });
