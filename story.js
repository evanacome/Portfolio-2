"use strict";
// A project as one scrolling page: light text, white space and large drawings.
// The words and pictures come from stories.js.
function createStory({project, next, room, links}) {
  const story = stories[project.slug];
  const folder = "pages/scroll/" + project.slug + "/";
  const make = (tag, name, text) => {
    const node = document.createElement(tag);
    if (name) node.className = name;
    if (text) node.textContent = text;
    return node;
  };
  const sizes = {
    s: "(max-width:760px) 90vw, 600px", m: "(max-width:760px) 90vw, 860px", l: "(max-width:760px) 90vw, 860px", full: "(max-width:760px) 90vw, 1000px", edge: "(max-width:760px) 90vw, 1000px",
    tall: "(max-width:760px) 90vw, 860px", third: "(max-width:760px) 44vw, 320px", two: "(max-width:760px) 90vw, 480px", half: "(max-width:760px) 90vw, 500px"
  };

  // Words that stand beside parts of a drawing, placed by percent. A fourth value of 1 sets them right.
  function labels(item) {
    const layer = make("div", "labels");
    item.labels.forEach(([left, top, text, right]) => {
      const label = make("span", right ? "right" : "", text);
      label.style.left = left + "%";
      label.style.top = top + "%";
      layer.append(label);
    });
    return layer;
  }

  // Any picture opens at full size. A second tap moves closer to that spot.
  const viewer = make("dialog", "story-zoom");
  viewer.addEventListener("keydown", event => event.stopPropagation());
  function enlarge(item, name) {
    const pane = make("div", "pane"), sheet = make("div", "sheet"), img = new Image(), close = make("button", "", "Close");
    img.src = folder + item.src + ".webp";
    img.alt = name;
    const fit = () => Math.min(innerWidth * .96, innerHeight * .94 * item.w / item.h);
    let near = false;
    const size = () => { sheet.style.width = fit() * (near ? 2.5 : 1) + "px"; };
    img.onclick = event => {
      const box = img.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width, y = (event.clientY - box.top) / box.height;
      near = !near;
      img.classList.toggle("near", near);
      size();
      pane.scrollLeft = x * img.offsetWidth - pane.clientWidth / 2;
      pane.scrollTop = y * img.offsetHeight - pane.clientHeight / 2;
    };
    viewer.resized = size;
    close.type = "button";
    close.onclick = () => viewer.close();
    pane.onclick = event => { if (event.target === pane) viewer.close(); };
    size();
    sheet.append(img);
    if (item.labels) sheet.append(labels(item));
    pane.append(sheet);
    viewer.replaceChildren(pane, close);
    viewer.setAttribute("aria-label", name);
    viewer.showModal();
  }
  window.addEventListener("resize", () => { if (viewer.open) viewer.resized(); });

  // A wide drawing can carry a second, upright version for phones.
  const phone = matchMedia("(max-width:760px)");
  let first = true;
  function picture(item, size) {
    const figure = make("figure"), button = make("button", "plate"), img = new Image(item.w, item.h);
    const name = item.alt || item.cap;
    figure.style.setProperty("--shape", item.w / item.h);
    img.alt = name;
    img.decoding = "async";
    if (first) img.fetchPriority = "high"; else img.loading = "lazy";
    first = false;
    if (item.w > 1100) {
      img.sizes = sizes[size];
      img.srcset = folder + item.src + "-1000.webp 1000w, " + folder + item.src + ".webp " + item.w + "w";
    }
    img.src = folder + item.src + ".webp";
    button.type = "button";
    button.setAttribute("aria-label", "Enlarge: " + name);
    button.onclick = () => enlarge(item.phone && phone.matches ? item.phone : item, name);
    if (item.phone) {
      const upright = make("source"), both = make("picture");
      upright.media = phone.media;
      upright.srcset = folder + item.phone.src + ".webp";
      upright.width = item.phone.w;
      upright.height = item.phone.h;
      figure.classList.add("two-ways");
      figure.style.setProperty("--shape-phone", item.phone.w / item.phone.h);
      both.append(upright, img);
      button.append(both);
    } else button.append(img);
    if (item.labels) button.append(labels(item));
    if (item.tags) {
      const tags = make("div", "tags");
      item.tags.forEach(([left, text]) => {
        const tag = make("span", "", text);
        tag.style.left = left + "%";
        tags.append(tag);
      });
      figure.append(tags);
    }
    figure.append(button);
    if (item.cap) figure.append(make("figcaption", "", item.cap));
    return figure;
  }

  function row(item) {
    if (item.lead) return make("p", "lead", item.lead);
    if (item.heading) {
      const words = make("section", "words");
      words.append(make("h2", "", item.heading), make("p", "", item.text));
      return words;
    }
    if (item.set) {
      const set = make("div", "set " + item.name);
      set.style.setProperty("--cols", item.items.map(one => (one.w / one.h).toFixed(3) + "fr").join(" "));
      set.append(...item.items.map(one => picture(one, item.set === 2 ? "two" : "third")));
      return set;
    }
    if (item.pair) {
      const pair = make("div", "pair");
      pair.style.setProperty("--shape", item.pair[0].w / item.pair[0].h);
      pair.append(...item.pair.map(one => picture(one, "half")));
      return pair;
    }
    const figure = picture(item, item.wide);
    figure.classList.add("wide-" + item.wide);
    return figure;
  }

  let built = false;
  function build() {
    built = true;
    const head = make("header"), facts = make("ul");
    head.append(make("h1", "", project.title), make("p", "", project.type));
    story.facts.forEach(fact => facts.append(make("li", "", fact)));
    head.append(facts);
    const end = make("nav", "end");
    end.setAttribute("aria-label", "More of " + project.title);
    links.concat([[projectLink(next), "Next project: " + next.title]]).forEach(([href, text]) => {
      const link = make("a", "", text);
      link.href = href;
      end.append(link);
    });
    if (story.even) room.classList.add("even");
    if (story.edges) room.classList.add("edges");
    room.append(head, ...story.rows.map(row), end, viewer);
  }
  return {setVisible(on) {
    if (on && !built) build();
    if (!on && viewer.open) viewer.close();
    room.hidden = !on;
  }};
}
