// The photographs and drawings remain ordinary buttons. The canvas only exists
// while a screen opens or one project passes to the next.
function createCoverMotion({feature, strip, photos, labels, pair}) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  const names = feature.querySelector("#view-names");
  const caption = feature.querySelector(".caption");
  const copy = feature.querySelector(".study-copy");
  const lerp = (a,b,p) => a + (b-a)*p;
  function ease(t, start=0, end=1) {
    const x = Math.min(1, Math.max(0, (t-start)/(end-start)));
    return x*x*(3-2*x);
  }
  let complete = null;
  function finish() {
    root.classList.remove("cover-enter");
    complete?.();
  }
  function play(kind, ms, draw, clean) {
    strip.dataset.motion = kind;
    let frame, start;
    complete = () => {
      cancelAnimationFrame(frame);
      complete = null;
      try { draw(1); }
      finally { clean(); delete strip.dataset.motion; }
    };
    function tick(now) {
      start ??= now;
      const t = (now-start)/ms;
      if (t>=1) return finish();
      draw(t);
      frame = requestAnimationFrame(tick);
    }
    draw(0);
    frame = requestAnimationFrame(tick);
  }
  reduced.addEventListener("change", finish);
  window.addEventListener("pagehide", finish);
  window.addEventListener("resize", () => { if (complete) finish(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) finish(); });

  function layer(parent) {
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden","true");
    parent.append(canvas);
    const bounds = canvas.getBoundingClientRect();
    const ratio = Math.min(2, devicePixelRatio, 2400 / bounds.width);
    canvas.width = Math.round(bounds.width * ratio);
    canvas.height = Math.round(bounds.height * ratio);
    const ctx = canvas.getContext("2d");
    if (!ctx || !canvas.width || !canvas.height) { canvas.remove(); return null; }
    return {canvas, ctx, w:canvas.width, h:canvas.height};
  }

  // Match object-fit:cover and each hand-picked focal point at every width.
  function paint(ctx, img, x, w, h) {
    const k = Math.min(img.naturalWidth/w, img.naturalHeight/h);
    const focus = parseFloat(img.style.objectPosition) / 100;
    ctx.drawImage(img, (img.naturalWidth-w*k)*focus, (img.naturalHeight-h*k)/2,
      w*k, h*k, x, 0, w, h);
  }
  function perforations(ctx, w, h, t, pitch, arrival) {
    for (let x=0; x<w+pitch; x+=pitch) {
      for (let y=0; y<h+pitch; y+=pitch) {
        const d = arrival ? .79*Math.hypot(x/w-.38,y/h-.49)+.025*Math.sin((x*.84+y*.24)/pitch) : .79*x/w;
        const r = pitch*(arrival ? .09+.65*ease(t*1.23-d,0,.43) : .74*ease(t-d,0,.21));
        if (r>0) { ctx.moveTo(x+r,y); ctx.arc(x,y,r,0,Math.PI*2); }
      }
    }
  }

  async function arrive() {
    if (!root.classList.contains("cover-enter")) return;
    const center = photos[1].firstElementChild;
    try { await center.decode(); } catch { root.classList.remove("cover-enter"); return; }
    if (!root.classList.contains("cover-enter") || reduced.matches) return;
    if (strip.getBoundingClientRect().bottom<=0) return finish();
    const surface = layer(photos[1]);
    if (!surface) return finish();
    const {canvas,ctx,w,h} = surface;
    const sides = [0,2];
    // Transfer the first pose to the timeline before releasing the load fallback.
    center.style.opacity = ".48";
    center.style.filter = "grayscale(1)";
    root.classList.remove("cover-enter");
    play("arrival", 1400, t => {
      ctx.clearRect(0,0,w,h);
      ctx.save(); ctx.beginPath();
      perforations(ctx,w,h,t,w/23,true);
      ctx.clip(); paint(ctx,center,0,w,h); ctx.restore();
      const reveal = ease(t,.26,.94);
      const inset = (1-reveal)*100 + "%";
      for (const i of sides) {
        photos[i].style.clipPath = i===0 ? "inset(0 0 0 "+inset+")" : "inset(0 "+inset+" 0 0)";
        photos[i].style.opacity = .32 + .68*reveal;
        labels[i].style.opacity = ease(t,.58,1);
      }
    }, () => {
      canvas.remove();
      center.style.opacity = center.style.filter = "";
      for (const i of sides) photos[i].style.clipPath = photos[i].style.opacity = labels[i].style.opacity = "";
    });
  }

  // A plus extends into a section marker. Keep the outer views on their own
  // sides, and slide the center photo one bay left to make room for its sheet.
  function section(old, next, commit, onClose) {
    if (reduced.matches || next===old) { commit(); onClose?.(); return; }
    const opening = next>=0, i = opening ? next : old;
    const target = photos[i], right = i!==2;
    const filter = getComputedStyle(target.firstElementChild).filter;
    const gray = opening ? Number(filter.match(/grayscale\(([.\d]+)/)?.[1] || 0) : 1;
    const lead = opening && matchMedia("(hover:hover)").matches &&
      (target.matches(":hover") || labels[i].matches(":hover,:focus-visible")) ? 32 : 0;
    const box = strip.getBoundingClientRect();
    const mark = labels[i].querySelector("i").getBoundingClientRect();
    // Phone controls sit over the photographs instead of below the strip.
    const x0 = mark.width ? mark.left + mark.width/2 - box.left : (i+1)*box.width/3 - 18;
    const drop = mark.width ? mark.top + mark.height/2 - box.bottom : 0;
    const seam = box.width * (right ? 1/3 : 2/3);
    const end = right ? box.width : 0;
    const line = document.createElement("span");
    line.className = "cover-cut";
    line.setAttribute("aria-hidden","true");
    strip.append(line);
    commit();
    target.style.zIndex = "1";
    pair.style.gridColumn = right ? "2 / 4" : "1 / 3";
    pair.style.opacity = "1";
    play("section", onClose ? 420 : 900, time => {
      const t = opening ? time : 1-time;
      const spread = ease(t,.14,.79);
      const offset = drop*(1-ease(t,.14,.27));
      const x = lerp(lerp(x0,seam,ease(t,.15,.32)),end,ease(t,.32,.91));
      line.style.transform = "translate("+x+"px,"+offset+"px)";
      line.style.height = lerp(lead,box.height+offset,ease(t,0,.24))+"px";
      line.style.opacity = (lead ? 1 : ease(t,0,.035))*(1-ease(t,.82,.95));
      const inset = (1-ease(t,.32,.91))*100+"%";
      pair.style.clipPath = right ? "inset(0 "+inset+" 0 0)" : "inset(0 0 0 "+inset+")";
      if (i===1) target.style.transform = "translateX("+(-100*spread)+"%)";
      else target.firstElementChild.style.filter = "grayscale("+gray*(1-spread)+")";
      photos.forEach((el,j) => {
        if (j!==i) el.style.opacity = 1-ease(t,.12,.52);
      });
      copy.style.opacity = ease(time,.12,.68);
    }, () => {
      line.remove();
      pair.style.clipPath = pair.style.opacity = pair.style.gridColumn = "";
      for (const el of photos) el.style.opacity = el.style.transform = el.style.zIndex = "";
      target.firstElementChild.style.filter = copy.style.opacity = "";
      onClose?.();
    });
  }

  // Outgoing and incoming photo indices for each forward match. The same
  // physical pair runs in reverse when the previous arrow is used.
  const matches = {
    "sana-nova":    [2,1], // Garden canopy to the station roof
    "wave-station": [2,1], // Uptown columns to the theatre fins
    "velare":       [0,1], // The balcony opening to the house across the pond
    "water-cherry": [1,1], // Stacked planes around two courtyards
    "catasta":      [2,0], // Crossing stairs to the timber frame
    "paramorphic":  [2,1]  // Timber shade to the laboratory screen
  };

  // The leading edge of the wipe takes its geometry from the arriving project.
  // Work in local coordinates so the same pattern can travel either way.
  function pattern(ctx, slug, w, h, t) {
    if (slug==="sana-nova") {
      perforations(ctx,w,h,t,h/13,false);
    } else if (slug==="wave-station") {
      const dx = h/10, dy = h/7;
      for (let j=0; j<=8; j++) {
        const y = j*dy;
        for (let x=(j%2-1)*dx; x<=w+dx; x+=2*dx) {
          const r = 1.025*ease(t-.72*x/w,0,.26);
          ctx.moveTo(x,y-r*dy); ctx.lineTo(x+r*dx,y);
          ctx.lineTo(x,y+r*dy); ctx.lineTo(x-r*dx,y); ctx.closePath();
        }
      }
    } else if (slug==="velare") {
      const pitch = w/38;
      const bow = i => Math.sin(i*Math.PI/9.5)*pitch*1.5;
      for (let i=0; i<38; i++) {
        const x = i*pitch, a = ease(t-.72*i/38,0,.28);
        const bend = bow(i), far = bow(i+a), edge = x+(pitch+1)*a;
        if (!a) continue;
        ctx.moveTo(x,0);
        ctx.bezierCurveTo(x+bend,h*.43,x-bend,h*.68,x,h);
        ctx.lineTo(edge,h);
        ctx.bezierCurveTo(edge-far,h*.68,edge+far,h*.43,edge,0);
        ctx.closePath();
      }
    } else if (slug==="water-cherry") {
      const levels = [0,.13,.16,.29,.33,.62,.67,.78,.83,1];
      for (let i=0; i<levels.length-1; i++) {
        const delay = i%2 ? .015*i : .22-.011*i;
        ctx.rect(0,levels[i]*h,w*ease(t-delay,0,.78),h*(levels[i+1]-levels[i])+1);
      }
    } else if (slug==="catasta") {
      for (let i=0; i<5; i++) for (let j=0; j<10; j++) {
        const a = ease(t-.071*j-.042*((i+j*2)%4),0,.23);
        if (a>0) ctx.rect(j*w/10,i*h/5,(w/10+1)*a,h/5+1);
      }
    } else {
      // Two sets of string lines rotate in opposite directions between the rails.
      const count = 38, pitch = w/count;
      const rail = (x,s) => x*pitch+s*w*.072*Math.sin(x*Math.PI*4/count);
      for (let i=0;i<count;i++) {
        const a = ease(t-.71*i/count,0,.29);
        if (!a) continue;
        ctx.moveTo(rail(i,1),0); ctx.lineTo(rail(i,-1),h);
        ctx.lineTo(rail(i+a,-1)+a,h); ctx.lineTo(rail(i+a,1)+a,0);
        ctx.closePath();
      }
    }
  }
  function project(previous, next, images, active, forward, commit) {
    if (reduced.matches || images.some(img=>!img.naturalWidth)) return commit();
    const [a,b] = matches[forward ? previous.slug : next.slug] || [1,1];
    const from = active>=0 ? active : forward ? a : b, to = forward ? b : a;
    const before = photos[from].firstElementChild, after = images[to];
    if (!before.naturalWidth) return commit();
    const surface = layer(strip);
    if (!surface) return commit();
    const {canvas,ctx,w,h} = surface;
    const tile = w * before.getBoundingClientRect().width / canvas.getBoundingClientRect().width;
    const start = (active===1 ? 0 : from)*(w-tile)/2, end = to*(w-tile)/2;
    let changed = false;
    play("project", 1600, t => {
      const expand = ease(t,0,.39), collapse = ease(t,.60,1);
      const x = start*(1-expand) + end*collapse;
      const width = tile + (w-tile)*(expand-collapse);
      const wipe = ease(t,.25,.75);
      ctx.clearRect(0,0,w,h);
      if (wipe<1) paint(ctx,before,x,width,h);
      if (wipe>0) {
        ctx.save();
        if (wipe<1) {
          ctx.beginPath();
          ctx.translate(forward ? x+width : x,0);
          if (forward) ctx.scale(-1,1);
          pattern(ctx,next.slug,width,h,wipe);
          ctx.clip();
          ctx.setTransform(1,0,0,1,0,0);
        }
        paint(ctx,after,x,width,h);
        ctx.restore();
      }
      const grey = (active<0 && from!==1 ? 1-expand : 0) + (to!==1 ? collapse : 0);
      canvas.style.filter = grey ? "grayscale("+grey+")" : "";
      const opacity = 1-ease(t,.17,.37)+ease(t,.60,.92);
      names.style.opacity = caption.style.opacity = copy.style.opacity = opacity;
      // Change labels, links and all three photographs behind the full-width frame.
      if (t>=.5 && !changed) { changed = true; commit(); }
    }, () => {
      canvas.remove();
      names.style.opacity = caption.style.opacity = copy.style.opacity = "";
    });
  }
  return {arrive, section, project, finish};
}
