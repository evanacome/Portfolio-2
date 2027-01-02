// The realistic model, opened by itself or inside the drawing (index.html).
// By itself it keeps the usual loading screen. Inside the drawing it starts quietly, takes over the drawing's view, and gives the view back.
(() => {
  if (parent === window || !new URLSearchParams(location.search).has("drawn")) {
    document.write('<script src="../model-loading.js?v=70" data-model="velare" data-title="Velare"><\/script>');
    return;
  }
  const style = document.createElement("style");
  // The drawing's page has the links and the Drawing / Realistic switch, so leave room for it at the top.
  style.textContent = `html[data-hud] body header a, html[data-hud] body:not(.focused) header #project {display:none!important}
    html[data-hud] body #rooms32 {top:calc(var(--edge) + 58px)!important}
    @media (max-width:770px) {html[data-hud] body nav {top:calc(var(--edge) + 58px)!important} html[data-hud] body #rooms32 {top:calc(var(--edge) + 116px)!important}}`;
  document.head.append(style);
  const up = message => parent.postMessage({velare: message}, location.origin);
  const after = (n, go) => n ? requestAnimationFrame(() => after(n - 1, go)) : go();
  addEventListener("message", e => {
    if (e.source !== parent || e.origin !== location.origin || !e.data || !e.data.velare || !window.realistic) return;
    const m = e.data.velare;
    if (m.show) {window.hold = false; realistic.set(m.show); after(3, () => up({shown: true}))}
    if (m.hide) {window.hold = true; up({state: realistic.get()})}
  });
  document.addEventListener("DOMContentLoaded", () => {
    for (const tag of document.querySelectorAll('script[type="text/arrive"]')) {
      const next = document.createElement("script");
      next.src = tag.dataset.src;
      tag.replaceWith(next);
    }
  });
  const wait = () => {
    if (window.realistic && document.body.classList.contains("ready")) {window.hold = true; up({ready: true})}
    else if (document.body && document.body.classList.contains("gallery")) up({failed: true});
    else setTimeout(wait, 120);
  };
  wait();
})();
