(() => {
  const catalog = document.getElementById("catalog");
  const mouse = matchMedia("(min-width:761px) and (hover:hover) and (pointer:fine)");
  const reduce = matchMedia("(prefers-reduced-motion:reduce)");
  const decks = [...catalog.querySelectorAll(":scope > section")].map(section => {
    const row = section.querySelector(".works");
    const items = [...row.children];
    // Let the next image peek in on a phone without showing chopped words.
    const edges = "IntersectionObserver" in window && new IntersectionObserver(entries=>{
      for (const entry of entries)
        entry.target.toggleAttribute("data-edge",entry.intersectionRatio < .65);
    },{root:row,threshold:.65});
    items.forEach((item, index) => {
      if (edges) edges.observe(item);
      const depth = section.id === "projects" ? index : items.length - 1 - index;
      item.style.setProperty("--depth",depth);
      item.style.setProperty("--layer",items.length - depth);
    });
    return {
      id:section.id, section, row,
      button:section.querySelector(".catalog-toggle"),
      tools:section.querySelector(".catalog-tools")
    };
  });

  let active = null, preview = false;
  let enter, leave, protectUntil = 0, justClosed = null;
  function cancelTimers() {
    clearTimeout(enter);
    enter = null;
    clearTimeout(leave);
  }
  function display(next, how = "direct") {
    cancelTimers();
    const animate = mouse.matches && !reduce.matches && (how === "mouse" || how === "hover");
    catalog.toggleAttribute("data-motion", animate);
    preview = how === "hover";
    if (next === active) return;
    justClosed = !next && how === "mouse" && catalog.matches(":hover") ? active : null;
    active = next;
    if (next) catalog.dataset.open = next;
    else delete catalog.dataset.open;
    for (const deck of decks) {
      const expanded = next === deck.id;
      deck.button.setAttribute("aria-expanded",String(expanded));
      deck.row.inert = deck.tools.inert = !expanded;
      if (!expanded) {
        // Always return to a compact stack, even after reading the list.
        if (deck.row.dataset.layout !== "grid") deck.tools.querySelector('[data-layout="grid"]').click();
        if (deck.id === "models" && deck.row.dataset.mode !== "models") showExperience("models");
        deck.row.scrollLeft = 0;
      }
    }
    // A click aimed at the folded stack should never accidentally open a
    // project as its plates pass under the pointer.
    protectUntil = preview && animate ? performance.now() + 300 : 0;
  }
  for (const deck of decks) {
    const {button, id} = deck;
    // A selection keeps the expanded row in place even when the mouse leaves.
    deck.tools.addEventListener("click",()=>{preview=false;cancelTimers()});
    // Wait for intentional mouse movement so scrolling under a resting
    // cursor can't open a stack. Touch and keyboard use the button directly.
    button.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse" || !mouse.matches || active === id || enter || event.buttons) return;
      if (justClosed === id || (active && !preview)) return;
      enter = setTimeout(() => {
        enter = null;
        if (button.matches(":hover")) display(id,"hover");
      },active ? 200 : 100);
    });
    button.addEventListener("pointerleave",()=>{
      clearTimeout(enter);
      enter = null;
      if (justClosed === id) justClosed = null;
    });
    button.addEventListener("click",event=>{
      if (preview && active === id && event.detail && performance.now() < protectUntil) {
        preview=false;
        return;
      }
      display(active === id ? null : id, event.pointerType === "mouse" ? "mouse" : "direct");
    });
    deck.row.addEventListener("click",event=>{
      if (event.detail && performance.now()<protectUntil) {
        event.preventDefault();
        event.stopPropagation();
        preview=false;
      }
    },true);
  }
  catalog.addEventListener("pointerenter",()=>clearTimeout(leave));
  catalog.addEventListener("pointerleave",event=>{
    if (event.pointerType !== "mouse" || !preview) return;
    leave = setTimeout(()=>{
      if (preview && !catalog.matches(":hover,:focus-within") && !document.querySelector("dialog[open]"))
        display(null,"mouse");
    },210);
  });
  catalog.addEventListener("keydown",event=>{
    if (event.key !== "Escape" || !active) return;
    const opener=decks.find(deck=>deck.id===active).button;
    display(null);
    opener.focus({preventScroll:true});
  });
  mouse.addEventListener("change",()=>{
    cancelTimers();
    preview=false;
    catalog.removeAttribute("data-motion");
  });

  // Preserve existing section links and links to individual project covers.
  function destination(hash) {
    const id = hash.slice(1);
    if (id === "catalog") display(null);
    else if (id === "walkthroughs" || id === "models") {
      display("models");
      showExperience(id);
    }
    else if (decks.some(deck=>deck.id===id)) display(id);
    else if (decks[0].row.contains(document.getElementById(id))) display("projects");
  }
  document.addEventListener("click",event=>{
    const link=event.target.closest('a[href^="#"]');
    if (link && !event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey)
      destination(link.hash);
  });
  window.addEventListener("hashchange",()=>destination(location.hash));
  if (!journey.previous?.catalog) {
    if (requestedView==="drawings") display("projects");
    destination(location.hash);
  }
  journey.remember("catalog",()=>{
    const deck=decks.find(item=>item.id===active);
    return {active,left:deck?.row.scrollLeft || 0};
  },data=>{
    display(data.active);
    const deck=decks.find(item=>item.id===active);
    if (deck) deck.row.scrollLeft=data.left;
  });
})();
