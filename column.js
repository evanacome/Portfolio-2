"use strict";
// A phone held upright opens the book to full spreads. Two other views sit beside it:
// one page at a time, and a scrolling column of the drawings with larger text.
function createColumn({books, next, front = false, reader}) {
  const phone = matchMedia("(max-width:760px) and (orientation:portrait)");
  const room = document.getElementById("column");
  let visible = false, built = false, on = false, place = 0;
  const views = {spreads: "Spreads", pages: "Single pages", scroll: "Scroll"};
  let mode = "spreads";
  // Keep the chosen view from one project to the next during a visit.
  try { if (Object.hasOwn(views, sessionStorage.bookView)) mode = sessionStorage.bookView; } catch {}
  const make = (tag, name, text) => {
    const node = document.createElement(tag);
    if (name) node.className = name;
    if (text) node.textContent = text;
    return node;
  };
  function action(href, text, solid) {
    const link = make("a", solid ? "solid" : "", text);
    link.href = href;
    return link;
  }

  function picture({src, w, h, cap, pan}, alt) {
    const figure = make("figure", pan ? "pan" : "");
    const frame = make(pan ? "div" : "button", "plate");
    const img = new Image(w, h);
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = cap || alt;
    img.src = src;
    frame.append(img);
    if (pan) {
      frame.tabIndex = 0;
      frame.setAttribute("role", "group");
      frame.setAttribute("aria-label", (cap || alt) + ". Scroll sideways");
      frame.style.setProperty("--wide", w / h);
    } else {
      frame.type = "button";
      frame.setAttribute("aria-label", "Enlarge " + (cap || alt));
      frame.onclick = () => enlarge(img.src, cap || alt, w / h);
    }
    figure.append(frame);
    if (cap) figure.append(make("figcaption", "", cap));
    return figure;
  }

  // The enlarged drawing fills the height of the screen and scrolls both ways.
  const viewer = make("dialog", "plate-zoom");
  document.body.append(viewer);
  viewer.onclick = event => { if (event.target.closest(".close")) viewer.close(); };
  function enlarge(src, alt, ratio) {
    const close = make("button", "close");
    close.setAttribute("aria-label", "Close drawing");
    const pane = make("div", "pane");
    const img = new Image();
    img.alt = alt;
    img.src = src;
    // Open with the whole drawing in view. A tap moves closer to that spot.
    let near = false;
    const fit = () => Math.min(innerWidth, innerHeight * .94 * ratio);
    const size = () => { img.style.width = fit() * (near ? 2.5 : 1) + "px"; };
    img.onclick = event => {
      const box = img.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width, y = (event.clientY - box.top) / box.height;
      near = !near;
      viewer.querySelector(".tip")?.remove();
      size();
      pane.scrollLeft = x * img.offsetWidth - pane.clientWidth / 2;
      pane.scrollTop = y * img.offsetHeight - pane.clientHeight / 2;
    };
    viewer.resized = size;
    size();
    const tip = make("p", "tip", "Tap to zoom");
    pane.append(img);
    viewer.replaceChildren(pane, tip, close);
    viewer.setAttribute("aria-label", alt);
    viewer.showModal();
  }

  window.addEventListener("resize", () => { if (viewer.open) viewer.resized?.(); });

  function chapter(work) {
    const section = make("section", "chapter");
    section.id = "read-" + work.slug;
    const {spreads, pages: sheets} = projectPages(work, front);
    spreads.forEach(({start, heading, note, figures}, i, all) => {
      const part = make("div", "part");
      part.dataset.page = start + 1;
      part.dataset.number = sheets[start].number;
      const pictures = figures.flatMap(item => {
        if (!item.set) return [picture(item, heading)];
        const set = make("div", "set");
        set.append(...item.set.map(one => picture(one, heading)));
        return [set];
      });
      if (i === 0) {
        const title = make("header", "opener");
        title.append(make(front ? "h2" : "h1", "", work.title), make("p", "", work.type),
          make("p", "lead", note));
        part.append(title, ...pictures);
      } else {
        part.append(make("h3", "", heading), make("p", "", note), ...pictures);
      }
      if (i === all.length - 1 && hasModel(work)) {
        const nav = make("nav", "enter");
        nav.setAttribute("aria-label", work.title + " in 3D");
        if (walkthroughs[work.slug]) nav.append(action(front ? projectLink(work) + "#walkthrough" : "#walkthrough", "Playable", true));
        nav.append(action(front ? projectLink(work) + "#model" : "#model", "Explorable", !walkthroughs[work.slug]));
        part.append(nav);
      }
      section.append(part);
    });
    return section;
  }

  function build() {
    built = true;
    if (front) {
      const cover = make("section", "front");
      const img = new Image(2376, 1836);
      img.src = pageFile(1);
      img.alt = "Architecture Portfolio, Evan Acome";
      const list = make("ol");
      books.forEach(work => {
        const item = make("li");
        const link = action("#read-" + work.slug, "");
        link.append(make("strong", "", work.title), make("span", "", work.type));
        link.onclick = event => {
          event.preventDefault();
          document.getElementById("read-" + work.slug).scrollIntoView();
        };
        item.append(link);
        list.append(item);
      });
      cover.append(img, list);
      room.append(cover);
    }
    room.append(...books.map(chapter));
    const end = make("nav", "end");
    if (next) end.append(action(projectLink(next) + "#portfolio", "Next: " + next.title));
    else end.append(action("mailto:evan.acome@gmail.com", "evan.acome@gmail.com"));
    const save = action("downloads/Evan-Acome-Portfolio.pdf", "Download the portfolio");
    save.download = "";
    end.append(save);
    room.append(end);
  }

  // The book and the column follow each other, so turning the phone sideways
  // and back keeps the reader on the same drawing.
  const parts = () => [...room.querySelectorAll(".part")];
  function follow() {
    if (!on) return;
    const line = innerHeight * .4;
    const part = parts().filter(item => item.getBoundingClientRect().top <= line).at(-1);
    place = part && !(front && scrollY < innerHeight * .5) ? Number(part.dataset.number) : 0;
  }
  window.addEventListener("scroll", follow, {passive: true});
  function scrollToPlace(number) {
    const all = parts(), part = all.filter(item => Number(item.dataset.number) <= number).at(-1);
    if (part && (front || part !== all[0])) part.scrollIntoView({behavior: "instant"});
    else window.scrollTo({top: 0, behavior: "instant"});
  }

  // The three views, in one row above the book.
  const strip = make("div", "book-strip");
  strip.setAttribute("role", "group");
  strip.setAttribute("aria-label", "How to view the book");
  const choices = Object.entries(views).map(([name, label]) => {
    const button = make("button", "", label);
    button.type = "button";
    button.onclick = () => {
      mode = name;
      try { sessionStorage.bookView = name; } catch {}
      update();
    };
    strip.append(button);
    return [name, button];
  });
  const stage = document.getElementById("book-stage");
  stage.before(strip);
  stage.append(make("p", "book-hint", "Turn your phone sideways for a bigger book"));

  function update() {
    const was = on, book = mode !== "scroll";
    on = visible && phone.matches && !book;
    document.body.classList.toggle("in-column", on);
    document.body.classList.toggle("phone-book", visible && phone.matches && book);
    document.body.classList.toggle("phone-spreads", visible && phone.matches && mode === "spreads");
    choices.forEach(([name, button]) => button.setAttribute("aria-pressed", String(name === mode)));
    room.hidden = !on;
    if (phone.matches && book) reader?.setFormat(mode === "pages" ? 1 : 2);
    if (on && !built) build();
    if (on && !was && reader) {
      const number = reader.number;
      requestAnimationFrame(() => scrollToPlace(number));
    } else if (was && !on && visible) {
      reader?.turnTo(place || 1);
      window.scrollTo({top: 0, behavior: "instant"});
    }
  }
  phone.addEventListener("change", update);
  return {setVisible(value) { visible = value; update(); }};
}
