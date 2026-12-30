// The three entries in each cover follow the chosen crops in home.js.
// The page is the related spread in this project's book, not the full collection.
function plate(file, title, note, page, moment, focus = 50) {
  return { src: file.includes("/") ? file : "drawings/" + file + ".webp",
    title, note, page, moment, focus };
}

// Keep full sheets, captions and links identical wherever a drawing is reused.
// Only the vertical preview uses the position and magnification from the picker.
const pairedDrawings = {
  sanaSite: plate("sana-nova-9", "Site axonometric", "The labs face the street. The space between the two wings draws visitors toward the garden.", 4, "Perforated screen"),
  limenSite: plate("wave-station-1", "Station site plan", "The rail corridor cuts across the street grid. The station bridges the tracks and opens onto the park.", 7, "Station entrance"),
  velareSection: plate("velare-section", "Theatre and tower section", "The tower rises beside the historic auditorium. At street level, the lobby connects the two.", 7, "Street entrance"),
  catastaSite: plate("catasta-6", "Site axonometric", "The housing wraps around an open court, with smaller shared spaces along its edges.", 3),
  paramorphicExhibition: plate("paramorphic-2", "Exhibition concept", "Timber frames draw visitors into the exhibit. A low surface invites a closer look at a demonstration.", 9, "Four prototypes"),
  waterCherryAssembly: plate("water-cherry-4", "Exploded axonometric", "Lifting the roof and floor plates reveals the timber frame and the screens between the rooms and garden.", 10)
};
// Cover drawings come from the project pages, so both always show the same version.
function pageDrawing(slug, file, title, note, page, moment) {
  return plate("pages/scroll/" + slug + "/" + file + ".webp", title, note, page, moment);
}
function previewCrop(sheet, focus, focusY, zoom) {
  return { ...sheet, focus, focusY, zoom };
}

const studies = {
  "sana-nova": {
    question: "How can a research center keep its garden open to the neighborhood?",
    cover: [
      ["Greenhouse", pageDrawing("sana-nova", "vertical-garden", "A vertical garden", "Planting beds step up the edge of the greenhouse, floor by floor.", 10, "Greenhouse")],
      ["Street edge", pageDrawing("sana-nova", "opening", "The garden beneath the labs", "The lab wings lift off to show the public garden underneath, where people walk, picnic and garden.", 1, "Perforated screen")],
      ["Garden path", pageDrawing("sana-nova", "garden-axon", "Section axon", "The wings are cut open above the garden, showing the atrium stair and the greenhouse.", 1, "Entry garden")]
    ],
    drawings: previewCrop(pairedDrawings.sanaSite, 46, 50, 117),
    computation: plate("sana-nova-17", "Solar study", "The summer solstice sun path traces the changing exposure of the two wings and the garden between them.", 13, "Perforated screen", 46)
  },
  "wave-station": {
    question: "What brings people to a station when they have no train to catch?",
    cover: [
      ["Park walk", pageDrawing("wave-station", "above", "The station and the park", "Beyond the tracks, the roof dips toward a stage and a public lawn.", 2, "Park promenade")],
      ["Canopy", pageDrawing("wave-station", "shell", "One bay of the shell", "The columns and roof frame stand first. Strips of the shell come in by rail, then hang from the ring.", 14, "Station entrance")],
      ["Uptown", pageDrawing("wave-station", "map", "Third Ward and Uptown", "Buildings cover 21 percent of the sampled land in Third Ward and 63 percent in Uptown. The station sits at the railway between them.", 3, "Through the frame")]
    ],
    drawings: previewCrop(pairedDrawings.limenSite, 54, 54, 127),
    computation: plate("limen-roof", "Roof geometry", "A triangular grid follows the roof as it narrows toward the park and widens over the platforms.", 13, "Station entrance", 39)
  },
  velare: {
    question: "What if the theatre curtain opened onto the street?",
    cover: [
      ["Balcony", pageDrawing("velare", "section-gallery", "Section through the gallery", "Small rooms for art sit along the solid wall, and the middle stays open to the lobby.", 18, "Restaurant balcony")],
      ["Façade", pageDrawing("velare", "curtain", "Behind the fins", "A cutaway of the lower floors, with the fins parting around the balconies.", 6, "Street entrance")],
      ["Theatre steps", pageDrawing("velare", "section", "The tower and the theatre", "The tower rises beside the historic auditorium. The lobby connects the two at street level.", 7, "Lobby and mezzanine")]
    ],
    drawings: previewCrop(pairedDrawings.velareSection, 34, 84, 174),
    computation: plate("assets/velare-linework.png", "Façade geometry", "The control points trace the openings. The changing spacing of individual fins gives the façade its folds.", 4, "The curtain", 32)
  },
  catasta: {
    question: "How can a collection of private rooms share a front door?",
    cover: [
      ["Lower gallery", pageDrawing("catasta", "galleries", "The walk home", "Take away the rooms and the stairs, landings and open galleries still hold together.", 5)],
      ["Site axon", pageDrawing("catasta", "site", "Wilmore and South End", "Kingston runs past porches and pitched roofs. Across South Tryon, a single building can fill most of a block.", 3)],
      ["Upper stairs", pageDrawing("catasta", "section", "Section through the court", "Each pair of floors turns, so its roof becomes the next terrace.", 7)]
    ],
    drawings: previewCrop(pairedDrawings.catastaSite, 44, 52, 132),
    computation: plate("catasta-5", "Program study", "The colored volumes locate services and shared spaces in relation to the repeated housing units.", 11, null, 38)
  },
  paramorphic: {
    question: "How many ways can timber and string support a chemistry exhibition?",
    cover: [
      ["Structure", pageDrawing("paramorphic", "frame", "One timber frame", "Timber frames and taut strings form a bench, a display and a canopy.", 1, "Timber & string")],
      ["Exhibition", pageDrawing("paramorphic", "elevation", "Elevation", "Children can gather around a demonstration or watch from the low edge of the structure.", 13, "Four prototypes")],
      ["Shade", pageDrawing("paramorphic", "actions", "Form studies", "Studies for sitting, demonstrating, displaying and shading, tested one at a time before they were joined.", 7, "Shade")]
    ],
    drawings: previewCrop(pairedDrawings.paramorphicExhibition, 42, 56, 210),
    computation: plate("paramorphic-3", "Form studies", "The four groups compare variations for seating, demonstration, display and shade.", 3, "studies", 24)
  },
  "water-cherry": {
    question: "How does Kengo Kuma’s house frame the garden from one room to the next?",
    cover: [
      ["Garden", pageDrawing("water-cherry", "bath-axon", "The bath", "A wall of timber slats screens the bath from the garden.", 12, "Timber screens")],
      ["Pond", pageDrawing("water-cherry", "crossings", "Along the pond", "Separate pavilions connect along the water’s edge, under covered crossings.", 7, "Pond and pine")],
      ["Screens", pageDrawing("water-cherry", "bedroom", "The bedroom", "The room opens to the veranda through a line of posts and shoji.", 11)]
    ],
    drawings: previewCrop(pairedDrawings.waterCherryAssembly, 32, 50, 100),
    computation: plate("water-cherry-4", "Exploded assembly", "Separating the roof, walls and floors tests how the reconstructed elements fit together.", 10)
  }
};

function studyModel(work, sheet) {
  const query = !sheet?.moment ? "" : sheet.moment === "studies" ? "view=study" : "moment=" + encodeURIComponent(sheet.moment);
  return projectLink(work, query) + "#model";
}

// One full-resolution viewer serves both the three cover drawings and the six index studies.
const reader = document.querySelector("#plate-reader");
const viewport = reader.querySelector("#plate-window");
const print = reader.querySelector("#plate-image");
const fit = reader.querySelector("#plate-fit");
let sequence, position, drag;

function setScale(large, point) {
  const rect = print.getBoundingClientRect();
  const x = point ? (point.clientX - rect.left) / rect.width : .5;
  const y = point ? (point.clientY - rect.top) / rect.height : .5;
  const width = viewport.clientWidth, height = viewport.clientHeight;
  const ratio = print.naturalWidth / print.naturalHeight || 1;
  const scale = large ? (width < 700 ? 3 : 2.2) : 1;
  print.style.width = Math.min(width, height * ratio) * scale + "px";
  print.style.height = Math.min(height, width / ratio) * scale + "px";
  viewport.classList.toggle("zoomed", large);
  fit.textContent = large ? "Fit drawing" : "Zoom in";
  viewport.scrollLeft = x * print.offsetWidth - width / 2;
  viewport.scrollTop = y * print.offsetHeight - height / 2;
}

function showPlate(n) {
  position = (n + sequence.length) % sequence.length;
  const {work, sheet} = sequence[position];
  const label = work.title + " · " + sheet.title;
  reader.querySelector("#plate-project").textContent = work.title;
  reader.querySelector("#plate-title").textContent = sheet.title;
  reader.querySelector("#plate-caption").textContent = sheet.note;
  reader.querySelector("#plate-book").href = projectLink(work, "page=" + sheet.page);
  reader.querySelector("#plate-model").href = studyModel(work, sheet);
  print.alt = label;
  print.classList.toggle("fine-lines", sheet.src.endsWith(".png"));
  print.src = sheet.src;
  setScale(false);
}

function openPlates(items, at) {
  sequence = items;
  reader.showModal();
  showPlate(at);
}
print.onload = () => { if (reader.open) setScale(false); };
reader.querySelector(".close").onclick = () => reader.close();
reader.querySelector("#plate-prev").onclick = () => showPlate(position - 1);
reader.querySelector("#plate-next").onclick = () => showPlate(position + 1);
reader.onkeydown = event => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key) || event.altKey || event.metaKey) return;
  if (viewport.classList.contains("zoomed")) return;
  event.preventDefault();
  showPlate(position + (event.key === "ArrowRight" ? 1 : -1));
};
reader.addEventListener("close", () => { drag = null; });
window.addEventListener("resize", () => { if (reader.open) setScale(false); });
fit.onclick = () => setScale(!viewport.classList.contains("zoomed"));
print.addEventListener("pointerdown", event => {
  drag = null;
  if (event.pointerType !== "mouse" || event.button || !viewport.classList.contains("zoomed")) return;
  print.setPointerCapture(event.pointerId);
  drag = {x:event.clientX, y:event.clientY, left:viewport.scrollLeft, top:viewport.scrollTop};
});
print.addEventListener("pointermove", event => {
  if (!drag || !print.hasPointerCapture(event.pointerId)) return;
  const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
  if (Math.hypot(dx, dy) > 4) drag.moved = true;
  viewport.scrollTo(drag.left - dx, drag.top - dy);
});
print.onclick = event => {
  if (!drag?.moved) setScale(!viewport.classList.contains("zoomed"), event);
  drag = null;
};
let swipe;
viewport.addEventListener("touchstart", event => {
  swipe = event.touches.length === 1 && !viewport.classList.contains("zoomed") ? event.touches[0] : null;
}, {passive:true});
viewport.addEventListener("touchend", event => {
  if (!swipe) return;
  const dx = event.changedTouches[0].clientX - swipe.clientX;
  const dy = event.changedTouches[0].clientY - swipe.clientY;
  swipe = null;
  if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.4)) {
    if (event.cancelable) event.preventDefault();
    showPlate(position + (dx < 0 ? 1 : -1));
  }
}, {passive:false});
