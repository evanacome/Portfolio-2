"use strict";
// Mercato Palinsesto on the computation wheel: the smallest roof turns slowly while its weave lifts
// flat off the column and drapes over it again. The drawing itself is in mercato-study.js.
(window.studyMotion ??= {})["mercato-palinsesto"] = (ctx, t) => {
  const {ground, stroke, BACK} = madeStudy, turn = 2 * Math.PI * t / 14, up = .5 - .5 * Math.cos(turn), drape = 100 * (1 - up * up * (3 - 2 * up));
  const cam = mercatoStudy.eye(62 + 9 * Math.sin(turn), 24), at = [49, 176], c = cam.see([...at, 12]), s = 9.6;
  const paper = {s, at:p => [480 + (p[0] - c[0]) * s, 800 + (p[1] - c[1]) * s]}, put = p => paper.at(cam.see(p));
  ctx.save();
  ctx.fillStyle = BACK; ctx.fillRect(0, 0, 960, 1600);
  ctx.lineJoin = ctx.lineCap = "round";
  const glow = ctx.createRadialGradient(480, 720, 0, 480, 720, 560);
  glow.addColorStop(0, "rgba(127,164,255,.13)"); glow.addColorStop(1, "rgba(127,164,255,0)");
  ctx.fillStyle = glow; ctx.fillRect(0, 160, 960, 1120);
  ground(ctx, put, [1, 124, 101, 244], mercatoStudy.FLOOR, 10);
  mercatoStudy.paint(ctx, {values:[40, drape, 17, 5], cam, paper, w:960, h:1600, which:1, lead:2});
  ctx.restore();
};
