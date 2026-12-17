"use strict";

// The original photographs stay in the gallery. Both readers use the same
// landscape pages exported from the Extra Work InDesign document.
function extraPages(project) {
  const pages = [], sections = [];
  for (const [left, right, heading, note] of project.spreads) {
    sections.push({start: pages.length, label: heading});
    for (const number of [left, right]) {
      const intro = number === 0;
      const caption = intro ? project.title :
        [number].flat().map(n => views[project.id][n-1]).join(". ");
      const description = intro
        ? [project.title, project.subtitle, project.text, project.outcome, project.place, project.term, project.credit].filter(Boolean).join(" ")
        : project.title + ", " + caption;
      const folio = String(pages.length + 1).padStart(2, "0");
      pages.push({
        project, caption, note, heading, intro,
        src: "pages/extra/" + project.id + "-" + folio + ".webp",
        alt: description
      });
    }
  }
  return {pages, sections};
}
