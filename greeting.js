// Original 64 × 54 pixel character. Each row is drawn at native resolution.
// Separate profiles, limbs and props keep the hair and face sharp throughout.
(() => {
  const dialog = document.getElementById("evan-welcome");
  if (!dialog?.open) return;
  const canvas = dialog.querySelector("canvas");
  const pen = canvas.getContext("2d");
  if (!pen) return;
  const colors = {
    x:"#211c26", h:"#35252b", b:"#553533", t:"#79493c", r:"#9e634b", u:"#c38860",
    s:"#c37358", p:"#e99971", f:"#ffc496", l:"#ffdaab", c:"#ef8568", m:"#9f4739",
    j:"#292936", k:"#383946", n:"#545566", a:"#757484", w:"#fff8e9",
    // Faded blue denim and a loose, washed green tee.
    d:"#303953", o:"#445576", y:"#677fa2", e:"#92a9c4",
    D:"#213939", G:"#375751", T:"#4e796d", L:"#78998a",
    g:"#a1a1a9", v:"#cfced1", i:"#eeeef2", z:"#67c4ac", q:"#f2bb51"
  };
  function rect(x,y,w,h,key) {
    pen.fillStyle = colors[key];
    pen.fillRect(x,y,w,h);
  }
  function art(x,y,rows) {
    rows.forEach((row,i) => {
      for(let j=0; j<row.length; j++) {
        if (row[j] !== ".") rect(x+j,y+i,1,1,row[j]);
      }
    });
  }
  const face = [
    "......xxx.....xxxx......",
    "....xxbbtxx.xxbtbbxx....",
    "...xbttttbbxhttttttbx...",
    "..xbtrrrttbbbttrrttbbx..",
    "..xbtrttbbbbbbttrtbbhx..",
    ".xxbtbbbhhhbhbbttbbbhxx.",
    ".xbbtbhhbpppphbbbtbbbhx.",
    ".xhbbhhbflllfphbbbbbhhx.",
    ".xhbhhbflllllffphbbbhhx.",
    "..xhhbfllllllllffphhhx..",
    "..xhbflllllllllfffphhx..",
    "..xhfllbbblffffbbbfphx..",
    "..xhflblllffffpfffbphx..",
    "..xhflffxxffffffxxfphx..",
    ".xpphfffxxffffffxxfhppx.",
    ".xfppfffxxffffffxxfpsfx.",
    "..xsfpccffffppfffccfpx..",
    "...xxpfffffpspffffpxx...",
    "....xppffbhhhhhbfppx....",
    ".....xpphhhbbbhhhpx.....",
    "......xppfwwwwwfpx......",
    ".......xppmmmmppx.......",
    "........xssppssx........",
    ".........xxssxx........."
  ];
  const profile = [
    ".......xxx.....xxx......",
    ".....xxttbbxxxxttbxx....",
    "...xxbttrttbbbtttttbxx..",
    "..xbbtrrtttbbtttrrrttbx.",
    ".xbtttttbbbbbttrttttbbx.",
    ".xbbtbbbhbbbbbbtttbbbhx.",
    "xbbbrbbbhhhhbbbbbbhhbbx.",
    "xhbbbbbhhhhhbbbpphhhhhx.",
    "xhhbbhhbbhhbbbpffphhhxx.",
    "xhhbbhbbbhhhbpfllffphx..",
    "xhhbhhbbbhhhbfllffffpx..",
    ".xhhhbbhhhhhpfllfbbbpx..",
    ".xhhhhhhhhbbflffbfffpx..",
    ".xbbhhhpphhbfflfffxfx...",
    "..xhhhpfpphbffffffxfx...",
    ".xbhhhsffshbffffffxlfx..",
    "..xhhhhppphbfccfffffppx.",
    "..xbhhhhhpspffffffffsx..",
    "...xxhhhhpspffffbbhhbx..",
    ".....xxxpsppffbhhhbhx...",
    "........xspppffpwwwx....",
    ".........xspppffmmx.....",
    "..........xssppppx......",
    "...........xxssxx......."
  ];
  const shirt = [
    ".....xxssssxx.....",
    "...xxLGppppGLxx...",
    "..xLLTDhhhhDTTLx..",
    ".xLTTTTGGGGTTTTTx.",
    ".xTTTTTTTTTTTTTGx.",
    "xLTTGTTTTTTTTGGTGx",
    "xTTTGTTTTTTiwGGTGx",
    "xTTTGTTTTTTTTGGTGx",
    "xGGDTTTTTTTTTGDGGx",
    "xxxDTTTGTTTTTGDxxx",
    "...DTTTGTTTTGGD...",
    "...xGTTTTTTGGTx...",
    "...xTTTTTTTTTGx...",
    "...xGTTGGGTTGGx...",
    "...xxxxxxxxxxxx..."
  ];
  const trousers = [
    ".xyyyyyyyyyox.",
    ".xeyyyyoyyyox.",
    ".xyyyyooyyyox.",
    ".xyyyodoyeyox.",
    ".xyyyoxxyyyox.",
    ".xyyooxxoyyox.",
    ".xeyyoxxoyyox.",
    "xeyyox..xoyyox",
    "xoyyox..xoyyox",
    "xyyyox..xyyyox",
    "xeyyox..xoyyox",
    "xoyyox..xyoyox",
    "xddddx..xddddx"
  ];
  function head(dy, side, blink, down=false) {
    art(20+(side?2:0),1+dy,side?profile:face);
    if (!side && blink) {
      for (const x of [28,36]) {
        rect(x,14+dy,2,3,"f");
        rect(x-1,16+dy,3,1,"h");
      }
    }
    if (!side && down && !blink) {
      for (const x of [28,36]) {
        rect(x,14+dy,2,1,"f");
        rect(x,17+dy,2,1,"x");
      }
    }
  }
  function shoes() {
    art(25,35,trousers);
    art(24,48,[".xxxxxx..xxxxxx.","xvvvgax..xagvvvx","xwwwwwx..xwwwwwx","xxxxxxx..xxxxxxx"]);
  }
  function arm(x,y,watch) {
    art(x,y,["xppx","xlpx","xfpx","xfpx","xpfx",".xx."]);
    if(watch)art(x-1,y+2,[".xxxx.","xwggax",".xxxx."]);
  }
  function wave(dy,frame) {
    const dx = [0,-1,-2,-1][frame%4];
    art(17,26+dy,[".....xxLT","xppxxLTTT","xfppxTTTG","xffpxTGGD",".xxxxxxxx"]);
    art(16+dx,20+dy,[
      "..x.x..",
      ".xlxfx.",
      ".xlxfx.",
      "xflffxx",
      "xffflfx",
      ".xffppx",
      "..xppx.",
      "...xpx."
    ]);
    rect(19+dx,27+dy,4-dx,2,"p");
    if (frame === 0 || frame === 2) {
      rect(12+dx,21+dy,2,1,"o");
      rect(14+dx,18+dy,1,2,"o");
    }
  }
  function keyboard(dy,beat) {
    // Stepped keyboard deck, offset key rows, a long space bar and a return key.
    art(20,32,[
      "..xxxxxxxxxxxxxxxxxxxx..",
      ".xkkkkkkkkkkkkkkkkkkkkx.",
      ".xjjjjjjjjjjjjjjjjjjjjx.",
      "xkkkkkkkkkkkkkkkkkkkkkkx",
      "xjjjjjjjjjjjjjjjjjjjjjjx",
      "xkkkkkkkkkkkkkkkkkkkkkkx",
      "xaaaaaaaaaaaaaaaaaaaaaax",
      "xggggggggggggggggggggggx",
      ".xxxxxxxxxxxxxxxxxxxxxx."
    ]);
    for (let i=0;i<7;i++) {
      rect(22+i*3,33,2,1,"i");
      rect(22+i*3,35,2,1,i===6?"z":"v");
      rect(22+i*3,37,2,1,"i");
    }
    rect(28,37,8,1,"w");
    for (const left of [true,false]) {
      const tap = beat%2===Number(left);
      const h = 30+dy;
      const x = left ? 23 : 37;
      rect(x,h,4,5-dy,"x");
      rect(x+1,h,2,4-dy,"p");
      if(!left)rect(x,h+1,4,1,"a");
      const fx = (left ? 24 : 35) + (left ? 1 : -1)*((beat>>1)%2);
      const fy = 30 + (tap ? 2 : 0);
      art(fx,fy,[".xxx.","xflfx","xffpx","xpppx",".xxx."]);
      if (tap) rect(fx+1,fy+5,2,1,"q");
      if (!tap) {
        rect(x-2,29+dy,1,2,"a");
        rect(x+5,30+dy,1,1,"a");
      }
    }
  }
  function front(dy,blink,waving=-1,beat=-1) {
    shoes();
    if (beat<0) {
      if(waving<0) arm(23,30+dy,false);
      arm(37,30+dy,true);
    }
    art(23,21+dy,shirt);
    if(waving>=0) wave(dy,waving);
    head(dy+(beat>=0?1:0),false,blink,beat>=0);
    if(beat>=0) keyboard(dy,beat);
  }


  // Each stride has two foot plants, two passing poses and four in-betweens.
  // Coordinates are shoe centers and sole levels, in sprite pixels.
  const walkFeet = [[38,42],[36,43],[33,43],[30,43],[26,42],[27,40],[31,40],[35,41]];
  const runFeet  = [[40,41],[37,43],[33,43],[28,42],[23,38],[24,36],[30,38],[37,39]];
  function limb(ax,ay,bx,by,wide,shade) {
    const len=Math.max(1,Math.abs(bx-ax),Math.abs(by-ay));
    for(let i=0;i<=len;i++){
      const x=Math.round(ax+(bx-ax)*i/len), y=Math.round(ay+(by-ay)*i/len);
      rect(x-Math.floor(wide/2),y-Math.floor(wide/2),wide,wide,shade);
    }
  }
  function leg(frame,run,near,dy) {
    const [x,sole]=(run?runFeet:walkFeet)[frame];
    const y=sole+8;
    const kneeX=Math.round((x+31)/2)+(frame>4?run?4:2:1);
    const kneeY=Math.min(y-3,41+dy);
    for(const [width,key] of [[6,"x"],[4,near?"y":"o"]]){
      limb(32,34+dy,kneeX,kneeY,width,key);
      limb(kneeX,kneeY,x,y-3,width,key);
    }
    art(x-3,y-3,["xxxxx..","xgvvvxx","xwwwwwx","xxxxxxx"]);
  }
  function swing(frame,run,near,dy) {
    const f=[-3,-2,0,2,3,2,0,-2][frame];
    const reach=f*(run?2:1);
    const x=32+reach, y=33+dy-(run?Math.max(f,0)+1:0);
    for(const [w,shade] of [[4,"x"],[2,near?"f":"s"]]) {
      limb(31,26+dy,x-2,y,w,shade);
      limb(x-2,y,x+(run?2:0),y+(run?-2:2),w,shade);
    }
    if(near) {
      rect(x-2,y,4,1,"a");
      rect(x,y,1,1,"w");
      limb(31,25+dy,31+f,27+dy,6,"x");
      limb(31,25+dy,31+f,27+dy,4,"T");
    }
  }
  function side(frame,run) {
    const dy=(run?[0,1,0,-1]:[1,1,0,0])[frame%4];
    const far=(frame+4)%8;
    leg(far,run,false,dy);
    leg(frame,run,true,dy);
    swing(far,run,false,dy);
    art(26,22+dy,[
      "...xxGppppxx",
      "..xTLTGhhhhx",
      ".xLTTTTGGGTx",
      ".xLTTTTTTTGx",
      ".xTTTTTTTTGx",
      "xGTTTTTTTTGx",
      "xTGTTTTTTTGx",
      "xGGTTTTTTTxx",
      "xGTTTTGTGGx.",
      "xGGTTTTTTGx.",
      "xGTTTTTTTGx.",
      "xGTTTTTTTTGx",
      "xGGTTTTGGGGx",
      "xxxxxxxxxxxx"
    ]);
    swing(frame,run,true,dy);
    head(dy,true,false);
    if(run && dialog.dataset.action==='leave') {
      rect(8-frame%3,27,5+frame%3,1,"v");
      rect(6+frame%4,24,4,1,"g");
      rect(12-frame%5,46,3,1,"v");
    }
  }
  function draw(x,pose) {
    canvas.style.transform="translateX("+Math.round(x)+"px)";
    pen.clearRect(0,0,canvas.width,canvas.height);
    rect(24,50,16,4,"i");
    rect(21,51,22,2,"i");
    rect(25,51,14,2,"v");
    pose();
  }

  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  const balloon=dialog.querySelector(".hello-balloon");
  const form=dialog.querySelector("form");
  const events=new AbortController();
  const opt={signal:events.signal};
  let frameId, timer, safety, x=0, lastStep=-1, started, greetingAt, waveAt;
  // Reveal the existing text without announcing each keystroke or reflowing the card.
  const lines = [...balloon.querySelectorAll("#hello-name, #hello-line")];
  let typingTimer, introduced = false;
  function finishText() {
    clearTimeout(typingTimer);
    for (const line of lines) {
      if (line.childElementCount) line.textContent = line.textContent;
    }
  }
  function introduce() {
    if (introduced || reduce.matches) {
      introduced = true;
      return finishText();
    }
    introduced = true;
    const letters = [];
    for (const line of lines) {
      const row = Array.from(line.textContent, char => {
        const span = document.createElement("span");
        span.textContent = char;
        span.className = "untyped";
        return span;
      });
      line.replaceChildren(...row);
      letters.push(...row);
    }
    let index = 0;
    letters[0].classList.add("typing-caret");
    function typeLetter() {
      const letter = letters[index++];
      letter.classList.remove("untyped","typing-caret");
      if (index === letters.length) return finishText();
      letters[index].classList.add("typing-caret");
      const pause = letter.textContent === "." ? 210 : letter.textContent === "," ? 100 : 33;
      typingTimer = setTimeout(typeLetter, pause);
    }
    typingTimer = setTimeout(typeLetter, 130);
  }
  function cancel() {
    clearTimeout(typingTimer);
    cancelAnimationFrame(frameId);
    clearTimeout(timer);
    clearTimeout(safety);
  }
  function close() {
    cancel();
    if(dialog.open) dialog.close();
  }
  function cleanup() {
    cancel();
    events.abort();
    document.documentElement.removeAttribute("data-welcome");
    dialog.remove();
  }
  function appear() {
    cancel();
    introduce();
    dialog.dataset.action="hello";
    x=0;
    greetingAt=waveAt=performance.now();
    if(reduce.matches) draw(0,()=>front(0,false));
    else idle();
  }
  function idle() {
    const now=performance.now();
    const elapsed=now-greetingAt;
    const waveTime=now-waveAt;
    const waving=waveTime<890;
    const eyes=elapsed%3450;
    const blink=eyes>2230 && eyes<2370;
    const dy=elapsed%2600>1780?1:0;
    draw(0,()=>front(dy,blink,waving?Math.floor(waveTime/112):-1));
    // At rest only redraw when his posture or expression changes.
    const delay=waving ? 95 : Math.min(
      (eyes<2230?2230:eyes<2370?2370:5680)-eyes,
      (dy?2600:1780)-elapsed%2600);
    timer=setTimeout(idle,Math.max(16,Math.ceil(delay)));
  }
  function greet() {
    if(reduce.matches || dialog.dataset.action!=="hello") return;
    if(performance.now()-waveAt<900) return;
    waveAt=performance.now();
    clearTimeout(timer);
    idle();
  }
  function approach(now) {
    started??=now;
    const px=canvas.clientWidth/64;
    const distance=dialog.clientWidth/2+px*15;
    const duration=Math.min(1540,640+distance*.86);
    // A frame timestamp may slightly predate the event that queued it.
    const elapsed=Math.max(0,now-started);
    const t=Math.min(1,elapsed/duration);
    if(t>=1) return appear();
    // Walk in from the left and shorten the last step before turning.
    const remaining=t<.8?1-t/.9:Math.pow(1-t,2)/.36;
    x=-distance*remaining;
    const step=Math.floor(elapsed/(distance/px>120 ? 53 : 68));
    if(step!==lastStep) {
      lastStep=step;
      draw(x,()=>side(step%8,t<.72 && distance/px>108));
    } else canvas.style.transform="translateX("+Math.round(x)+"px)";
    frameId=requestAnimationFrame(approach);
  }
  function enter(e) {
    e.preventDefault();
    if(e.repeat) return;
    if(dialog.dataset.action==="leave" || reduce.matches) return close();
    cancel();
    if(dialog.dataset.action==="walk") balloon.style.visibility="hidden";
    dialog.dataset.action="leave";
    const start=performance.now();
    const from=x;
    const reach=from<-1?165:0;
    const typing=620;
    const run=Math.min(800,435+dialog.clientWidth*.145);
    function depart(now) {
      const t=Math.max(0,now-start);
      if(t<reach) {
        draw(from*(1-t/reach),()=>side(Math.floor(t/45)%8,true));
      } else if(t<reach+typing) {
        const beat=Math.floor((t-reach)/78);
        draw(0,()=>front(beat%2,false,-1,beat));
      } else {
        const progress=(t-reach-typing)/run;
        if(progress>=1) return close();
        const end=dialog.clientWidth/2+canvas.clientWidth*.48;
        draw(end*progress*(.65+.35*progress),()=>side(Math.floor((t-reach-typing)/49)%8,true));
      }
      frameId=requestAnimationFrame(depart);
    }
    safety=setTimeout(close,reach+typing+run+120);
    frameId=requestAnimationFrame(depart);
  }
  dialog.addEventListener("close",cleanup,{once:true});
  form.addEventListener("submit",enter,opt);
  dialog.addEventListener("keydown",e=>{
    if(e.key==="Tab") dialog.dataset.keys="";
    if(e.target===dialog && (e.key==="Enter" || e.key===" ")) enter(e);
  },opt);
  window.addEventListener("pagehide",close,opt);
  window.addEventListener("hashchange",close,opt);
  canvas.addEventListener("pointerenter",greet,opt);
  canvas.addEventListener("pointerdown",greet,opt);
  reduce.addEventListener("change",()=>dialog.dataset.action==="leave"?close():appear(),opt);
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden) {
      if(dialog.dataset.action==="leave") close();
      else cancel();
    } else if(dialog.open) appear();
  },opt);
  try {
    sessionStorage.setItem("ea-welcome",document.documentElement.dataset.welcome);
  } catch { /* Private browsing can disable session storage. */ }
  if(reduce.matches) appear();
  else {
    dialog.dataset.action="walk";
    approach(performance.now());
  }
})();
