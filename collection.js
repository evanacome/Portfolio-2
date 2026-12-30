"use strict";

// Each project contributes complete facing pairs in its own reading order.
function portfolioCollection() {
  const pages = [], sections = [];
  const front = (number, label, heading, note, links) => ({number, label, heading, note, links, src: pageFile(number), alt: label});
  sections.push({start: 0, label: "Cover"}, {start: 2, label: "Project index and about"});
  pages.push({blank: true, heading: "Architecture Portfolio", note: "2022 to 2026"},
    front(1, "Cover", "Architecture Portfolio", "2022 to 2026"),
    front(2, "Project index", "Project index", "Select a project to open its chapter.", frontMatter.index),
    front(3, "About", "Project index", "Select a project to open its chapter.", frontMatter.about));
  function append(work, book, group) {
    sections.push({start: pages.length, label: work.title, group});
    book.pages.forEach((page, offset) => {
      pages.push({...page, work, offset});
    });
  }
  const order = ["sana-nova", "wave-station", "velare", "catasta", "mercato-trigario", "paramorphic", "water-cherry"];
  order.forEach((slug, i) => {
    const work = projects.concat(pageProjects).find(project => project.slug === slug);
    append(work, projectPages(work, true), i === 0 ? "Projects" : null);
  });
  sections.push({start: pages.length, label: "Contact"});
  pages.push(front(108, "Contact", "Contact", "evan.acome@gmail.com", frontMatter.back),
    {blank: true, heading: "Contact", note: "evan.acome@gmail.com"});
  return {pages, sections};
}

function openCollection() {
  const {pages, sections} = portfolioCollection();
  const byId = id => document.getElementById(id);
  document.body.classList.add("collection");
  document.title = "Full Portfolio | Evan Acome";
  byId("reader").setAttribute("aria-label", "Full portfolio");
  siteBar("Full Portfolio");
  const workIndex = document.querySelector(".toc-links a");
  workIndex.href = "archive.html";
  workIndex.textContent = "Archive";
  byId("toc-model").remove();
  byId("following").href = "index.html";
  byId("following").textContent = "Home";

  function linkedPage() {
    const n = Number(location.hash.slice(1));
    return Math.max(0, pages.findIndex(leaf => leaf.number === n));
  }

  const reader = createReader({
    name: "Portfolio", pages, sections, numbered: 108,
    onPage(index) {
      const {work, number} = pages[index];
      // The project's name beside the page number opens its own page.
      byId("book-name").hidden = !work;
      if (work) {
        const link = document.createElement("a");
        link.href = projectLink(work);
        link.textContent = work.title;
        byId("book-name").replaceChildren(link);
      }
      const hash = "#" + (number || pages[index+1]?.number || 1);
      if (location.hash !== hash && (index || location.hash)) history.replaceState(history.state, "", hash);
    }
  });
  const column = createColumn({
    front: true, reader,
    books: ["sana-nova", "wave-station", "velare", "catasta", "mercato-trigario", "paramorphic", "water-cherry"]
      .map(slug => projects.concat(pageProjects).find(project => project.slug === slug))
  });
  reader.setVisible(true, linkedPage());
  column.setVisible(true);
  window.addEventListener("hashchange", () => reader.go(linkedPage()));
}
