"use strict";

// Old links to a specific spread still open the matching portfolio.
// A plain project fragment, including the CV link, stays on the overview.
function followSpreadLink() {
  const [id, number] = location.hash.slice(1).split("/");
  if (/^\d+$/.test(number) && extraProjects.some(item => item.id === id)) {
    location.replace(bookLinkFor(id) + "#" + number);
  }
}
followSpreadLink();
window.addEventListener("hashchange", followSpreadLink);

const viewer = document.querySelector("#viewer");
const canvas = viewer.querySelector(".canvas");
const detail = canvas.querySelector("img");
const zoom = viewer.querySelector("#zoom");
const directory = document.querySelector("#work-index");
const controls = document.querySelector("#gallery-controls");
const studies = [...document.querySelectorAll(".studies article")];
let openGallery;

function fitImage() {
  detail.removeAttribute("style");
  canvas.classList.remove("zoomed");
  zoom.textContent = "Zoom in";
}

function toggleZoom(point) {
  if (canvas.classList.contains("zoomed")) return fitImage();
  if (!detail.naturalWidth) return;
  const {width, height, left, top} = canvas.getBoundingClientRect();
  const scale = Math.min(width / detail.naturalWidth, height / detail.naturalHeight);
  const w = detail.naturalWidth * scale, h = detail.naturalHeight * scale;
  const x = point ? (point.clientX - left - (width - w) / 2) / w : .5;
  const y = point ? (point.clientY - top - (height - h) / 2) / h : .5;
  const factor = Math.max(2.5, Math.min(4, 1 / scale));
  canvas.classList.add("zoomed");
  detail.style.width = Math.max(width, w * factor) + "px";
  detail.style.height = Math.max(height, h * factor) + "px";
  canvas.scrollTo(x * w * factor - width / 2, y * h * factor - height / 2);
  zoom.textContent = "Fit image";
}

function updateControls(container, gallery) {
  const {index, captions} = gallery;
  container.querySelector(".description").textContent = captions[index];
  const count = n => String(n).padStart(2, "0");
  container.querySelector(".counter").textContent = count(index + 1) + " / " + count(captions.length);
}

function show(gallery, step = 0) {
  const {id, title, captions, figure, image} = gallery;
  gallery.index = (gallery.index + step + captions.length) % captions.length;
  const i = gallery.index;
  image.src = "assets/extra/" + id + "-" + (i + 1) + ".webp";
  image.alt = title + ", " + captions[i];
  image.classList.toggle("cover", i === 0);
  updateControls(figure, gallery);
  if (gallery === openGallery) {
    fitImage();
    detail.src = image.src;
    detail.alt = image.alt;
    updateControls(viewer, gallery);
  }
}

function wireGallery(container, target, getGallery) {
  container.append(controls.content.cloneNode(true));
  for (const button of container.querySelectorAll("[data-step]")) {
    button.addEventListener("click", () => show(getGallery(), Number(button.dataset.step)));
  }
  container.addEventListener("keydown", event => {
    if (canvas.classList.contains("zoomed") || event.altKey || event.metaKey) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      show(getGallery(), event.key === "ArrowRight" ? 1 : -1);
    }
  });
  let start;
  target.addEventListener("touchstart", event => {
    start = event.touches.length === 1 && !canvas.classList.contains("zoomed") ? event.touches[0] : null;
  }, {passive: true});
  target.addEventListener("touchend", event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX, dy = end.clientY - start.clientY;
    if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.4)) {
      if (event.cancelable) event.preventDefault();
      show(getGallery(), dx < 0 ? 1 : -1);
    }
    start = null;
  }, {passive: false});
}

wireGallery(viewer, canvas, () => openGallery);
viewer.querySelector(".close").addEventListener("click", () => viewer.close());
viewer.addEventListener("close", () => { fitImage(); openGallery = null; });
zoom.addEventListener("click", () => toggleZoom());
canvas.addEventListener("click", event => toggleZoom(event));
window.addEventListener("resize", fitImage);

const galleries=[];
for (const article of studies) {
  const id = article.id;
  const title = article.querySelector("h2").textContent;
  const link = document.createElement("a");
  const book = bookLinkFor(id);
  link.href = book;
  link.setAttribute("aria-label", title);
  link.title = "Open " + title + " portfolio";
  const thumb = new Image(240, 170);
  thumb.src = "assets/extra/" + id + "-1-thumb.webp";
  thumb.alt = "";
  const name = document.createElement("span");
  name.className = "name";
  name.textContent = title;
  const year = document.createElement("span");
  year.className = "year";
  year.textContent = article.querySelector("time").textContent;
  link.append(thumb, name, year);
  directory.append(link);

  const figure = document.createElement("figure");
  figure.setAttribute("aria-label", title + " gallery");
  const cover = document.createElement("a");
  cover.className = "book-cover";
  cover.href = book;
  cover.setAttribute("aria-label", "Open " + title + " portfolio");
  const image = new Image();
  if (article !== studies[0]) image.loading = "lazy";
  cover.append(image);
  figure.append(cover);
  article.prepend(figure);
  const gallery = {id, title, captions: views[id], figure, image, index: 0};
  galleries.push(gallery);
  wireGallery(figure, cover, () => gallery);

  const enlarge = document.querySelector("#enlarge-control").content.firstElementChild.cloneNode(true);
  enlarge.title = "Enlarge image";
  enlarge.setAttribute("aria-label", "Enlarge " + title + " image");
  figure.querySelector(".paging").prepend(enlarge);
  enlarge.addEventListener("click", () => {
    openGallery = gallery;
    viewer.querySelector("h2").textContent = title;
    show(gallery);
    viewer.showModal();
  });
  show(gallery);
}

// Fragment links work independently of the highlighted entry and browser history.
let current = -1;
function markCurrent() {
  const guide = window.innerHeight * .43;
  let index = studies.findLastIndex(article => article.getBoundingClientRect().top <= guide);
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) index = studies.length - 1;
  index = Math.max(0, index);
  if (current === index) return;
  directory.children[current]?.removeAttribute("aria-current");
  directory.children[index].setAttribute("aria-current", "location");
  current = index;
}

window.addEventListener("scroll", markCurrent, {passive: true});
window.addEventListener("resize", markCurrent);
markCurrent();
journey.remember("extra",()=>galleries.map(g=>g.index),indices=>galleries.forEach((g,i)=>show(g,(indices[i]||0)-g.index)));
