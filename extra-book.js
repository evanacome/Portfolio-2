"use strict";

function openPortfolio(project) {
  document.title = project.title + " | Archive | Evan Acome";
  document.getElementById("reader").setAttribute("aria-label", project.title + " portfolio");
  siteBar("Archive").classList.add("back-to-work");
  for (const link of document.querySelectorAll(".back-to-work")) {
    link.href = "archive.html#" + project.id;
  }

  const {pages, sections} = extraPages(project);

  function linkedPage() {
    const n = Number(location.hash.slice(1));
    return Number.isInteger(n) && n > 0 && n <= pages.length ? n-1 : 0;
  }

  const reader = createReader({
    name: project.title, pages, sections,
    onPage(index) {
      const hash = "#" + (index+1);
      if (location.hash !== hash && (index || location.hash)) {
        history.replaceState(history.state, "", hash);
      }
    }
  });
  reader.setVisible(true, linkedPage());
  window.addEventListener("hashchange", () => reader.go(linkedPage()));
}

const selected = new URLSearchParams(location.search).get("work");
const project = extraProjects.find(item => item.id === selected);
if (project) openPortfolio(project);
else location.replace("archive.html");
