(() => {
  // Portfolio and Immersive follow one another down the page, both always open.
  const rows = [...document.querySelectorAll("#catalog .works")];
  // Let the next image peek in on a phone without showing chopped words.
  if ("IntersectionObserver" in window) for (const row of rows) {
    const edges = new IntersectionObserver(entries => {
      for (const entry of entries)
        entry.target.toggleAttribute("data-edge", entry.intersectionRatio < .65);
    }, {root:row, threshold:.65});
    [...row.children].forEach(item => edges.observe(item));
  }
  // Links to the models or the walkthroughs also choose the matching covers.
  function destination(hash) {
    if (hash === "#models" || hash === "#walkthroughs") showExperience(hash.slice(1));
  }
  document.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && !event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey)
      destination(link.hash);
  });
  window.addEventListener("hashchange", () => destination(location.hash));
  if (!journey.previous?.catalog) destination(location.hash);
  journey.remember("catalog", () => ({left:rows.map(row => row.scrollLeft)}), data => {
    if (Array.isArray(data.left)) rows.forEach((row, i) => { row.scrollLeft = data.left[i] || 0; });
  });
})();
