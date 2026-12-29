"use strict";
// A model photograph opens large. Arrow keys, the arrows or a swipe go through the page.
(() => {
  const links = [...document.querySelectorAll(".row a")];
  const dialog = document.getElementById("model-photo");
  const image = dialog.querySelector("img");
  // "All models" goes back to the wheel, at the model this page was opened on.
  const back = document.querySelector(".to-wheel"), from = location.hash.slice(1);
  if (from && document.querySelector("main > section#" + CSS.escape(from))) back.href = "index.html#model-" + from;
  let at = 0, startX = null;
  function show(i) {
    at = (i + links.length) % links.length;
    image.src = links[at].href;
    image.alt = links[at].firstElementChild.alt;
  }
  links.forEach((link, i) => link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    show(i);
    dialog.showModal();
  }));
  dialog.addEventListener("click", event => {
    const step = event.target.closest("[data-step]");
    if (step) show(at + Number(step.dataset.step));
    else dialog.close();
  });
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") show(at + 1);
    if (event.key === "ArrowLeft") show(at - 1);
  });
  dialog.addEventListener("pointerdown", event => { startX = event.pointerType === "touch" ? event.clientX : null; });
  dialog.addEventListener("touchend", event => {
    const moved = startX === null ? 0 : event.changedTouches[0].clientX - startX;
    if (Math.abs(moved) < 45) return;
    event.preventDefault();
    show(at + (moved < 0 ? 1 : -1));
  });
  dialog.addEventListener("close", () => { image.removeAttribute("src"); links[at].focus({preventScroll:true}); links[at].scrollIntoView({block:"nearest"}); });
})();
