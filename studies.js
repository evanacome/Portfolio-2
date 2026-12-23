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
  velareSection: plate("velare-section", "Theatre and tower section", "The tower rises beside the historic auditorium. At street level, the lobby connects the two.", 11, "Street entrance"),
  catastaSite: plate("catasta-6", "Site axonometric", "The housing wraps around an open court, with smaller shared spaces along its edges.", 4),
  paramorphicExhibition: plate("paramorphic-2", "Exhibition concept", "Timber frames draw visitors into the exhibit. A low surface invites a closer look at a demonstration.", 4, "Four prototypes"),
  waterCherryAssembly: plate("water-cherry-4", "Exploded axonometric", "Lifting the roof and floor plates reveals the timber frame and the screens between the rooms and garden.", 6)
};
function previewCrop(sheet, focus, focusY, zoom) {
  return { ...sheet, focus, focusY, zoom };
}

const studies = {
  "sana-nova": {
    question: "How can a research center keep its garden open to the neighborhood?",
    cover: [
      ["Greenhouse", plate("sana-nova-8", "End elevation", "The greenhouse is visible through a break in the screen, with planting beds stacked behind the glass.", 9, "Greenhouse")],
      ["Street edge", pairedDrawings.sanaSite],
      ["Garden path", plate("sana-nova-10", "Landscape section", "As the ground falls away, the floor of the lab becomes a canopy over the public path.", 10, "Entry garden")]
    ],
    drawings: previewCrop(pairedDrawings.sanaSite, 46, 50, 117),
    computation: plate("sana-nova-17", "Solar study", "The summer solstice sun path traces the changing exposure of the two wings and the garden between them.", 13, "Perforated screen", 46)
  },
  "wave-station": {
    question: "What brings people to a station when they have no train to catch?",
    cover: [
      ["Park walk", plate("limen-concept", "Crossing the tracks", "The hall widens over the rail lines, linking Third Ward to Uptown. The curve of the roof leaves room for the park.", 4, "Park promenade")],
      ["Canopy", pairedDrawings.limenSite],
      ["Uptown", plate("limen-context", "Third Ward and Uptown", "The tracks divide two parts of Charlotte. Streets, blocks and green spaces trace the approaches to the station.", 3, "Through the frame")]
    ],
    drawings: previewCrop(pairedDrawings.limenSite, 54, 54, 127),
    computation: plate("limen-roof", "Roof geometry", "A triangular grid follows the roof as it narrows toward the park and widens over the platforms.", 19, "Station entrance", 39)
  },
  velare: {
    question: "What if the theatre curtain opened onto the street?",
    cover: [
      ["Balcony", plate("velare-gallery-section", "Gallery section", "The stair rises through the gallery, bringing visitors on the landing into view from the balcony.", 10, "Restaurant balcony")],
      ["Façade", pairedDrawings.velareSection],
      ["Theatre steps", plate("velare-context", "North Tryon Street", "The map traces two views along North Tryon, one looking into the Carolina Theatre and one looking back out to the street.", 3, "Lobby and mezzanine")]
    ],
    drawings: previewCrop(pairedDrawings.velareSection, 34, 84, 174),
    computation: plate("assets/velare-linework.png", "Façade geometry", "The control points trace the openings. The changing spacing of individual fins gives the façade its folds.", 5, "The curtain", 32)
  },
  catasta: {
    question: "How can a collection of private rooms share a front door?",
    cover: [
      ["Lower gallery", plate("catasta-4", "Circulation study", "The routes to the rooms, shops and shared services overlap around the open center.", 6)],
      ["Site axon", pairedDrawings.catastaSite],
      ["Upper stairs", plate("catasta-5", "Program by level", "The stair connects a café and study spaces on the first floor to the food court, gym and playroom above.", 8)]
    ],
    drawings: previewCrop(pairedDrawings.catastaSite, 44, 52, 132),
    computation: plate("catasta-5", "Program study", "The colored volumes locate services and shared spaces in relation to the repeated housing units.", 8, null, 38)
  },
  paramorphic: {
    question: "How many ways can timber and string support a chemistry exhibition?",
    cover: [
      ["Structure", plate("paramorphic-1", "Assembly sequence", "Repeated timber members form a frame. Tensioned string spans the gaps between them.", 4, "Timber & string")],
      ["Exhibition", pairedDrawings.paramorphicExhibition],
      ["Shade", plate("paramorphic-3", "Form studies", "Varying the angle and spacing of the timber members turns one frame into a seat, a display, a demonstration table or a canopy.", 4, "Shade")]
    ],
    drawings: previewCrop(pairedDrawings.paramorphicExhibition, 42, 56, 210),
    computation: plate("paramorphic-3", "Form studies", "The four groups compare variations for seating, demonstration, display and shade.", 4, "studies", 24)
  },
  "water-cherry": {
    question: "How does Kengo Kuma’s house frame the garden from one room to the next?",
    cover: [
      ["Garden", plate("water-cherry-11", "Room cutaway", "The cutaway opens a single room to show how the screen filters the view toward the garden.", 9, "Timber screens")],
      ["Pond", plate("water-cherry-3", "Courtyard cutaway", "Removing the roof reveals how the rooms face one another across the pond.", 8, "Pond and pine")],
      ["Screens", pairedDrawings.waterCherryAssembly]
    ],
    drawings: previewCrop(pairedDrawings.waterCherryAssembly, 32, 50, 100),
    computation: plate("water-cherry-4", "Exploded assembly", "Separating the roof, walls and floors tests how the reconstructed elements fit together.", 6)
  }
};

function studyModel(work, sheet) {
  let base = projectLink(work);
  if(sheet?.moment)base+=sheet.moment==="studies"?"&view=study":"&moment="+encodeURIComponent(sheet.moment);
  return base+"#model";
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
  reader.querySelector("#plate-book").href = projectLink(work) + "&page=" + sheet.page;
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
