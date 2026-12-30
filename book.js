// Shown under the opening page of each book, where the printed credits are small.
const projectCredits = {
  "sana-nova": "Master’s Studio Design Award. With Carly Ly-Hang and Alex Montgomery.",
  velare: "Design Excellence Award. With Danielle Heckler.",
  paramorphic: "Design Excellence Award for Aesthetic & Craft Merit. With Kimberly Truong, Carly Ly-Hang and Ali Chaaraoui.",
  "wave-station": "A proposal for Charlotte Gateway Station.",
  catasta: "Single-room occupancy housing in Wilmore, Charlotte.",
  "water-cherry": "Case study of a house by Kengo Kuma.",
  "mercato-trigario": "First scheme with Hilleary Wray and Calla Smith. Renders finished with Higgsfield."
};
// The Full Portfolio passes true for its own, sometimes shorter, chapter.
function projectPages(work, inPortfolio = false) {
  const pages = [], sections = [];
  const spreads = [];
  for (const [pair, heading, note, figures] of (!inPortfolio && ownChapters[work.slug]) || chapters[work.slug]) {
    sections.push({start: pages.length, label: heading});
    spreads.push({start: pages.length, heading, note, figures});
    for (const leaf of pair) {
      const alt = work.title + ", page " + (pages.length+1) + ", " + (leaf.label || heading);
      pages.push({...leaf, alt, heading, note, credits: pages.length < 2 ? projectCredits[work.slug] : ""});
    }
  }
  return {pages, sections, spreads};
}

function createBook(work, nextWork, onPage) {
  const $ = id => document.getElementById(id);
  const {pages, sections} = projectPages(work);
  if (hasModel(work)) $("book-model").href = modelLink(work);
  else { $("book-model").remove(); $("toc-model").remove(); }
  $("book-back").href = "index.html#" + work.slug;
  $("following").href = projectLink(nextWork);
  $("following").title = nextWork.title;
  return createReader({name: work.title, pages, sections, onPage});
}

// All books use the same fold, input and zoom behavior. A section can span
// several spreads, each with two printed pages or stacked plan sheets.
function createReader({name, pages, sections, onPage, numbered = 0}) {
  const $ = id => document.getElementById(id);
  const viewport = $("book-viewport"), paper = $("paper"), contents = $("book-contents");
  const prev = $("book-prev"), next = $("book-next");
  const compact = matchMedia("(max-aspect-ratio: 11/10)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const pad = n => String(n).padStart(2, "0");
  // A phone held upright opens to whole spreads too, however small.
  const phone = matchMedia("(max-width:760px) and (orientation:portrait)");
  let phoneCount = 2, manualFormat = false;
  let visible = false, count = 2, page = 0;
  const wanted = () => phone.matches ? phoneCount : manualFormat || (compact.matches ? 1 : 2);
  count = wanted();
  let width, height, turn = null, gesture = null, animation = 0, zoom = 1;
  const levels = [1, 1.6, 2.5, 4, 6];
  const title = (button, label) => {
    button.title = label;
    button.setAttribute("aria-label", label);
  };

  $("book-name").textContent = name;
  $("toc-button").onclick = () => contents.showModal();
  $("close-toc").onclick = () => contents.close();
  contents.onclick = e => {
    const r = contents.getBoundingClientRect();
    if (e.target.closest("a") || e.clientX < r.left || e.clientX > r.right ||
        e.clientY < r.top || e.clientY > r.bottom) contents.close();
  };
  sections.forEach(({start, label, group}, i) => {
    const end = sections[i+1]?.start ?? pages.length;
    const button = document.createElement("button");
    if (group) {
      const title = document.createElement("h3");
      title.textContent = group;
      $("chapters").append(title);
    }
    const range = document.createElement("span");
    const printed = pages.slice(start, end).filter(leaf => !leaf.blank).map((leaf, n) => numbered ? leaf.number : start+n+1);
    range.textContent = pad(printed[0]) + (printed.length < 2 ? "" : (printed.length > 2 ? " to " : " & ") + pad(printed.at(-1)));
    button.append(range, label);
    button.onclick = () => {
      contents.close();
      go(start);
    };
    $("chapters").append(button);
  });

  function sheet(i, side) {
    const leaf = document.createElement("div");
    leaf.className = "leaf " + side;
    // The cover and the back page face an empty table.
    if (pages[i].blank) {
      leaf.classList.add("nothing");
      return leaf;
    }
    // Keep the plan images at their native resolution for zooming.
    const pageInfo = pages[i];
    if (pageInfo.plans) {
      leaf.classList.add("plan-pair");
      leaf.dataset.planProject = pageInfo.planProject;
      if (pageInfo.side) leaf.classList.add("plan-recto");
      for (const plan of pageInfo.plans) {
        const row = document.createElement("figure");
        const label = document.createElement("figcaption");
        const [number, title] = plan.label.split(" · ");
        const marker = document.createElement("span");
        marker.textContent = number;
        label.append(marker, " " + title);
        const img = new Image();
        img.draggable = false;
        img.alt = plan.label + " floor plan";
        img.src = plan.src;
        row.append(img, label);
        leaf.append(row);
      }
      return leaf;
    }
    const img = new Image();
    if (pages[i].plate) img.className = "drawing-plate";
    img.draggable = false;
    img.alt = pages[i].alt;
    img.src = pages[i].src;
    leaf.append(img);
    return leaf;
  }

  // Keep the sheet edges on whole pixels, including where a drawing crosses the spine.
  function size() {
    const w = viewport.clientWidth, h = viewport.clientHeight;
    // Phones give the page all of the width they have.
    const gap = h < 420 ? 10 : w < 620 ? 16 : 32;
    const margin = phone.matches ? (count === 1 ? 0 : 5) : w < 720 ? 14 : Math.min(110, w * .059);
    const ratio = count === 1 && compact.matches ? (pages[page].portraitRatio || 22/17) : 22/17;
    width = Math.max(1, Math.floor(Math.min((w-2*margin)/count, (h-gap)*ratio)));
    height = Math.round(width/ratio);
    paper.style.width = Math.round(width*count*zoom) + "px";
    paper.style.height = Math.round(height*zoom) + "px";
    viewport.classList.toggle("magnified", zoom > 1);
    $("smaller").disabled = zoom === 1;
    $("bigger").disabled = zoom === levels.at(-1);
  }

  // Only the open pages have live links. The back of a turning page and
  // the pages underneath it must stay out of the keyboard focus order.
  function openSheet(i, side) {
    const leaf = sheet(i, side);
    const {links = [], work, offset} = pages[i];
    for (const {box, view, href, go: target, label} of links) {
      const link = document.createElement("a");
      link.className = "book-qr";
      [link.style.left, link.style.top, link.style.width, link.style.height] = box.map(n => n + "%");
      link.href = href || (view ? (work ? projectLink(work, "page=" + (offset+1)) : "") + "#" + view : "#" + target);
      link.setAttribute("aria-label", label);
      link.title = label;
      leaf.append(link);
    }
    return leaf;
  }

  function render() {
    size();
    paper.classList.toggle("single", count === 1);
    paper.replaceChildren(openSheet(page, "left"));
    if (count === 2) paper.append(openSheet(page+1, "right"));
    $("story-name").textContent = (count === 1 && pages[page].label) || pages[page].heading;
    // The opening page already prints its paragraph. Show the award and team there instead.
    $("story-note").textContent = pages[page].credits || (count === 1 && pages[page].singleNote) || pages[page].note;
    const shown = pages.slice(page, page+count).filter(leaf => !leaf.blank).map(leaf => pad(numbered ? leaf.number : pages.indexOf(leaf)+1));
    $("folio").textContent = shown.join(" & ") + " / " + pad(numbered || pages.length);
    paper.classList.toggle("half-left", count === 2 && !!pages[page+1].blank);
    paper.classList.toggle("half-right", count === 2 && !!pages[page].blank);
    center(page);
    $("folio").setAttribute("aria-live", "polite");
    $("chapters").querySelectorAll("button").forEach((btn, n) => {
      if (sections[n].start <= page && page < (sections[n+1]?.start ?? pages.length)) btn.setAttribute("aria-current","page");
      else btn.removeAttribute("aria-current");
    });
    prev.disabled = page === 0 || (count === 1 && !!pages[page-1].blank);
    next.disabled = page + count === pages.length || (count === 1 && !!pages[page+1].blank);
    title($("format"), count === 2 ? "Single page" : "Two-page spread");
    onPage?.(page);
    // Request just the adjacent leaves. Nothing else loads until the reader turns.
    for (let n = 0; n < count; n++) {
      for (const j of [page-count+n, page+count+n]) {
        if (j >= 0 && j < pages.length) {
          for (const image of pages[j].blank ? [] : pages[j].plans || [pages[j]]) {
            const nearby = new Image();
            nearby.fetchPriority = "low";
            nearby.src = image.src;
          }
        }
      }
    }
  }

  // On a phone the closed cover and back page rest in the middle of the screen
  // and slide over as the book opens.
  function center(n) {
    paper.classList.toggle("closed-front", count === 2 && !!pages[n].blank);
    paper.classList.toggle("closed-back", count === 2 && !!pages[n+1].blank);
  }

  function reset() {
    cancelAnimationFrame(animation);
    animation = 0;
    gesture = turn = null;
    zoom = 1;
    viewport.classList.remove("dragging");
  }

  function go(n) {
    reset();
    page = Math.max(0, Math.min(pages.length-count, n - n%count));
    if (count === 1 && pages[page].blank) page += page ? -1 : 1;
    render();
  }

  // The crease is a sloping line that moves from the paper's edge toward
  // the spine. Reflect the next leaf across that line to reveal its reverse.
  function begin(dir) {
    const target = page+dir*count;
    if (target < 0 || target >= pages.length || animation || (count === 1 && pages[target].blank)) return false;
    const forward = dir > 0;
    const face = count === 1 || !forward ? "left" : "right";
    const other = forward ? "left" : "right";
    const front = paper.querySelector("." + face);
    const beneath = sheet(target+(forward ? count-1 : 0), face);
    const back = count === 2 ? sheet(target+(forward ? 0 : 1), other) : document.createElement("div");
    back.classList.add("reverse");
    if (count === 1) {
      back.classList.add("blank");
      if (!forward) back.style.left = "100%";
    }
    back.setAttribute("aria-hidden","true");
    beneath.setAttribute("aria-hidden","true");
    front.before(beneath);
    const lift = document.createElement("div");
    lift.className = "lift";
    lift.append(back);
    paper.append(lift);
    turn = {dir, target, front, back, progress: 0};
    center(target);
    fold(0);
    return true;
  }

  function fold(t) {
    const {dir, front, back} = turn;
    turn.progress = t;
    const slope = .125 * Math.sin(Math.PI*t);
    const k = (1-t)*width + slope*height/2;
    const low = k - slope*height;
    const end = dir > 0 ? 0 : width;
    const top = end + dir*k, bottom = end + dir*low;
    front.style.clipPath = 'polygon('+end+'px 0,'+top+'px 0,'+bottom+'px 100%,'+end+'px 100%)';
    back.style.clipPath = 'polygon('+end+'px 0,'+(width-top)+'px 0,'+(width-bottom)+'px 100%,'+end+'px 100%)';
    const a = (1-slope*slope)/(1+slope*slope);
    const b = -dir*2*slope/(1+slope*slope);
    back.style.transformOrigin = dir > 0 ? "right center" : "left center";
    back.style.transform = 'matrix('+[a,b,-b,a,dir*(1+a)*(1-t)*width,dir*b*(1-t)*width].join(",")+')';
    back.style.setProperty("--edge", (t*width+slope*height/2)/Math.sqrt(1+slope*slope)+"px");
    back.style.setProperty("--angle", dir*(90-Math.atan(slope)*180/Math.PI)+"deg");
    back.style.setProperty("--depth", Math.sin(Math.PI*t));
  }

  function settle(complete) {
    if (!turn) return;
    const from = turn.progress, to = complete ? 1 : 0, start = performance.now();
    const duration = reduced.matches ? 0 : 140 + 495*Math.abs(to-from);
    function step(now) {
      const x = duration ? Math.min(1, Math.max(0, (now-start)/duration)) : 1;
      if (x >= 1) return go(complete ? turn.target : page);
      const t = from === 0 ? x*x*(3-2*x) : 1-Math.pow(1-x, 3);
      fold(from+(to-from)*t);
      animation = requestAnimationFrame(step);
    }
    step(start);
  }

  function move(dir) {
    if (turn || gesture) return;
    if (zoom > 1 || reduced.matches) return go(page+count*dir);
    if (begin(dir)) settle(true);
  }
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  $("format").onclick = () => {
    setFormat(count === 1 ? 2 : 1);
  };
  function setFormat(n) {
    if (phone.matches) phoneCount = n;
    else manualFormat = n;
    if (count === n) return;
    count = n;
    if (visible) go(page);
  }

  function magnify(level, point) {
    if (turn || gesture) return;
    const r = paper.getBoundingClientRect();
    const center = viewport.getBoundingClientRect();
    const x = ((point?.x ?? center.x+center.width/2) - r.left) / r.width;
    const y = ((point?.y ?? center.y+center.height/2) - r.top) / r.height;
    zoom = levels[Math.max(0, Math.min(levels.length-1, level))];
    size();
    viewport.scrollLeft = x*paper.offsetWidth - viewport.clientWidth/2;
    viewport.scrollTop = y*paper.offsetHeight - viewport.clientHeight/2;
  }
  $("bigger").onclick = () => magnify(levels.indexOf(zoom)+1);
  $("smaller").onclick = () => magnify(levels.indexOf(zoom)-1);
  const expand = $("expand");
  expand.hidden = !document.fullscreenEnabled;
  document.addEventListener("fullscreenchange", () => {
    title(expand, document.fullscreenElement ? "Exit full screen" : "Full screen");
  });
  expand.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { expand.hidden = true; }
  };

  paper.addEventListener("pointerdown", e => {
    if (turn || !e.isPrimary || e.button !== 0 || e.target.closest(".book-qr")) return;
    const r = paper.getBoundingClientRect();
    gesture = { x:e.clientX, y:e.clientY, id:e.pointerId, side:e.clientX < r.x+r.width/2 ? -1 : 1,
      left:viewport.scrollLeft, top:viewport.scrollTop, moved:false };
    paper.setPointerCapture(e.pointerId);
    viewport.classList.add("dragging");
  });
  paper.addEventListener("pointermove", e => {
    if (!gesture || e.pointerId !== gesture.id) return;
    const dx = e.clientX-gesture.x, dy = e.clientY-gesture.y;
    if (!gesture.moved && Math.hypot(dx,dy) < 6) return;
    gesture.moved = true;
    if (zoom > 1) {
      viewport.scrollLeft = gesture.left-dx;
      viewport.scrollTop = gesture.top-dy;
      return;
    }
    if (!turn && Math.abs(dx) > Math.abs(dy) && !reduced.matches) begin(dx < 0 ? 1 : -1);
    if (turn) fold(Math.max(0, Math.min(.995, -turn.dir*dx/(width*1.45))));
  });
  function release(e) {
    if (!gesture || e.pointerId !== gesture.id) return;
    const g = gesture, dx = e.clientX-g.x;
    gesture = null;
    viewport.classList.remove("dragging");
    const up = e.type === "pointerup";
    if (turn) return settle(up && -turn.dir*dx > Math.min(65,width*.14));
    if (!up) return;
    if (zoom > 1) {
      if (!g.moved) magnify(0);
    } else if (!g.moved) {
      if ((g.side < 0 && prev.disabled) || (g.side > 0 && next.disabled)) return;
      move(g.side);
    } else if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(e.clientY-g.y)) move(dx < 0 ? 1 : -1);
  }
  for (const name of ["pointerup","pointercancel","lostpointercapture"]) paper.addEventListener(name, release);
  paper.addEventListener("click", e => {
    const link = e.target.closest(".book-qr[href^='#']");
    if (!link || !/^#\d+$/.test(link.hash)) return;
    e.preventDefault();
    go(pages.findIndex(leaf => leaf.number === Number(link.hash.slice(1))));
  });
  viewport.addEventListener("wheel", e => {
    if (e.ctrlKey || e.metaKey || turn || !e.deltaY) return;
    if (zoom === 1 && e.deltaY < 0 && paper.contains(e.target)) {
      e.preventDefault();
      magnify(1, {x:e.clientX,y:e.clientY});
    }
  }, {passive:false});

  document.addEventListener("keydown", e => {
    if (!visible || contents.open || e.metaKey || e.ctrlKey || e.altKey) return;
    const bindings = { ArrowRight: () => move(1), ArrowLeft: () => move(-1),
      PageDown: () => move(1), PageUp: () => move(-1), Home: () => go(0),
      End: () => go(pages.length-1), "+": $("bigger").onclick, "=": $("bigger").onclick,
      "-": $("smaller").onclick, "0": () => magnify(0), Escape: () => magnify(0) };
    if (Object.hasOwn(bindings,e.key)) {
      e.preventDefault();
      bindings[e.key]();
    }
  });
  const resize = new ResizeObserver(() => {
    if (!visible) return;
    const format = wanted();
    if (count !== format) {
      count = format;
      go(page);
    } else if (turn) go(page);
    else size();
  });
  resize.observe(viewport);
  return { go, setFormat,
    get number() { return pages[page].number ?? pages[page+1]?.number ?? 0; },
    turnTo(number) { go(Math.max(0, pages.findIndex(leaf => leaf.number === number))); },
    setVisible(value, start = page) {
    visible = value;
    if (contents.open) contents.close();
    if (visible) go(start);
    else reset();
  }};
}
