"use strict";
{
// Same six covers and order as the live home page.
const order = ["sana-nova", "wave-station", "velare", "catasta", "paramorphic", "water-cherry"];
const covers = {"sana-nova":["light",50], "wave-station":["park-walk",42], velare:["light",49], catasta:["kingston",50], paramorphic:["motion-light",50], "water-cherry":["light",44]};
const computed = {"sana-nova":"Filtering daylight", "wave-station":"Weaving the roof", velare:"Parting the veil", paramorphic:"Curves in tension"};
const lines = {
  "sana-nova":"How can a research center keep its garden open to the neighborhood?",
  "wave-station":"What brings people to a station when they have no train to catch?",
  velare:"What if the theatre curtain opened onto the street?",
  catasta:"How can a collection of private rooms share a front door?",
  paramorphic:"How many ways can timber and string support a chemistry exhibition?",
  "water-cherry":"How does Kengo Kuma’s house frame the garden from one room to the next?"
};
const list = order.map(slug => projects.find(p => p.slug === slug));
const count = list.length;
const $ = id => document.getElementById(id);
const wheel = $("wheel"), front = $("front"), opened = $("opened"), pane = $("pane"), names = $("names");
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const phone = matchMedia("(max-width:760px)");
const mod = n => ((n % count) + count) % count;
const cover = (p, width = 1280) => "assets/preview/" + p.slug + "-" + covers[p.slug][0] + "-" + width + ".webp";

const cards = list.map((p, i) => {
  const card = document.createElement("div"), img = new Image();
  card.className = "card";
  img.sizes = "(max-width:760px) 92vw, 52vw";
  img.srcset = cover(p, 768) + " 768w, " + cover(p) + " 1280w";
  img.src = cover(p);
  img.alt = "";
  img.draggable = false;
  img.style.objectPosition = covers[p.slug][1] + "% 50%";
  card.append(img);
  $("pictures").append(card);
  return card;
});
const labels = list.map((p, i) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = p.title;
  names.append(button);
  return button;
});

// "place" is where the wheel is, "goal" where it is heading. One whole step is one project.
let place = calm.matches ? 0 : -1, goal = 0, shown = -1, running = 0, last = 0, isOpen = false;
const angle = 37;
const across = () => document.body.dataset.way === "across";
let radius = 0, nameRadius = 0, noteRoom = 0;

function measure() {
  const height = cards[0].offsetHeight;
  radius = height * 1.09 / (2 * Math.tan(angle * Math.PI / 360));
  const size = parseFloat(getComputedStyle(labels[0]).fontSize);
  nameRadius = size * 3.5;
  noteRoom = phone.matches ? 0 : size * .35 + 58;
  draw();
}

// Sideways, the pictures stand on one ground line and the front one is the largest.
const sizes = [1, .43, .35, .28, .22];
const between = (stops, far) => { const i = Math.min(stops.length - 2, Math.floor(far)); return stops[i] + (stops[i + 1] - stops[i]) * (far - i); };
function drawAcross() {
  const width = cards[0].offsetWidth, gap = phone.matches ? 12 : 22, stops = [0];
  for (let i = 1; i < sizes.length; i++) stops.push(stops[i - 1] + (sizes[i - 1] + sizes[i]) * width / 2 + gap);
  for (let i = 0; i < count; i++) {
    const d = mod(i - place + count / 2) - count / 2, far = Math.abs(d);
    cards[i].style.visibility = "visible";
    cards[i].style.transform = `translateX(${Math.sign(d) * between(stops, far)}px) scale(${between(sizes, far)})`;
    cards[i].style.setProperty("--veil", Math.min(.5, far * .14).toFixed(3));
    const fade = 1 - far * 2.4;
    labels[i].style.transform = `translateX(${d * 90}px)`;
    labels[i].style.opacity = Math.max(0, fade).toFixed(3);
    labels[i].style.visibility = fade > .02 ? "visible" : "hidden";
  }
}
function drawDown() {
  for (let i = 0; i < count; i++) {
    const d = mod(i - place + count / 2) - count / 2, far = Math.abs(d);
    const card = cards[i], name = labels[i];
    card.style.visibility = far * angle < 88 ? "visible" : "hidden";
    card.style.transform = `translateZ(${-radius}px) rotateX(${-d * angle}deg) translateZ(${radius}px)`;
    card.style.setProperty("--veil", Math.min(.62, far * .5).toFixed(3));
    const turn = d * 25, rad = turn * Math.PI / 180;
    // Names below the front one move down to leave room for its note.
    const y = nameRadius * Math.sin(rad) + noteRoom * Math.max(0, Math.min(1, d));
    name.style.transform = `translateY(${y}px) scale(${(1 - far * .09).toFixed(3)})`;
    const fade = phone.matches ? 1 - far * 1.7 : far < 1 ? 1 - far * .68 : .32 * (2.6 - far) / 1.6;
    name.style.opacity = Math.max(0, fade).toFixed(3);
    name.style.visibility = fade > 0.02 ? "visible" : "hidden";
  }
}
function draw() {
  across() ? drawAcross() : drawDown();
  const near = mod(Math.round(place));
  if (near !== shown) {
    shown = near;
    $("front-line").textContent = lines[list[near].slug];
    $("front-type").textContent = list[near].type;
    $("front-open").setAttribute("aria-label", "Open " + list[near].title);
    labels.forEach((l, i) => i === near ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current"));
  }
  front.classList.toggle("turning", Math.abs(place - Math.round(place)) > .12);
}

function tick(now) {
  const dt = Math.min(50, now - last);
  last = now;
  place += (goal - place) * (1 - Math.exp(-dt / 210));
  if (Math.abs(goal - place) < .0008) place = goal;
  draw();
  running = place === goal ? 0 : requestAnimationFrame(tick);
}
function go(to) {
  goal = to;
  if (calm.matches) { place = goal = Math.round(goal); draw(); return; }
  if (!running) { last = performance.now(); running = requestAnimationFrame(tick); }
}
function step(by) { document.body.classList.add("turned"); go(Math.round(goal) + by); }
function rollTo(i) {
  document.body.classList.add("turned");
  const base = Math.round(goal);
  go(base + mod(i - base + count / 2) - count / 2);
}

// A mouse wheel moves one project per click. A trackpad turns the wheel freely, then it settles.
let rest = 0, lastWheel = 0, settle;
window.addEventListener("wheel", event => {
  if (isOpen || event.ctrlKey) return;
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
  document.body.classList.add("turned");
  go(goal + by);
  clearTimeout(settle);
  settle = setTimeout(land, 140);
}
function land() {
  const moved = goal - rest;
  go(Math.abs(moved) < .05 ? rest : moved > 0 ? Math.ceil(goal - .35 + (moved < .4 ? .35 : 0)) : Math.floor(goal + .35 - (moved > -.4 ? .35 : 0)));
  rest = goal;
}

const along = event => across() ? event.clientX : event.clientY;
const stride = () => across() ? cards[0].offsetWidth * .8 : cards[0].offsetHeight * 1.05;
document.querySelectorAll("#ways button").forEach(button => button.onclick = () => {
  document.body.dataset.way = button.dataset.way;
  document.querySelectorAll("#ways button").forEach(b => b.setAttribute("aria-pressed", String(b === button)));
  measure();
});

// Fingers and mouse drags turn it too.
let grip = null, dragged = false;
wheel.addEventListener("pointerdown", event => {
  if (event.button || isOpen) return;
  clearTimeout(settle);
  dragged = false;
  grip = {id:event.pointerId, y:along(event), from:goal, speed:0, t:event.timeStamp, at:along(event)};
});
window.addEventListener("pointermove", event => {
  if (!grip || event.pointerId !== grip.id) return;
  const travel = grip.y - along(event);
  if (Math.abs(travel) > 6) dragged = true;
  if (!dragged) return;
  document.body.classList.add("turned");
  const dt = Math.max(1, event.timeStamp - grip.t);
  grip.speed = .7 * (grip.at - along(event)) / dt + .3 * grip.speed;
  grip.t = event.timeStamp;
  grip.at = along(event);
  if (!calm.matches) go(grip.from + travel / stride());
});
function release(event) {
  if (!grip || event.pointerId !== grip.id) return;
  const {from, y, speed} = grip;
  grip = null;
  if (!dragged) return;
  const moved = (y - along(event)) / stride();
  let to = Math.round(from + moved + Math.max(-.8, Math.min(.8, speed * .35)));
  if (to === from && Math.abs(moved) > .1) to += Math.sign(moved);
  go(to);
  rest = goal;
}
window.addEventListener("pointerup", release);
window.addEventListener("pointercancel", release);

cards.forEach((card, i) => card.onclick = () => { if (!dragged) i === shown ? open(i) : rollTo(i); });
labels.forEach((label, i) => {
  label.onclick = () => { if (!dragged) i === shown && Math.abs(goal - place) < .3 ? open(i) : rollTo(i); };
});
$("front-open").onclick = () => open(shown);
window.addEventListener("keydown", event => {
  if (event.altKey || event.metaKey || event.ctrlKey) return;
  if (isOpen) { if (event.key === "Escape") leave(); return; }
  const by = {ArrowDown:1, ArrowRight:1, PageDown:1, ArrowUp:-1, ArrowLeft:-1, PageUp:-1}[event.key];
  if (!by) return;
  event.preventDefault();
  step(by);
  rest = goal;
});

// Opening a project: its picture grows into place and the three ways in appear beside it.
function choices(p) {
  const page = (document.documentElement.dataset.site || "") + projectPage(p.slug);
  const rows = [
    {name:"Portfolio", href:page + "#project", picture:cover(p), links:[["Project page", page + "#project"], ["Project book", page + "#portfolio"]]},
    {name:"Immersive", href:page + "#model", picture:"assets/preview/model-" + p.slug + "-light.webp",
      links:[["3D model", page + "#model"], ["Walkthrough", page + "#walkthrough", "assets/preview/walk-" + p.slug + "-light.webp"]]}
  ];
  if (computed[p.slug]) rows.push({name:"Computation", href:page + "#computation", picture:"axons/" + p.slug + "-plate.webp", links:[[computed[p.slug], page + "#computation"]]});
  return rows;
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
  const first = cover(p), focus = covers[p.slug][1] + "% 50%";
  $("choices").replaceChildren(...choices(p).map(row => {
    const li = document.createElement("li"), main = document.createElement("a"), more = document.createElement("p");
    main.className = "main-choice";
    main.href = row.href;
    main.textContent = row.name;
    const see = src => () => show(src, src === first ? focus : undefined);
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
  $("choices").onpointerleave = () => show(first, focus);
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
  if (write && location.hash !== "#" + p.slug) try { turning ? history.replaceState(history.state, "", "#" + p.slug) : history.pushState({wheel:1}, "", "#" + p.slug); } catch { location.hash = p.slug; }
}

async function close() {
  if (!isOpen) return;
  const i = shown, p = list[i];
  show(cover(p), covers[p.slug][1] + "% 50%");
  document.body.classList.remove("open");
  opened.hidden = true;
  if (!calm.matches) {
    growing?.cancel();
    growing = pane.animate([box(pane), box(cards[i])], slow);
    try { await growing.finished; } catch { return; }
  }
  pane.hidden = true;
  isOpen = false;
  labels[i].focus({preventScroll:true});
}
// Back in the browser and "All projects" do the same thing.
function leave() {
  if (history.state?.wheel) history.back();
  else { try { history.replaceState(null, "", location.pathname + location.search); } catch {} close(); }
}
$("back").onclick = leave;
function follow() {
  const i = order.indexOf(location.hash.slice(1));
  if (i < 0) close(); else open(i, false);
}
window.addEventListener("popstate", follow);
document.querySelector(".brand").onclick = event => { event.preventDefault(); if (isOpen) leave(); };

const menu = $("menu"), tabs = $("tabs");
const unfold = on => { tabs.classList.toggle("shown", on); menu.setAttribute("aria-expanded", String(on)); };
menu.onclick = () => unfold(!tabs.classList.contains("shown"));
document.addEventListener("click", event => { if (!event.target.closest("header")) unfold(false); });

window.addEventListener("resize", measure);
measure();
document.fonts?.ready.then(measure);
if (order.includes(location.hash.slice(1))) { place = goal = order.indexOf(location.hash.slice(1)); follow(); }
else cards[0].firstElementChild.decode().catch(() => {}).then(() => go(goal));
}
