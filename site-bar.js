"use strict";
// The books open under the same top bar as the rest of the site. The name of the
// project on the page moves down beside the page number.
function siteBar(current) {
  const old = document.querySelector(".book-head"), bar = document.createElement("header");
  bar.className = "wheel-bar site-bar";
  bar.innerHTML = `<a class="wheel-name" href="index.html"><strong>Evan Acome</strong><span>Architecture &amp; Computation</span></a>
    <button id="menu" type="button" aria-expanded="false" aria-controls="tabs">Menu</button>
    <nav id="tabs" aria-label="Main">
      <a href="index.html#projects">Projects</a>
      <a href="index.html#computation">Computation</a>
      <a href="index.html#physical-models">Models</a>
      <a href="archive.html">Archive</a>
      <a href="about.html">About &amp; CV</a>
      <a href="project.html?work=all">Full Portfolio</a>
    </nav>`;
  const tab = [...bar.querySelectorAll("nav a")].find(a => a.textContent === current);
  tab.setAttribute("aria-current", "page");
  document.querySelector(".book-left").append(document.getElementById("book-name"));
  old.replaceWith(bar);
  const menu = bar.querySelector("#menu"), tabs = bar.querySelector("#tabs");
  const unfold = on => { tabs.classList.toggle("shown", on); menu.setAttribute("aria-expanded", String(on)); };
  menu.onclick = () => unfold(!tabs.classList.contains("shown"));
  document.addEventListener("click", event => { if (!event.target.closest(".wheel-bar")) unfold(false); });
  return tab;
}
