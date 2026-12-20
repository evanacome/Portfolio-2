"use strict";
(()=>{
 for(const gallery of document.querySelectorAll(".works")){
  const layoutButtons=gallery.parentElement.querySelectorAll(".layouts [data-layout]");
  layoutButtons.forEach(button=>button.addEventListener("click",()=>{
    gallery.dataset.layout=button.dataset.layout;
    layoutButtons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
    gallery.scrollLeft=0;
  }));
 }
})();

// Reuse the live header so that the façade control, phone menu and focus
// stay connected. The slot preserves its original space on the cover.
(() => {
  const header = document.querySelector(".masthead");
  const slot = document.createElement("div");
  slot.className = "mast-slot";
  header.before(slot);
  slot.append(header);
  const sections = ["about","catalog","computations","cv"]
    .map(id=>document.getElementById(id)).filter(Boolean);
  const home = Boolean(document.querySelector(".opening"));
  const labels = {about:"about", catalog:"projects", computations:"computations", cv:"about"};
  const darkPage = document.body.classList.contains("computation");
  const links = [...header.querySelectorAll("nav a")];
  let baseline, lastY = scrollY, direction = 0, travel = 0, pending = 0, current;

  function measure() {
    const visible=header.classList.contains("revealed");
    header.classList.remove("floating","revealed");
    slot.style.height = "";
    const box = slot.getBoundingClientRect();
    baseline = box.bottom + scrollY;
    slot.style.height = box.height + "px";
    lastY = Math.max(0,scrollY);
    update();
    if (visible && header.classList.contains("floating")) header.classList.add("revealed");
  }

  function update() {
    pending = 0;
    const y = Math.max(0, Math.min(scrollY,document.documentElement.scrollHeight-innerHeight));
    const delta = y-lastY;
    lastY = y;
    if (delta && Math.sign(delta)!==direction) {
      direction = Math.sign(delta);
      travel = 0;
    }
    travel += Math.abs(delta);
    const floating = y > (direction<0 && header.classList.contains("revealed") ? 12 : baseline);
    if (floating !== header.classList.contains("floating")) {
      header.classList.toggle("floating",floating);
      header.classList.remove("revealed");
    }
    if (floating && travel >= 10 && !document.querySelector("dialog[open]")) {
      header.classList.toggle("revealed",direction < 0);
    }
    if (!home) return;
    const marker = Math.min(innerHeight*.24,180);
    let section = "", dark = false;
    for (const part of sections) {
      const rect = part.getBoundingClientRect();
      if (rect.top <= marker) section = labels[part.id];
      if (part.id==="computations") dark = rect.top<=54 && rect.bottom>26;
    }
    header.classList.toggle("on-black",dark);
    if (current===section) return;
    current = section;
    for (const a of [...links,...document.querySelectorAll("#site-menu nav a")]) {
      const selected = section && a.hash==="#"+section;
      if (selected) a.setAttribute("aria-current","location");
      else a.removeAttribute("aria-current");
    }
  }

  header.classList.toggle("on-black",darkPage);
  window.addEventListener("scroll",()=>{
    if (!pending) pending = requestAnimationFrame(update);
  },{passive:true});
  window.addEventListener("resize",measure);
  window.addEventListener("pageshow",measure);
  window.addEventListener("DOMContentLoaded",measure);
  header.addEventListener("focusin",event=>{
    if (header.classList.contains("floating") && event.target.matches(":focus-visible"))
      header.classList.add("revealed");
  });
})();
