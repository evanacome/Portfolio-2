"use strict";
// Shared drafting for the studies made from the class Rhino models: Schwarz Diamond and
// Voronoi Canopy. The full viewer hands over the same pose, inputs and size as it does
// to process-ink.js, and gets the same kind of answer back.
const madeStudy = (() => {
  const {PI, sin, cos, min, max, hypot, abs} = Math;
  const BACK = "#0b0c0d", INK = [240, 239, 230];
  const clamp = x => max(0, min(1, x)), ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1);
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = a => { const l = hypot(...a) || 1; return a.map(v => v / l); };
  const grey = k => `rgb(${INK[0] * k | 0},${INK[1] * k + 1 | 0},${INK[2] * k + 3 | 0})`;
  // Orthographic view. Models are z up, as in Rhino. The last number grows toward the viewer.
  function camera(yaw, pitch) {
    const a = yaw * PI / 180, b = pitch * PI / 180, ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b);
    return {
      see:([x, y, z]) => { const r = x * sa - y * ca; return [x * ca + y * sa, r * sb - z * cb, r * cb + z * sb]; },
      toward:[sa * cb, -ca * cb, sb], sb, cb,
      // Size on the sheet of a box with these half widths, whatever the turn, so orbiting never rescales it.
      span:(x, y, z) => [hypot(x, y), z * cb + hypot(x, y) * abs(sb)]
    };
  }
  // Fits a box to the sheet and answers model to screen.
  function sheet(state, w, h, compact, [rx, ry], center) {
    const side = max(178, min(280, w * .18)) + w * .03 + 32, open = clamp(state.amount * 2.5);
    const wide = compact ? w * .9 : w * .84 + (w - 2 * side - w * .84) * open;
    const s = min(wide / (2 * rx), h * .86 / (2 * ry)) * state.zoom;
    const cx = w / 2 + state.dx, cy = h * .49 + state.dy;
    return {s, cx, cy, at:p => [cx + (p[0] - center[0]) * s, cy + (p[1] - center[1]) * s]};
  }
  function trace(ctx, points, shut) {
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    if (shut) ctx.closePath();
  }
  function stroke(ctx, points, color, width = 1, dash, shut) {
    ctx.beginPath(); trace(ctx, points, shut);
    ctx.setLineDash(dash || []); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(); ctx.setLineDash([]);
  }
  // The ground: a square grid in model units.
  function ground(ctx, put, [x0, y0, x1, y1], z, step) {
    for (let x = x0; x <= x1 + .01; x += step) stroke(ctx, [put([x, y0, z]), put([x, y1, z])], "#262b2c", .7);
    for (let y = y0; y <= y1 + .01; y += step) stroke(ctx, [put([x0, y, z]), put([x1, y, z])], "#262b2c", .7);
    stroke(ctx, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(p => put([...p, z])), "#4b5557", .8, null, true);
  }
  function inside(points, x, y) {
    let hit = false;
    for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
      const [a, b] = points[i], [c, d] = points[j];
      if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) hit = !hit;
    }
    return hit;
  }
  function prepare(canvas, w, h) {
    const ctx = canvas.getContext("2d", {alpha:false});
    ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    ctx.globalAlpha = 1; ctx.lineJoin = ctx.lineCap = "round";
    ctx.fillStyle = BACK; ctx.fillRect(0, 0, w, h);
    return ctx;
  }
  // Adds a study to the viewer. This only runs on computation.html, so the six
  // drawings on the earlier home page stay as they are.
  function register(project, titles, spec) {
    if (typeof computationWorks === "undefined") return;
    spec.palette = studyPalette[project.slug] = spec.palette;
    computationWorks.push(project); studyTitles[project.slug] = titles; assemblies[project.slug] = spec;
  }
  return {BACK, INK, clamp, ease, add, sub, dot, cross, unit, grey, camera, sheet, trace, stroke, ground, inside, prepare, register};
})();
