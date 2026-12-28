"use strict";
// Phones read the portfolio as one column. The drawings are cropped from the
// printed sheets, and the captions are real text at a comfortable size.
function createColumn({books, next, front = false, start = 0, reader}) {
  const phone = matchMedia("(max-width:760px) and (orientation:portrait)");
  const room = document.getElementById("column");
  let visible = false, built = false, printed = false, on = false, place = 0;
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

  function bookButton(text) {
    const button = make("button", "as-book", text);
    button.type = "button";
    button.onclick = () => { printed = true; update(); };
    return button;
  }

  function chapter(work) {
    const section = make("section", "chapter");
    section.id = "read-" + work.slug;
    const {spreads, pages: sheets} = projectPages(work);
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
        if (!front) title.append(bookButton("View as a book"));
        part.append(title, ...pictures);
      } else {
        part.append(make("h3", "", heading), make("p", "", note), ...pictures);
      }
      if (i === all.length - 1) {
        const nav = make("nav", "enter");
        nav.setAttribute("aria-label", work.title + " in 3D");
        if (walkthroughs[work.slug]) nav.append(action(front ? projectLink(work) + "#walkthrough" : "#walkthrough", "Walk through", true));
        nav.append(action(front ? projectLink(work) + "#model" : "#model", "3D Model", !walkthroughs[work.slug]));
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
      cover.append(img, list, bookButton("View as a book"));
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
    if (start > 1 && !front) {
      const part = [...room.querySelectorAll(".part")].filter(item => Number(item.dataset.page) <= start).at(-1);
      if (part && part.previousElementSibling) requestAnimationFrame(() => part.scrollIntoView({behavior: "instant"}));
    }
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

  // A way back from the book on a phone held upright.
  const strip = make("div", "book-strip");
  const back = make("button", "", "Scrolling view");
  back.type = "button";
  back.onclick = () => { printed = false; update(); };
  strip.append(back, make("span", "", "Turn sideways for two pages"));
  document.getElementById("book-stage").before(strip);

  function update() {
    const was = on;
    on = visible && phone.matches && !printed;
    document.body.classList.toggle("in-column", on);
    document.body.classList.toggle("phone-book", visible && phone.matches && printed);
    room.hidden = !on;
    if (on && !built) build();
    else if (on && !was && reader) {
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
