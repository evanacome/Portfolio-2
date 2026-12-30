"use strict";
// Voronoi Canopy on the computation wheel: one column turns slowly while its openings close to
// the cells that made them, and open again. The drawing itself is in canopy-study.js.
(window.studyMotion ??= {})["voronoi-canopy"] = (ctx, t) => {
  const {camera, ground, stroke, BACK} = madeStudy, turn = 2 * Math.PI * t / 15, shut = .5 - .5 * Math.cos(turn);
  const cam = camera(-52 + 11 * Math.sin(turn), 9), foot = canopyStudy.columns[4], [x, y] = foot.mid, c = cam.see([x, y, 14.5]), s = 41;
  const paper = {at:p => [480 + (p[0] - c[0]) * s, 770 + (p[1] - c[1]) * s]}, put = p => paper.at(cam.see(p));
  ctx.save();
  ctx.fillStyle = BACK; ctx.fillRect(0, 0, 960, 1600);
  ctx.lineJoin = ctx.lineCap = "round";
  const glow = ctx.createRadialGradient(480, 720, 0, 480, 720, 560);
  glow.addColorStop(0, "rgba(240,146,90,.12)"); glow.addColorStop(1, "rgba(240,146,90,0)");
  ctx.fillStyle = glow; ctx.fillRect(0, 160, 960, 1120);
  ground(ctx, put, [x - 10, y - 10, x + 10, y + 10], 0, 2.5);
  stroke(ctx, [put([x, y, -2.5]), put([x, y, 32])], "rgba(170,175,176,.5)", 1.4, [12, 10]);
  canopyStudy.paint(ctx, {values:[150, 67 - 42 * shut, 100 - 14 * shut, 61], cam, paper, open:0, only:4, lead:1.7, line:true});
  ctx.restore();
};
