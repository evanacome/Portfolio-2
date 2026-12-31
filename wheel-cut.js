"use strict";
// Computation wheel without boxes: finds the shape of a drawing and keeps black only behind that shape,
// so the line work on the page runs right up to the model. Used for the stills and for every moving frame.
{
const W = 120, H = 200, N = W * H, FAR = 1e3;
const NEAR = 2.2, CLOSE = 5; // Cells of 8 plate units: the black margin, and the gaps it bridges.
const small = document.createElement("canvas"), out = document.createElement("canvas");
small.width = out.width = W; small.height = out.height = H;
const ctx = small.getContext("2d", {willReadFrequently:true}), put = out.getContext("2d");
ctx.imageSmoothingQuality = "high";
const a = new Float32Array(N), b = new Float32Array(N), shape = put.createImageData(W, H);
// Distance from every cell to the nearest cell holding 0, in two sweeps.
function spread(d) {
  const D = Math.SQRT2;
  for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) {
    let v = d[i];
    if (x) v = Math.min(v, d[i - 1] + 1);
    if (y) { v = Math.min(v, d[i - W] + 1); if (x) v = Math.min(v, d[i - W - 1] + D); if (x < W - 1) v = Math.min(v, d[i - W + 1] + D); }
    d[i] = v;
  }
  for (let y = H - 1, i = N - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--, i--) {
    let v = d[i];
    if (x < W - 1) v = Math.min(v, d[i + 1] + 1);
    if (y < H - 1) { v = Math.min(v, d[i + W] + 1); if (x < W - 1) v = Math.min(v, d[i + W + 1] + D); if (x) v = Math.min(v, d[i + W - 1] + D); }
    d[i] = v;
  }
}
function find(source, light = 46) {
  ctx.drawImage(source, 0, 0, W, H);
  const px = ctx.getImageData(0, 0, W, H).data;
  for (let i = 0; i < N; i++) a[i] = Math.max(px[i * 4], px[i * 4 + 1], px[i * 4 + 2]) > light ? 0 : FAR;
  spread(a);
  // Grow far enough to bridge the gaps inside the model, then draw back to a thin margin.
  for (let i = 0; i < N; i++) b[i] = a[i] <= NEAR + CLOSE ? FAR : 0;
  spread(b);
  for (let i = 0; i < N; i++) shape.data[i * 4 + 3] = 255 * Math.max(0, Math.min(1, (b[i] - CLOSE + .6) / 1.8));
  put.putImageData(shape, 0, 0);
  return out;
}
window.wheelCut = {
  // A still keeps its shape as a mask, worked out once.
  still(img) {
    try {
      img.style.setProperty("--shape", `url(${find(img).toDataURL()})`);
    } catch {}
  },
  // Trims what was just painted on a canvas.
  frame(c, canvas) {
    const shape = find(canvas);
    c.save();
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalAlpha = 1;
    c.globalCompositeOperation = "destination-in";
    c.imageSmoothingQuality = "high";
    c.drawImage(shape, 0, 0, canvas.width, canvas.height);
    c.restore();
  }
};
}
