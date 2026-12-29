/* Draws the plans of a walkthrough in its building's own color. The walk's code paints them in one
   green for every project, so this swaps the colors on the two plan canvases only. The red
   position mark is left alone. Runs before the walk starts. */
"use strict";
(() => {
  const plans = new Set(["map", "mini"]), pen = CanvasRenderingContext2D.prototype, tinted = new WeakMap();
  const look = getComputedStyle(document.body);
  const value = name => look.getPropertyValue(name).trim().slice(0, 7);
  const text = value("--k"), accent = value("--a");
  const swap = {"#0a5053": text, "#3d6f63": accent, "#a76a3d": accent};
  const fill = Object.getOwnPropertyDescriptor(pen, "fillStyle");
  Object.defineProperty(pen, "fillStyle", {...fill, set(color) {
    fill.set.call(this, plans.has(this.canvas.id) && swap[color] || color);
  }});
  const [r, g, b] = [1, 3, 5].map(at => parseInt(accent.slice(at, at + 2), 16));
  // Light stays light, dark takes the accent.
  function tint(plan) {
    let copy = tinted.get(plan);
    if (copy) return copy;
    copy = document.createElement("canvas");
    copy.width = plan.width; copy.height = plan.height;
    const out = copy.getContext("2d");
    draw.call(out, plan, 0, 0);
    const picture = out.getImageData(0, 0, copy.width, copy.height), px = picture.data;
    for (let i = 0; i < px.length; i += 4) {
      const light = (px[i] * .3 + px[i + 1] * .59 + px[i + 2] * .11) / 255, t = Math.max(0, Math.min(1, (light - .4) / .56));
      px[i] = r + (255 - r) * t; px[i + 1] = g + (255 - g) * t; px[i + 2] = b + (255 - b) * t;
    }
    out.putImageData(picture, 0, 0);
    tinted.set(plan, copy);
    return copy;
  }
  const draw = pen.drawImage;
  pen.drawImage = function (image, ...rest) {
    return draw.call(this, plans.has(this.canvas.id) && image instanceof HTMLCanvasElement && image.width ? tint(image) : image, ...rest);
  };
})();
