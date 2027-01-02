"use strict";
{
// The order is in projects.js, shared with the project pages.
const order = wheelOrder;
const covers = {"sana-nova":["light",50], "wave-station":["park-walk",42], velare:["light",49], catasta:["kingston",50], paramorphic:["motion-light",50], "water-cherry":["light",44], "mercato-trigario":["light",50], "the-rise":["light",50], "garden-veils":["split",50]};
const computed = {"sana-nova":"Filtering daylight", "wave-station":"Weaving the roof", velare:"Parting the veil", paramorphic:"Curves in tension"};
// The computation wheel: name, project, what the study does, and where the working drawing lives.
const studyList = [
  {slug:"sana-nova", title:"Filtering daylight", type:"Sana Nova", line:"The screen shades the labs without closing them in. The size of each hole sets how much light gets through."},
  {slug:"wave-station", title:"Weaving the roof", type:"Limen Station", line:"One curve sets the height of every roof section."},
  {slug:"velare", title:"Parting the veil", type:"Velare", line:"We turned the theater curtain toward the street. Six points pull its folds open at the balconies."},
  {slug:"the-rise", title:"Tracing a ridge", type:"The Rise", line:"Tubes trace the mountain profile. One curve spaces them around a place to sit."},
  {slug:"paramorphic", title:"Curves in tension", type:"Paramorphic", line:"Straight threads between tilted timbers read as a curve. Each timber turns 10° from the last."},
  {slug:"designed-friction", title:"Framing a view", type:"Designed Friction", line:"The frames line up from one eye position. Step aside and the view slips apart."},
  {slug:"schwarz-diamond", title:"Unrolling a surface", type:"Schwarz Diamond", line:"A curved surface splits into 40 strips. Each one unrolls flat, gets its tabs, and joins its neighbors again.", link:"schwarz-diamond.html#computation"},
  {slug:"voronoi-canopy", title:"Growing a pattern", type:"Voronoi Canopy", line:"Scattered points divide each column into Voronoi cells. Every cell shrinks to make an opening."},
  {slug:"mercato-palinsesto", title:"Draping a weave", type:"Mercato Palinsesto", line:"A flat weave of timber drapes over three curved roofs and runs down into their columns. It began with Shigeru Ban’s Centre Pompidou-Metz."}
];
// The models wheel: name, credit, main photograph (small and large widths) and the part of it to keep in view.
// All of a model's photographs are on physical-models.html, made by tools/models-page.py.
const modelList = [
  {slug:"velare", title:"Velare", type:"With Danielle Heckler, Spring 2025", photo:["velare-corner-detail", 900, 900, 1800]},
  {slug:"paramorphic", title:"Paramorphic", type:"With Kimberly Truong, Carly Ly-Hang and Ali Chaaraoui, Fall 2025", photo:["paramorphic-net-detail", 900, 900, 1154]},
  {slug:"sana-nova", title:"Sana Nova", type:"With Carly Ly-Hang and Alex Montgomery", photo:["sana-nova-plan", 1000, 1000, 2200]},
  {slug:"catasta", title:"Catasta", type:"Team of four", photo:["catasta-galleries", 900, 704, 1409, 36]},
  {slug:"water-cherry", title:"Water Cherry House", type:"Study of a house by Kengo Kuma, Fall 2025", photo:["water-cherry-deck", 900, 900, 1800]},
  {slug:"cardboard-confessional", title:"Cardboard Confessional", type:"With Jack, Andrew, Lysander and Winni, Fall 2023", photo:["cardboard-confessional-booth-inside", 900, 679, 1357, 42]},
  {slug:"handbox", title:"Handbox", type:"First-year studio, Fall 2022", photo:["handbox-side", 900, 900, 1800, 87]}
];
const hashes = {projects:"#projects", computation:"#computation", models:"#physical-models"};
const modelLink = m => (document.documentElement.dataset.site || "") + "physical-models.html#" + m.slug;
const studyLink = s => s.link?.startsWith("https:") ? s.link : (document.documentElement.dataset.site || "") +
  (s.link ? s.link : computed[s.slug] ? projectPage(s.slug) + "#computation" : "computation.html#" + s.slug);
const list = order.map(slug => projects.concat(pageProjects).find(p => p.slug === slug)).map(p => p.wheel ? {...p, ...p.wheel} : p);
const $ = id => document.getElementById(id);
const wheel = $("wheel"), front = $("front"), opened = $("opened"), pane = $("pane"), names = $("names");
const framed = Boolean(document.documentElement.dataset.site); // The draft link shows this page inside another one.
// "calm" is on when the device asks for less motion, until the visitor presses "Play motion".
const lessMotion = matchMedia("(prefers-reduced-motion: reduce)"), root = document.documentElement;
const calm = {get matches() { return lessMotion.matches && !root.classList.contains("motion"); }};
const phone = matchMedia("(max-width:760px)");
const mod = n => ((n % count) + count) % count;
const cover = (p, width = 1280) => "assets/preview/" + p.slug + "-" + covers[p.slug][0] + "-" + width + ".webp";

// The three wheels share one mechanism. "deck" is the one on screen.
function build(items, kind) {
  const pictureGroup = document.createElement("div"), nameGroup = document.createElement("div");
  const cards = items.map(p => {
  const card = document.createElement("div"), img = new Image();
  card.className = "card";
  img.sizes = "(max-width:760px) 92vw, 52vw";
  if (kind === "computation") {
    img.loading = "lazy";
    img.src = window.plateData?.[p.slug] || "axons/" + p.slug + "-plate.webp";
    if (window.wheelCut) img.addEventListener("load", () => wheelCut.still(img), {once:true});
  } else if (kind === "models") {
    const [name, small, width, full, down = 50] = p.photo, base = "pages/models/" + name;
    img.loading = "lazy";
    img.style.objectPosition = "50% " + down + "%"; // How far down a tall photograph the card looks.
    img.srcset = `${base}-${small}.webp ${width}w, ${base}.webp ${full}w`;
    img.src = `${base}-${small}.webp`;
  } else {
    img.srcset = cover(p, 768) + " 768w, " + cover(p) + " 1280w";
    img.src = cover(p);
    img.style.objectPosition = covers[p.slug][1] + "% 50%";
  }
  img.alt = "";
  img.draggable = false;
  card.append(img);
  pictureGroup.append(card);
  return card;
});
const labels = items.map(p => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = p.title;
  nameGroup.append(button);
  return button;
  });
  $("pictures").append(pictureGroup);
  names.append(nameGroup);
  const made = {kind, items, cards, labels, groups:[pictureGroup, nameGroup], place:0};
  cards.forEach((card, i) => card.onclick = () => { if (!dragged) i === shown ? enter(i) : rollTo(i); });
  labels.forEach((label, i) => {
    label.onclick = () => { if (!dragged) i === shown && Math.abs(goal - place) < .3 ? enter(i) : rollTo(i); };
  });
  return made;
}
let grip = null, dragged = false;
const decks = {projects:build(list, "projects"), computation:build(studyList, "computation"), models:build(modelList, "models")};
let deck = decks.projects, {cards, labels} = deck, count = list.length;
[decks.computation, decks.models].forEach(d => d.groups.forEach(g => g.hidden = true));

// "place" is where the wheel is, "goal" where it is heading. One whole step is one project.
let place = calm.matches ? 0 : -1, goal = 0, shown = -1, running = 0, last = 0, isOpen = false;
let home = document.body.classList.contains("home"); // The greeting is on screen and the wheels wait behind it.
const angle = 37;
let radius = 0, nameRadius = 0, noteRoom = 0;

function measure() {
  const height = cards[0].offsetHeight;
  radius = height * (deck.kind === "computation" ? .97 : 1.09) / (2 * Math.tan(angle * Math.PI / 360));
  const size = parseFloat(getComputedStyle(labels[0]).fontSize);
  nameRadius = size * 3.5;
  noteRoom = phone.matches ? 0 : size * .35 + (deck.kind === "computation" ? 122 : 58);
  draw();
}

function draw() {
  for (let i = 0; i < count; i++) {
    const d = mod(i - place + count / 2) - count / 2, far = Math.abs(d);
    const card = cards[i], name = labels[i];
    card.style.visibility = far * angle < 88 ? "visible" : "hidden";
    card.style.transform = `translateZ(${-radius}px) rotateX(${-d * angle}deg) translateZ(${radius}px)`;
    // Only the front project keeps its color. The others drain to black and white and pale.
    card.style.setProperty("--grey-out", Math.min(1, far * 1.25).toFixed(3));
    card.style.setProperty("--veil", Math.min(.5, far * (deck.kind === "computation" ? .22 : .4)).toFixed(3));
    const turn = d * 25, rad = turn * Math.PI / 180;
    // Names below the front one move down to leave room for its note.
    const y = nameRadius * Math.sin(rad) + noteRoom * Math.max(0, Math.min(1, d));
    name.style.transform = `translateY(${y}px) scale(${(1 - far * .09).toFixed(3)})`;
    const fade = phone.matches ? 1 - far * 1.7 : far < 1 ? 1 - far * .68 : .32 * (2.6 - far) / 1.6;
    name.style.opacity = Math.max(0, fade).toFixed(3);
    name.style.visibility = fade > 0.02 ? "visible" : "hidden";
  }
  const near = mod(Math.round(place));
  if (near !== shown) {
    shown = near;
    const item = deck.items[near];
    $("front-type").textContent = item.type;
    $("front-line").textContent = item.line || "";
    $("front-open").setAttribute("aria-label", "Open " + item.title);
    if (deck.kind === "models") {
      const study = $("front-study");
      study.hidden = false;
      study.textContent = item.open || "See the photos";
      study.href = modelLink(item);
      study.setAttribute("aria-label", study.textContent + " of the " + item.title + " model");
    } else if (item.line) {
      $("front-study").textContent = "Open study";
      // A study without its own page yet shows its drawing and has no button.
      $("front-study").hidden = item.link === "";
      $("front-study").href = studyLink(item);
      $("front-study").setAttribute("aria-label", "Open the study " + item.title);
    }
    labels.forEach((l, i) => i === near ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current"));
  }
  front.classList.toggle("turning", Math.abs(place - Math.round(place)) > .12);
  move();
}

// The computation drawing in the middle moves. The others hold still in black and white.
function move() {
  if (home) return greet();
  const settled = Math.abs(place - Math.round(place)) < .015 && Math.abs(goal - place) < .03;
  if (deck.kind === "computation" && settled && !calm.matches && !wheel.classList.contains("swapping")) wheelMotion.play(cards[shown], deck.items[shown].slug);
  else wheelMotion.stop();
}
window.addEventListener("studymotion", () => { if (!running) move(); });

function tick(now) {
  const dt = Math.min(50, now - last);
  last = now;
  place += (goal - place) * (1 - Math.exp(-dt / 210));
  if (Math.abs(goal - place) < .0008) place = goal;
  draw();
  running = place === goal ? 0 : requestAnimationFrame(tick);
}
// A drag always moves the wheel with the finger, since the visitor sets the pace.
function go(to, byHand) {
  goal = to;
  if (calm.matches && !byHand) { place = goal = Math.round(goal); draw(); return; }
  if (!running) { last = performance.now(); running = requestAnimationFrame(tick); }
}
function step(by) { scrolled(); go(Math.round(goal) + by); }
function rollTo(i) {
  scrolled();
  const base = Math.round(goal);
  go(base + mod(i - base + count / 2) - count / 2);
}

// "Scroll" stands beside the front picture when someone first arrives on a wheel. It leaves as soon as they
// turn that wheel, or after a while, and doesn't come back once they have turned it.
const cue = $("cue"), turned = new Set();
try { if (!framed) (sessionStorage.getItem("turned") || "").split(" ").forEach(kind => turned.add(kind)); } catch {}
let cueing = 0;
function invite(wait) {
  clearTimeout(cueing);
  cue.classList.remove("shown");
  if (turned.has(deck.kind)) return;
  cueing = setTimeout(() => {
    cue.classList.add("shown");
    cueing = setTimeout(() => cue.classList.remove("shown"), 12000);
  }, wait);
}
function scrolled() {
  clearTimeout(cueing);
  cue.classList.remove("shown");
  if (turned.has(deck.kind)) return;
  turned.add(deck.kind);
  try { if (!framed) sessionStorage.setItem("turned", [...turned].join(" ").trim()); } catch {}
}

// A mouse wheel moves one project per click. A trackpad turns the wheel freely, then it settles.
let rest = 0, lastWheel = 0, settle;
window.addEventListener("wheel", event => {
  if (home || isOpen || event.ctrlKey) return;
  event.preventDefault();
  const delta = (Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX) * (event.deltaMode ? 33 : 1);
  const gap = event.timeStamp - lastWheel;
  lastWheel = event.timeStamp;
  if (!delta) return;
  if (gap > 45 && Math.abs(delta) >= 60 || calm.matches) {
    if (calm.matches && gap < 260) return;
    clearTimeout(settle);
    step(Math.sign(delta));
    rest = goal;
    return;
  }
  drift(Math.max(-90, Math.min(90, delta)) / 560);
}, {passive:false});
function drift(by) {
  scrolled();
  go(goal + by);
  clearTimeout(settle);
  settle = setTimeout(land, 140);
}
function land() {
  const moved = goal - rest;
  go(Math.abs(moved) < .05 ? rest : moved > 0 ? Math.ceil(goal - .35 + (moved < .4 ? .35 : 0)) : Math.floor(goal + .35 - (moved > -.4 ? .35 : 0)));
  rest = goal;
}

const stride = () => cards[0].offsetHeight * 1.05;

// Fingers and mouse drags turn it too.
wheel.addEventListener("pointerdown", event => {
  if (event.button || isOpen) return;
  clearTimeout(settle);
  dragged = false;
  grip = {id:event.pointerId, y:event.clientY, from:goal, speed:0, t:event.timeStamp, at:event.clientY};
});
window.addEventListener("pointermove", event => {
  if (!grip || event.pointerId !== grip.id) return;
  const travel = grip.y - event.clientY;
  if (Math.abs(travel) > 6) dragged = true;
  if (!dragged) return;
  scrolled();
  const dt = Math.max(1, event.timeStamp - grip.t);
  grip.speed = .7 * (grip.at - event.clientY) / dt + .3 * grip.speed;
  grip.t = event.timeStamp;
  grip.at = event.clientY;
  go(grip.from + travel / stride(), true);
});
function release(event) {
  if (!grip || event.pointerId !== grip.id) return;
  const {from, y, speed} = grip;
  grip = null;
  if (!dragged) return;
  const moved = (y - event.clientY) / stride();
  let to = Math.round(from + moved + Math.max(-.8, Math.min(.8, speed * .35)));
  if (to === from && Math.abs(moved) > .1) to += Math.sign(moved);
  go(to, true);
  rest = goal;
}
window.addEventListener("pointerup", release);
window.addEventListener("pointercancel", release);

// Coming back from a model's photographs returns to that model on the wheel.
$("front-study").addEventListener("click", () => {
  if (deck.kind === "models" && !framed) try { history.replaceState(history.state, "", "#model-" + deck.items[shown].slug); } catch {}
});

// The front picture opens its project, its working drawing, or its model's photographs.
function enter(i) { if (deck.kind === "projects") open(i); else if (deck.items[i].link !== "") $("front-study").click(); }

// The greeting. Its computation drawing moves too.
const hello = $("hello"), ways = [...document.querySelectorAll("[data-way]")];
function greet() {
  const still = document.querySelector("#ways .drawn .still");
  if (calm.matches) wheelMotion.stop(); else wheelMotion.play(still, "wave-station");
}
document.querySelector("#ways .drawn img").addEventListener("load", () => { if (home) greet(); });
function mark(kind) {
  document.querySelectorAll("[data-wheel]").forEach(a => a.dataset.wheel === kind ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
}
// Leaving the greeting: the picture that was clicked grows into the front of its wheel.
let flying;
function depart(kind, way) {
  const slug = way?.dataset.first, from = way && box(way.querySelector(".thumb"));
  home = false;
  wheelMotion.stop();
  if (slug) decks[kind].place = decks[kind].items.findIndex(p => p.slug === slug);
  cancelAnimationFrame(running);
  running = 0;
  deck = decks[kind];
  document.body.classList.toggle("dark", kind === "computation");
  document.body.classList.remove("home");
  mark(kind);
  use(0);
  if (!way || calm.matches) return;
  const copy = way.querySelector(".thumb").cloneNode(true), to = box(cards[mod(goal)]);
  const picture = copy.querySelector("img"), real = cards[mod(goal)].firstElementChild;
  copy.querySelector("canvas")?.remove();
  copy.classList.add("flying");
  document.body.append(copy);
  const landing = cards[mod(goal)];
  landing.classList.add("waiting"); // Only one copy of the picture shows at a time.
  flying?.remove();
  flying = copy;
  // The crop slides along with the frame, so nothing jumps when the wheel takes over.
  if (kind !== "computation") picture.animate([{objectPosition:getComputedStyle(picture).objectPosition}, {objectPosition:getComputedStyle(real).objectPosition}], {...slow, fill:"both"});
  const trip = copy.animate([from, to], {...slow, fill:"both"});
  Promise.race([trip.finished.catch(() => {}), new Promise(done => setTimeout(done, slow.duration + 200))])
    .then(() => real.decode().catch(() => {})).then(() => { landing.classList.remove("waiting"); copy.remove(); move(); });
}
function goHome(write = true) {
  if (isOpen) close(true);
  if (home) return;
  clearTimeout(settle);
  clearTimeout(swapping);
  wheel.classList.remove("swapping");
  flying?.remove();
  goal = place = rest = Math.round(goal);
  deck.place = goal;
  draw();
  wheelMotion.stop();
  home = true;
  clearTimeout(cueing);
  cue.classList.remove("shown");
  document.body.classList.remove("dark", "tall");
  document.body.classList.add("home");
  mark();
  if (write && !framed) try { history.pushState({}, "", location.pathname + location.search); } catch {}
  hello.scrollTop = 0;
  $("hello-name").focus({preventScroll:true});
  setTimeout(() => { if (home) greet(); }, 340); // After the wheel's own drawing has stopped.
}
ways.forEach(way => way.onclick = event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  depart(way.dataset.way, way);
  remember(way.dataset.way);
});
function remember(kind) { if (!framed) try { history.pushState({deck:kind}, "", hashes[kind]); } catch {} }

// The tabs swap one wheel for another. The page turns black for computation, as it does on the site.
let swapping = 0;
function swap(kind, write = true) {
  if (isOpen) close(true);
  if (home) { depart(kind); if (write) remember(kind); return; }
  if (deck.kind === kind) return;
  clearTimeout(settle);
  cancelAnimationFrame(running);
  running = 0;
  deck.place = Math.round(goal);
  deck = decks[kind];
  document.body.classList.toggle("dark", kind === "computation");
  mark(kind);
  if (write) remember(kind);
  wheelMotion.stop();
  clearTimeout(swapping);
  if (calm.matches) return use(0);
  wheel.classList.add("swapping");
  swapping = setTimeout(use, 380, .8);
}
// Puts the chosen wheel on screen, rolling in from "roll" steps away.
function use(roll) {
    const kind = deck.kind;
    wheel.setAttribute("aria-label", {projects:"Projects", computation:"Computation", models:"Physical models"}[kind]);
    document.body.classList.toggle("tall", kind === "computation");
    for (const one of Object.values(decks)) one.groups.forEach(g => g.hidden = one !== deck);
    ({cards, labels} = deck);
    count = cards.length;
    shown = -1;
    goal = rest = deck.place;
    place = calm.matches ? goal : goal - roll;
    $("front-open").hidden = kind !== "projects";
    $("front-study").hidden = kind === "projects";
    measure();
    go(goal);
    wheel.classList.remove("swapping");
    if (kind === "computation" && !calm.matches) wheelMotion.prepare();
    invite(1000); // Once the wheel has settled.
}
document.querySelectorAll("[data-wheel]").forEach(a => a.onclick = event => {
  event.preventDefault();
  unfold(false);
  swap(a.dataset.wheel);
});
$("front-open").onclick = () => open(shown);
window.addEventListener("keydown", event => {
  if (home || event.altKey || event.metaKey || event.ctrlKey) return;
  if (isOpen) { if (event.key === "Escape") leave(); return; }
  const by = {ArrowDown:1, ArrowRight:1, PageDown:1, ArrowUp:-1, ArrowLeft:-1, PageUp:-1}[event.key];
  if (!by) return;
  event.preventDefault();
  step(by);
  rest = goal;
});

// The 3D model and the walkthrough, under one name. Clicking it offers both.
function immersive(p, page) {
  const halves = [
    {name:"Explorable", say:"Turn the 3D model", href:page + "#model", picture:"assets/preview/model-" + p.slug + "-light.webp"},
    {name:"Playable", say:"Walk through it", href:page + "#walkthrough", picture:"assets/preview/walk-" + p.slug + "-light.webp"}
  ];
  return {name:"Immersive", href:halves[0].href, picture:halves[0].picture, halves, links:halves.map(half => [half.name, half.href, half.picture])};
}
// The picture parts in two: the building from outside, and from inside.
let joining = 0;
function part(halves) {
  let both = pane.querySelector(".halves");
  if (!both) {
    both = document.createElement("div");
    both.className = "halves";
    halves.forEach(half => {
      const a = document.createElement("a"), img = new Image(), name = document.createElement("strong"), say = document.createElement("span");
      a.href = half.href;
      img.src = half.picture;
      img.alt = "";
      name.textContent = half.name;
      say.textContent = half.say;
      if (framed) { a.target = "_blank"; a.rel = "noopener"; }
      a.append(img, name, say);
      both.append(a);
    });
    pane.append(both);
    both.offsetWidth;
  }
  clearTimeout(joining);
  pane.classList.add("parted");
  pane.removeAttribute("aria-hidden");
}

// Opening a project: its picture grows into place and the ways in appear beside it.
function choices(p) {
  const page = (document.documentElement.dataset.site || "") + projectPage(p.slug);
  const study = studyList.find(s => s.slug === p.slug);
  const studyRow = study && {name:"Computation", href:studyLink(study), picture:"axons/" + p.slug + "-plate.webp", links:[[study.title, studyLink(study)]]};
  // Without a 3D model there is the project page, its book if it has one, and a study if it has one.
  if (!projects.includes(p)) return [{name:p.row || "Portfolio", href:page + "#project", picture:p.row ? "assets/preview/" + p.slug + "-light-1280.webp" : cover(p), links:[["Project page", page + "#project"], ...(p.book ? [["Project book", page + "#portfolio"]] : [])]},
    p.more && {name:p.more[0], href:(document.documentElement.dataset.site || "") + p.more[1], picture:cover(p), links:[[p.more[2], (document.documentElement.dataset.site || "") + p.more[1]]]}, studyRow].filter(Boolean);
  const rows = [
    {name:"Portfolio", href:page + "#project", picture:cover(p), links:[["Project page", page + "#project"], ["Project book", page + "#portfolio"]]},
    immersive(p, page)
  ];
  return rows.concat(studyRow || []);
}
const pictures = new Map();
function show(src, position = "50% 50%") {
  if (!pictures.has(src)) {
    const img = new Image();
    img.className = "off";
    img.alt = "";
    img.src = src;
    img.style.objectPosition = position;
    pictures.set(src, img);
    pane.append(img);
    img.offsetWidth;
  }
  const img = pictures.get(src);
  show.wanted = src;
  img.decode().catch(() => {}).then(() => {
    if (show.wanted === src) for (const [key, one] of pictures) one.classList.toggle("off", key !== src);
  });
}
const box = el => { const r = el.getBoundingClientRect(); return {left:r.left + "px", top:r.top + "px", width:r.width + "px", height:r.height + "px", right:"auto", bottom:"auto"}; };
const slow = {duration:900, easing:"cubic-bezier(.6,.02,.16,1)"};
let growing;

function open(i, write = true) {
  const p = list[i], turning = isOpen;
  if (turning && i === shown) return;
  isOpen = true;
  clearTimeout(settle);
  goal = place = rest = Math.round(goal) + mod(i - Math.round(goal));
  draw();
  $("opened-name").textContent = p.title;
  $("opened-facts").textContent = (p.type + ", " + p.context).replaceAll(" · ", ", ");
  $("opened-about").textContent = p.text;
  const following = list[mod(i + 1)];
  $("next").textContent = "Next: " + following.title;
  $("next").onclick = () => open(mod(i + 1));
  if (!turning) { pictures.clear(); pane.replaceChildren(); }
  else pane.querySelector(".halves")?.remove();
  const first = cover(p), focus = covers[p.slug][1] + "% 50%";
  $("choices").replaceChildren(...choices(p).map(row => {
    const li = document.createElement("li"), main = document.createElement("a"), more = document.createElement("p");
    main.className = "main-choice";
    main.href = row.href;
    main.textContent = row.name;
    const see = src => () => {
      if (row.halves) return part(row.halves);
      const join = () => {
        pane.classList.remove("parted");
        pane.setAttribute("aria-hidden", "true");
        show(src, src === first ? focus : undefined);
      };
      // Crossing another row on the way to the two pictures doesn't close them.
      clearTimeout(joining);
      if (pane.classList.contains("parted")) joining = setTimeout(join, 260); else join();
    };
    if (row.halves) {
      li.className = "strong";
      main.setAttribute("role", "button");
      main.onclick = event => { event.preventDefault(); part(row.halves); pane.querySelector(".halves a").focus({preventScroll:true}); };
      main.onkeydown = event => { if (event.key === " ") main.onclick(event); };
    }
    main.onpointerenter = main.onfocus = see(row.picture);
    li.onpointerenter = see(row.picture);
    row.links.forEach(([text, href, picture]) => {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = text;
      a.onpointerenter = a.onfocus = see(picture || row.picture);
      more.append(a);
    });
    li.append(main, more);
    return li;
  }));
  if (framed) $("choices").querySelectorAll("a").forEach(a => { a.target = "_blank"; a.rel = "noopener"; });
  $("choices").onpointerleave = () => { clearTimeout(joining); if (!pane.classList.contains("parted")) show(first, focus); };
  pane.classList.remove("parted");
  pane.setAttribute("aria-hidden", "true");
  const from = box(cards[i]);
  pane.hidden = opened.hidden = false;
  opened.scrollTop = 0;
  show(first, focus);
  if (!turning) pictures.get(first).classList.remove("off");
  opened.classList.remove("enter");
  opened.offsetWidth;
  opened.classList.add("enter");
  document.body.classList.add("open");
  if (!turning) growing?.cancel();
  if (!calm.matches && !turning) growing = pane.animate([from, box(pane)], slow);
  $("opened-name").focus({preventScroll:true});
  // Fetch the other pictures now, so moving along the list answers at once.
  setTimeout(() => choices(p).forEach(row => { new Image().src = row.picture; }), 900);
  if (write && !framed && location.hash !== "#" + p.slug) try { turning ? history.replaceState(history.state, "", "#" + p.slug) : history.pushState({wheel:1}, "", "#" + p.slug); } catch { location.hash = p.slug; }
}

async function close(quick) {
  if (!isOpen) return;
  if (opened.hidden) return;
  const i = shown, p = list[i];
  pane.classList.remove("parted");
  pane.setAttribute("aria-hidden", "true");
  show(cover(p), covers[p.slug][1] + "% 50%");
  document.body.classList.remove("open");
  opened.hidden = true;
  if (!calm.matches && !quick) {
    growing?.cancel();
    growing = pane.animate([box(pane), box(cards[i])], slow);
    await Promise.race([growing.finished.catch(() => {}), new Promise(done => setTimeout(done, slow.duration + 200))]);
    if (!opened.hidden) return;
  }
  pane.hidden = true;
  isOpen = false;
  if (!quick) labels[i].focus({preventScroll:true});
}
// "All projects" closes the project itself and never waits for the browser's history,
// which some frames ignore.
function leave() {
  if (!framed) try { history.replaceState(null, "", "#projects"); } catch {}
  close();
}
$("back").onclick = leave;
function follow() {
  if (location.hash.length < 2) return goHome(false);
  if (location.hash === hashes.computation) return swap("computation", false);
  if (location.hash === hashes.models) return swap("models", false);
  const model = modelList.findIndex(m => "#model-" + m.slug === location.hash);
  if (model >= 0) {
    if (deck.kind === "models") return rollTo(model);
    decks.models.place = model;
    return swap("models", false);
  }
  const i = order.indexOf(location.hash.slice(1));
  swap("projects", false);
  if (i < 0) close(); else open(i, false);
}
if (!framed) window.addEventListener("popstate", follow);
document.querySelector(".brand").onclick = event => { event.preventDefault(); goHome(); };

// Reduce Motion on the device holds the page still. This button lets the visitor play it anyway.
const player = $("motion");
function sayMotion() { player.textContent = calm.matches ? "Play motion" : "Pause motion"; }
player.onclick = () => {
  const on = root.classList.toggle("motion");
  try { on ? localStorage.setItem("motion", "on") : localStorage.removeItem("motion"); } catch {}
  changeMotion();
};
function changeMotion() {
  sayMotion();
  if (!calm.matches) wheelMotion.prepare();
  move();
  window.dispatchEvent(new Event("motionchange"));
}
lessMotion.addEventListener("change", changeMotion);
sayMotion();

const menu = $("menu"), tabs = $("tabs");
const unfold = on => { tabs.classList.toggle("shown", on); menu.setAttribute("aria-expanded", String(on)); };
menu.onclick = () => unfold(!tabs.classList.contains("shown"));
document.addEventListener("click", event => { if (!event.target.closest("header")) unfold(false); });

// Fetch the drawings once the page is quiet, so the tab answers at once.
window.addEventListener("load", () => setTimeout(() => { [decks.computation, decks.models].forEach(d => d.cards.forEach(c => { c.firstElementChild.loading = "eager"; })); if (!calm.matches) wheelMotion.prepare(); }, 600));
window.addEventListener("resize", () => { measure(); wheelMotion.resize(); });
measure();
document.fonts?.ready.then(measure);
if (!home && !/^#(computation|physical-models|model-)/.test(location.hash)) { mark("projects"); invite(1600); }
if (framed) document.querySelectorAll("#ways a:not([data-way]), nav a:not([data-wheel],[data-own]), #front-study").forEach(a => { a.target = "_blank"; a.rel = "noopener"; });
if (!framed && order.includes(location.hash.slice(1))) { place = goal = order.indexOf(location.hash.slice(1)); follow(); }
else if (/^#(computation|physical-models|model-.+)$/.test(location.hash)) { goal = 0; follow(); if (deck.kind === "projects") go(0); }
else if (home) { place = goal; draw(); }
else cards[0].firstElementChild.decode().catch(() => {}).then(() => go(goal));
}
