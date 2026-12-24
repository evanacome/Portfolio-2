/* Opens the compressed parts of a walkthrough in the background.
   LZMA decoder written for this site after the public domain LZMA specification. */
"use strict";
function unlzma(src) {
  let d = src[0], pos = 13;
  const lc = d % 9; d = d / 9 | 0;
  const lp = d % 5, pb = d / 5 | 0;
  const view = new DataView(src.buffer, src.byteOffset);
  const size = view.getUint32(5, true);
  const out = new Uint8Array(size);
  const make = n => new Uint16Array(n).fill(1024);
  const lit = make(768 << (lc + lp)), isMatch = make(192), isRep = make(12), isRepG0 = make(12),
    isRepG1 = make(12), isRepG2 = make(12), isRep0Long = make(192),
    slot = make(256), special = make(128), align = make(16);
  const coder = () => ({c: make(2), low: make(128), mid: make(128), high: make(256)});
  const matchLen = coder(), repLen = coder();
  let range = -1 >>> 0, code = 0, o = 0, state = 0, rep0 = 0, rep1 = 0, rep2 = 0, rep3 = 0;
  pos++;
  for (let i = 0; i < 4; i++) code = (code << 8 | src[pos++]) >>> 0;
  function bit(p, i) {
    const v = p[i], bound = (range >>> 11) * v;
    let b;
    if (code < bound) { range = bound; p[i] = v + (2048 - v >> 5); b = 0; }
    else { range = range - bound; code = code - bound; p[i] = v - (v >> 5); b = 1; }
    if (range < 16777216) { range = range * 256; code = (code << 8 | src[pos++]) >>> 0; }
    return b;
  }
  function tree(p, base, bits) {
    let m = 1;
    for (let i = 0; i < bits; i++) m = m << 1 | bit(p, base + m);
    return m - (1 << bits);
  }
  function reverse(p, base, bits) {
    let m = 1, s = 0;
    for (let i = 0; i < bits; i++) { const b = bit(p, base + m); m = m << 1 | b; s |= b << i; }
    return s;
  }
  function length(k, ps) {
    if (!bit(k.c, 0)) return tree(k.low, ps << 3, 3);
    if (!bit(k.c, 1)) return 8 + tree(k.mid, ps << 3, 3);
    return 16 + tree(k.high, 0, 8);
  }
  const posMask = (1 << pb) - 1, litMask = (1 << lp) - 1;
  while (o < size) {
    const ps = o & posMask, at = (state << 4) + ps;
    if (!bit(isMatch, at)) {
      const base = 768 * (((o & litMask) << lc) + ((o ? out[o-1] : 0) >> (8 - lc)));
      let s = 1;
      if (state >= 7) {
        let m = out[o - rep0 - 1];
        do {
          const mb = m >> 7 & 1; m <<= 1;
          const b = bit(lit, base + (1 + mb << 8) + s);
          s = s << 1 | b;
          if (mb !== b) break;
        } while (s < 256);
      }
      while (s < 256) s = s << 1 | bit(lit, base + s);
      out[o++] = s;
      state = state < 4 ? 0 : state < 10 ? state - 3 : state - 6;
      continue;
    }
    let len;
    if (bit(isRep, state)) {
      if (!bit(isRepG0, state)) {
        if (!bit(isRep0Long, at)) {
          state = state < 7 ? 9 : 11;
          out[o] = out[o - rep0 - 1]; o++;
          continue;
        }
      } else {
        let dist;
        if (!bit(isRepG1, state)) dist = rep1;
        else {
          if (!bit(isRepG2, state)) dist = rep2;
          else { dist = rep3; rep3 = rep2; }
          rep2 = rep1;
        }
        rep1 = rep0; rep0 = dist;
      }
      len = length(repLen, ps);
      state = state < 7 ? 8 : 11;
    } else {
      rep3 = rep2; rep2 = rep1; rep1 = rep0;
      len = length(matchLen, ps);
      state = state < 7 ? 7 : 10;
      const sl = tree(slot, Math.min(len, 3) << 6, 6);
      if (sl < 4) rep0 = sl;
      else {
        const nb = (sl >> 1) - 1;
        rep0 = (2 | sl & 1) << nb >>> 0;
        if (sl < 14) rep0 += reverse(special, rep0 - sl, nb);
        else {
          let r = 0;
          for (let i = nb - 4; i > 0; i--) {
            range = range >>> 1;
            const b = code >= range ? 1 : 0;
            if (b) code = code - range;
            r = r << 1 | b;
            if (range < 16777216) { range = range * 256; code = (code << 8 | src[pos++]) >>> 0; }
          }
          rep0 = rep0 + r * 16 + reverse(align, 0, 4);
          if (rep0 >= 4294967295) break;
        }
      }
    }
    len += 2;
    const from = o - rep0 - 1;
    if (from < 0) throw Error("Damaged file");
    const end = Math.min(size, o + len);
    for (let i = from; o < end; ) out[o++] = out[i++];
  }
  return out;
}

// Light maps travel as grey pictures. Rebuild the byte layout that the scene reads.
async function unpicture(data) {
  const bmp = await createImageBitmap(new Blob([data], {type: "image/webp"}), {colorSpaceConversion: "none", premultiplyAlpha: "none"});
  const pen = new OffscreenCanvas(bmp.width, bmp.height).getContext("2d", {willReadFrequently: true});
  pen.drawImage(bmp, 0, 0);
  const rgba = pen.getImageData(0, 0, bmp.width, bmp.height).data;
  const grey = new Uint8Array(rgba.length / 4);
  for (let i = 0, j = 0; i < grey.length; i++, j += 4) grey[i] = rgba[j];
  return grey;
}
addEventListener("message", async event => {
  const {id, bytes, picture} = event.data;
  try {
    const out = picture ? await unpicture(bytes, picture) : unlzma(bytes);
    postMessage({id, out}, [out.buffer]);
  } catch (error) { postMessage({id, error: String(error)}); }
});
