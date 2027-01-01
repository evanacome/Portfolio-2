/* Paramorphic's viewer has no Cutaway or Help button of its own, and keeps its section slider in
   the Scene menu. This gives it the same buttons as the other models. Runs before the viewer. */
"use strict";
(() => {
  const find = id => document.getElementById(id);
  const cut = find("cutaway"), bar = find("cutbar"), help = find("help"), box = find("helpbox");
  const show = (button, panel, on) => { panel.hidden = !on; button.setAttribute("aria-expanded", on); };
  const close = () => { show(cut, bar, false); show(help, box, false); };
  const full = () => { const slider = find("cut"); slider.value = slider.max; slider.dispatchEvent(new Event("input", {bubbles: true})); };
  cut.onclick = () => {
    const on = bar.hidden;
    close();
    if (on) show(cut, bar, true); else if (find("flat").getAttribute("aria-pressed") === "true") find("flat").click(); else full();
  };
  find("shut").onclick = () => cut.click();
  help.onclick = () => { const on = box.hidden; if (on) close(); show(help, box, on); };
  find("close-help").onclick = () => show(help, box, false);
  addEventListener("keydown", event => { if (event.key === "Escape") show(help, box, false); });
  // The place bar appears once you have left the opening view. Plan is marked while it is on.
  const where = find("where"), place = find("location");
  const look = () => {
    place.classList.toggle("start", ["Installation", "Plan"].includes(where.textContent));
    find("flat").setAttribute("aria-pressed", where.textContent === "Plan");
  };
  new MutationObserver(look).observe(where, {childList: true, characterData: true, subtree: true});
  look();
})();
