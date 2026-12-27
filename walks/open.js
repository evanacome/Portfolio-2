/* Fetches a walkthrough in parts, then starts it. Textures and drawings are ordinary files,
   so the browser keeps the shared ones between projects and loads a story drawing on demand. */
"use strict";
(async () => {
  const pack = window.walkPack;
  delete window.walkPack;
  const bar = document.createElement("div");
  bar.id = "walk-load";
  bar.innerHTML = "<p></p><i></i>";
  const style = document.createElement("style");
  style.textContent = "#walk-load{position:fixed;inset:auto 0 0;z-index:99999;display:grid;gap:10px;padding:0 24px 24px;font:15px/1.3 'Helvetica Neue',Helvetica,Arial,sans-serif;letter-spacing:-.01em;color:#fff;mix-blend-mode:difference;pointer-events:none}#walk-load p{margin:0}#walk-load i{height:2px;width:100%;background:currentColor;transform-origin:left;transform:scaleX(0);transition:transform .25s}";
  document.head.append(style);
  if (!window.arriving) document.body.append(bar);
  const total = pack.files.reduce((sum, file) => sum + file.bytes, 0);
  let loaded = 0;
  const show = () => {
    const part = Math.min(1, loaded / total);
    bar.firstChild.textContent = part < 1 ? "Loading " + Math.round(part * 100) + "%" : "Opening the doors";
    bar.lastChild.style.transform = "scaleX(" + part + ")";
  };
  show();
  async function get(file) {
    const response = await fetch(file.src);
    if (!response.ok) throw Error(response.status + " " + file.src);
    const reader = response.body.getReader(), out = new Uint8Array(file.bytes);
    for (let n = 0;;) {
      const {done, value} = await reader.read();
      if (done) break;
      out.set(value, n);
      n += value.length;
      loaded += value.length;
      show();
    }
    return out;
  }
  const crew = Array.from({length: Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1))}, () => {
    const worker = new Worker("unpack.js?v=1");
    worker.load = 0;
    return worker;
  });
  const waiting = new Map();
  for (const worker of crew) worker.onmessage = ({data}) => {
    const {done, fail} = waiting.get(data.id);
    waiting.delete(data.id);
    data.error ? fail(Error(data.error)) : done(data.out);
  };
  let next = 0;
  const work = message => new Promise((done, fail) => {
    const id = next++, worker = crew.reduce((a, b) => b.load < a.load ? b : a), weight = message.size || message.bytes.length;
    worker.load += weight;
    waiting.set(id, {done: value => { worker.load -= weight; done(value); }, fail});
    worker.postMessage({id, ...message}, [message.bytes.buffer]);
  });
  const unpack = async file => {
    const bytes = await get(file);
    if (file.kind === "file") return bytes;
    return work({bytes, size: file.size, picture: file.kind === "picture"});
  };
  // Put a grey light map back into the running-difference layout of the original bake.
  function rebuild(grey, {head, step, row, map, div = 1}) {
    const out = new Uint8Array(4 + grey.length);
    const start = head == null ? 0 : 4;
    if (start) new DataView(out.buffer).setUint32(0, head, true);
    const body = out.subarray(start, start + grey.length);
    if (map) {
      // A stack of slices was tiled into one sheet.
      const {w, h, across, sheet} = map;
      for (let k = 0, i = 0; k < grey.length / (w * h); k++) {
        const x0 = (k % across) * w, y0 = Math.floor(k / across) * h;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) body[i++] = Math.round(grey[(y0 + y) * sheet + x0 + x] / div);
      }
    } else body.set(grey);
    const span = row || body.length;
    for (let r = 0; r < body.length; r += span) for (let i = r + span - 1; i >= r + step; i--) body[i] -= body[i - step];
    return out.subarray(0, start + grey.length);
  }
  try {
    const parts = await Promise.all(pack.files.map(unpack));
    const blobs = pack.blobs.map(({file, planes, layout}) => {
      if (!planes) return parts[file];
      const sheets = planes.map(n => parts[n]);
      let grey;
      if (layout.weave) {
        // Two pictures interleaved byte by byte, page after page.
        const n = sheets[0].length;
        grey = new Uint8Array(n * sheets.length);
        for (let p = 0; p < sheets.length; p += 2) for (let i = 0, j = p * n; i < n; i++) { grey[j++] = sheets[p][i]; grey[j++] = sheets[p+1][i]; }
      } else {
        const size = sheets.reduce((sum, sheet) => sum + sheet.length, 0);
        grey = new Uint8Array(size);
        let n = 0;
        for (const sheet of sheets) { grey.set(sheet, n); n += sheet.length; }
      }
      return rebuild(grey, layout);
    });
    for (const worker of crew) worker.terminate();
    // The scene code expects packed text. Hand it the opened bytes instead.
    const token = /^~part(\d+)~$/;
    const find = value => typeof value === "string" && value.length < 16 && token.test(value) ? blobs[+token.exec(value)[1]] : null;
    let open = 0;
    const plainAtob = window.atob.bind(window), from = Uint8Array.from, Native = window.DecompressionStream;
    window.atob = value => {
      const bytes = find(value);
      if (!bytes) return plainAtob(value);
      open++;
      return {length: bytes.length, charCodeAt: i => bytes[i], bytes};
    };
    Uint8Array.from = function (value, ...rest) {
      if (value?.bytes instanceof Uint8Array) return value.bytes;
      return from.call(this, value, ...rest);
    };
    if (Uint8Array.fromBase64) {
      const plain = Uint8Array.fromBase64.bind(Uint8Array);
      Uint8Array.fromBase64 = (value, ...rest) => {
        const bytes = find(value);
        if (bytes) open++;
        return bytes || plain(value, ...rest);
      };
    }
    window.DecompressionStream = function (format) {
      if (open) { open--; return new TransformStream(); }
      return new Native(format);
    };
    await window.arrivalReady;
    const text = new TextDecoder().decode(parts[pack.code]);
    for (const source of text.split(pack.cut)) {
      const script = document.createElement("script");
      script.textContent = source;
      document.body.append(script);
    }
    bar.remove();
  } catch (error) {
    console.error(error);
    document.body.append(bar);
    document.body.dataset.ready = "error";
    bar.firstChild.textContent = "The walkthrough could not load. Check the connection and reload the page.";
  }
})();
