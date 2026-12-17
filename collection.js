"use strict";

// Each project contributes complete facing pairs in its own reading order.
function portfolioCollection() {
  const pages = [], sections = [];
  function append(work, book, group) {
    sections.push({start: pages.length, label: work.title, group});
    book.pages.forEach((page, offset) => {
      pages.push({...page, work, offset});
    });
  }
  projects.forEach((work, i) => append(work, projectPages(work), i === 0 ? "Projects" : null));
  extraProjects.forEach((work, i) => append(work, extraPages(work), i === 0 ? "Extra Work" : null));
  return {pages, sections};
}

function openCollection() {
  const {pages, sections} = portfolioCollection();
  const byId = id => document.getElementById(id);
  document.body.classList.add("collection", "extra");
  document.title = "Full Portfolio | Evan Acome";
  byId("reader").setAttribute("aria-label", "Full portfolio");
  document.querySelector(".book-head .signature span").textContent = "Evan Acome / Portfolio";
  byId("book-back").textContent = "Projects";
  byId("book-gallery").textContent = "Project book";
  const workIndex = document.querySelector(".toc-links a");
  workIndex.href = "extra-work.html";
  workIndex.textContent = "Extra Work";
  byId("following").href = "index.html";
  byId("following").textContent = "Home";

  function linkedPage() {
    const n = Number(location.hash.slice(1));
    return Number.isInteger(n) && n > 0 && n <= pages.length ? n - 1 : 0;
  }

  const reader = createReader({
    name: "Portfolio", pages, sections,
    onPage(index) {
      const {work, offset} = pages[index];
      byId("book-name").textContent = work.title;
      byId("book-gallery").href = work.id
        ? bookLinkFor(work.id) + "#" + (offset + 1)
        : projectLink(work) + "&page=" + (offset + 1);
      byId("book-model").href = work.id ? "extra-work.html#" + work.id : projectLink(work) + "#model";
      byId("book-model").textContent = work.id ? "Extra Work" : "Explore 3D";
      const hash = "#" + (index + 1);
      if (location.hash !== hash && (index || location.hash)) history.replaceState(history.state, "", hash);
    }
  });
  reader.setVisible(true, linkedPage());
  window.addEventListener("hashchange", () => reader.go(linkedPage()));
}
