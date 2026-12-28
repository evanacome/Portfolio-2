// The photographs and drawings remain ordinary buttons. Temporary motion
// layers are discarded before another interaction can take over.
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
  function play(kind, ms, draw, clean, clock) {
    strip.dataset.motion = kind;
    let frame, start;
    // A phone can dispatch its initial viewport resize after layout is already
    // correct. Only interrupt the animation if the available space changed.
    const width = innerWidth, height = innerHeight;
    function resize() {
      if (innerWidth!==width || innerHeight!==height) finish();
    }
    window.addEventListener("resize",resize);
    complete = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize",resize);
      complete = null;
      try { draw(1); }
      finally { clean(); delete strip.dataset.motion; }
    };
    function tick(now) {
      start ??= now;
      // Keep the wipe in step with the photo from its first rendered frame.
      const t = (clock?.currentTime ?? (now-start))/ms;
      if (t>=1) return finish();
      draw(t);
      frame = requestAnimationFrame(tick);
    }
    draw(0);
    frame = requestAnimationFrame(tick);
  }
  reduced.addEventListener("change", finish);
  window.addEventListener("pagehide", finish);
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

  // Only the patterned wipe needs a canvas, at a fixed size. Pass a plain copy:
  // drawImage crops in file pixels, but a srcset image reports its layout size.
  function paint(ctx, img, focus, w, h) {
    const k = Math.min(img.naturalWidth/w, img.naturalHeight/h);
    ctx.drawImage(img, (img.naturalWidth-w*k)*focus, (img.naturalHeight-h*k)/2,
      w*k, h*k, 0, 0, w, h);
  }
  function perforations(ctx, w, h, t, pitch) {
    for (let x=0; x<w+pitch; x+=pitch) {
      for (let y=0; y<h+pitch; y+=pitch) {
        const r = pitch*.74*ease(t-.79*x/w,0,.21);
        if (r>0) { ctx.moveTo(x+r,y); ctx.arc(x,y,r,0,Math.PI*2); }
      }
    }
  }

  // A curved edge travels from the center of the triptych out toward the wings.
  // Clip the original buttons so object-fit, focal points and resolution stay intact.
  function revealPhoto(button, index, t) {
    const start = [.413,.311,.449][index];
    if (t <= start) return;
    button.style.visibility = "visible";
    const img = button.firstElementChild;
    if (t >= start+.38) {
      button.style.clipPath = img.style.transform = "";
      return;
    }
    const edge = ["0% 100%"];
    for (let j=0; j<=48; j++) {
      const u = j/48;
      const dist = index===1 ? Math.abs(.5-u)*2 : index===0 ? 1-u : u;
      const phase = start + (index===1 ? .06 : .135) * (.5-.5*Math.cos(dist*Math.PI));
      const y = 100*(1-ease(t,phase,phase+.236));
      edge.push((u*100).toFixed(2)+"% "+y.toFixed(2)+"%");
    }
    button.style.clipPath = "polygon("+edge.join(",")+",100% 100%)";
    img.style.transform = "scale("+(1+.055*(1-ease(t,start,start+.38)))+")";
  }

  function arrive() {
    if (!root.classList.contains("cover-enter")) return;
    if (typeof coverPen==="undefined" || !coverPen?.length || reduced.matches || scrollY>0)
      return finish();
    const opening = feature.closest(".opening");
    const header = opening.querySelector(".masthead");
    const mark = header.querySelector(".facade-mark img");
    const name = feature.querySelector("h1");
    const details = [names, caption, copy, opening.querySelector(".lower"), ...feature.querySelectorAll(".move")];
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx || !mark) return finish();
    canvas.className = "facade-trace";
    canvas.setAttribute("aria-hidden","true");
    document.querySelector("body > canvas.cover-drawing").after(canvas);
    const {width:w,height:h} = canvas.getBoundingClientRect();
    const ratio = Math.min(devicePixelRatio,2,Math.sqrt(2600000/(w*h)));
    canvas.width = Math.round(w*ratio);
    canvas.height = Math.round(h*ratio);
    const scale = Math.max(w/1584,h/1224);
    // Reuse the original 408 Velare strokes and their measured lengths.
    const delays = coverPen.map(({path,guide}, i) =>
      .115*Math.abs(path.getPointAtLength(0).x/792-1) + .088*(i*89%101)/100 + (guide ? .078 : 0));
    let logo;
    function trace(t) {
      // Read once after the responsive navigation has settled.
      logo ??= mark.getBoundingClientRect();
      const collect = ease(t,.423,.856);
      const k = lerp(scale,logo.width/1584,collect);
      const x = lerp(w/2,logo.left+logo.width/2,collect);
      const y = lerp(h/2,logo.top+logo.height/2,collect);
      const ink = (1-.56*ease(t,.32,.515)+.42*ease(t,.645,.805))*(1-ease(t,.776,.89));
      ctx.resetTransform();
      ctx.clearRect(0,0,canvas.width,canvas.height);
      if (ink===0) return;
      ctx.setTransform(ratio*k,0,0,ratio*k,ratio*(x-792*k),ratio*(y-612*k));
      ctx.lineWidth = (w<=760 ? .8 : 1)/Math.pow(k,.34);
      ctx.strokeStyle = "#131310";
      ctx.lineCap = ctx.lineJoin = "round";
      let dashed = false;
      for (let i=0; i<coverPen.length; i++) {
        const progress = ease(t,delays[i],delays[i]+.255);
        if (!progress) continue;
        const {guide, length, shape} = coverPen[i];
        ctx.globalAlpha = (guide ? .385 : .28)*ink*Math.min(1,progress*8);
        if (progress<1) {
          ctx.setLineDash([length*progress,length+2]);
          dashed = true;
        } else if (dashed) {
          ctx.setLineDash([]);
          dashed = false;
        }
        ctx.stroke(shape);
      }
      ctx.setLineDash([]);
    }
    function fade(element, amount) {
      if (!amount) return;
      element.style.visibility = "visible";
      element.style.opacity = amount;
    }
    const skip = new AbortController();
    // Wait for the tap's click before revealing hidden buttons. Otherwise the
    // synthesized mobile click can open the drawing underneath the user's finger.
    for (const event of ["click","wheel","scroll","keydown","focusin"])
      window.addEventListener(event,finish,{passive:true,capture:true,signal:skip.signal});
    play("arrival",2800,t=>{
      if (!t) return;
      trace(t);
      const progress = ease(t,.302,.566);
      fade(name,progress);
      name.style.clipPath = "inset(0 0 "+(100-100*progress)+"% 0)";
      name.style.transform = "translateY("+(.37*(1-progress))+"em)";
      photos.forEach((button,i)=>revealPhoto(button,i,t));
      fade(header,ease(t,.745,.907));
      for (const item of details) fade(item,ease(t,.8,1));
    },()=>{
      skip.abort();
      canvas.remove();
      for (const item of [header,name,...details,...photos])
        item.style.visibility = item.style.opacity = item.style.clipPath = "";
      name.style.transform = "";
      for (const photo of photos) photo.firstElementChild.style.transform = "";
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
    "velare":       [0,1], // Balcony to the Catasta galleries
    "catasta":      [1,1], // From the market court to the pond
    "water-cherry": [2,0], // Timber screens to the timber frame
    "paramorphic":  [2,1]  // Timber shade to the laboratory screen
  };

  // The leading edge of the wipe takes its geometry from the arriving project.
  // Work in local coordinates so the same pattern can travel either way.
  function pattern(ctx, slug, w, h, t) {
    if (slug==="sana-nova") {
      perforations(ctx,w,h,t,h/13);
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
  // Solve object-fit only at the endpoints. The photo and its crop share a
  // single easing curve, so zoom never stops abruptly as the window narrows.
  function photoLayer(img, photo, box, tile, x, grey, opening, timing) {
    const frame = document.createElement("div");
    frame.className = "cover-crop";
    frame.setAttribute("aria-hidden","true");
    frame.append(photo);
    strip.append(frame);

    const scale = Math.max(box.width/img.naturalWidth, box.height/img.naturalHeight);
    const width = img.naturalWidth*scale, height = img.naturalHeight*scale;
    const focus = parseFloat(img.style.objectPosition)/100;
    photo.style.width = width+"px";
    photo.style.height = height+"px";
    function pose(left, span, zoom, mono) {
      const dx = left+(span-width*zoom)*focus, dy = (box.height-height*zoom)/2;
      return {
        transform:"translate3d("+dx+"px,"+dy+"px,0) scale("+zoom+")",
        filter:mono ? "grayscale(1)" : "grayscale(0)"
      };
    }
    const inset = "inset(0px "+Math.max(0,box.width-x-tile)+"px 0px "+Math.max(0,x)+"px)";
    const zoom = Math.max(tile/width,box.height/height);
    const order = (small,wide) => opening ? [small,wide] : [wide,small];
    const crop = frame.animate({clipPath:order(inset,"inset(0px)")},timing);
    photo.animate(order(pose(x,tile,zoom,grey),pose(0,box.width,1,false)),timing);
    return {frame,crop};
  }

  // Decode plain copies of the two moving photographs before anything moves,
  // so the first frame is never blank.
  async function prepare(previous, next, images, active, forward) {
    const [a,b] = matches[forward ? previous.slug : next.slug] || [1,1];
    const from = active>=0 ? active : forward ? a : b, to = forward ? b : a;
    const before = photos[from].firstElementChild, after = images[to];
    const [beforeCopy, afterCopy] = [before,after].map(img => {
      const photo = new Image();
      photo.alt = "";
      // Continue from the moving picture that is on screen, not its first frame.
      photo.src = img.currentFrame?.() || img.currentSrc || img.src;
      return photo;
    });
    await Promise.allSettled([beforeCopy.decode(), afterCopy.decode()]);
    return {from, to, before, after, beforeCopy, afterCopy};
  }

  function project(next, images, active, forward, ready, commit) {
    const {from, to, before, after, beforeCopy, afterCopy} = ready;
    if (reduced.matches || !strip.animate || images.some(img=>!img.naturalWidth)) return commit();
    if (!before.naturalWidth || !beforeCopy.naturalWidth || !afterCopy.naturalWidth) return commit();
    const surface = layer(strip);
    if (!surface) return commit();
    const {canvas,ctx,w,h} = surface;
    const box = canvas.getBoundingClientRect(), origin = before.getBoundingClientRect();
    const tile = origin.width, end = to*(box.width-tile)/2;
    const expand = 520, wipe = 500, settle = 740;
    const duration = expand+wipe+settle;
    const wide = expand/duration, narrow = (expand+wipe)/duration;
    const timing = {fill:"both", easing:"cubic-bezier(.4,0,.32,1)"};
    const focus = parseFloat(after.style.objectPosition)/100;
    const incoming = photoLayer(after,afterCopy,box,tile,end,to!==1,false,
      {...timing, delay:expand+wipe, duration:settle});
    const outgoing = photoLayer(before,beforeCopy,box,tile,origin.left-box.left,active<0 && from!==1,true,
      {...timing, duration:expand});
    incoming.frame.style.visibility = "hidden";
    let changed = false;
    play("project", duration, t => {
      if (t>=wide && t<narrow) {
        ctx.clearRect(0,0,w,h);
        ctx.save();
        ctx.beginPath();
        if (forward) { ctx.translate(w,0); ctx.scale(-1,1); }
        pattern(ctx,next.slug,w,h,(t-wide)/(narrow-wide));
        ctx.clip();
        ctx.setTransform(1,0,0,1,0,0);
        paint(ctx,afterCopy,focus,w,h);
        ctx.restore();
      }
      // Change the grid while it is fully covered. Let the browser animate
      // the entire return to the tile without any further canvas paints.
      if (t>=.5 && !changed) {
        changed = true;
        incoming.frame.style.visibility = "";
        commit();
      }
      if (t>=narrow && canvas.isConnected) {
        outgoing.frame.remove();
        canvas.remove();
      }
      const opacity = 1-ease(t,.12,wide)+ease(t,narrow,.92);
      names.style.opacity = caption.style.opacity = copy.style.opacity = opacity;
    }, () => {
      canvas.remove();
      outgoing.frame.remove();
      incoming.frame.remove();
      names.style.opacity = caption.style.opacity = copy.style.opacity = "";
    }, incoming.crop);
  }
  return {arrive, section, prepare, project, finish};
}
