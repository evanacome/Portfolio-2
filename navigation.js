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
 const contact = document.getElementById("contact");
document.getElementById("contact-button").addEventListener("click", () => contact.showModal());
contact.addEventListener("click", e => {
  const bounds = contact.getBoundingClientRect();
  if (e.target === contact && (e.clientX < bounds.left || e.clientX > bounds.right ||
      e.clientY < bounds.top || e.clientY > bounds.bottom)) contact.close();
});
})();
