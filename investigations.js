(() => {
  const extra = key => "assets/extra/" + key + ".webp";
  const drawing = key => "drawings/" + key + ".webp";
  const book = (key, page) => "extra-book.html?work=" + key + "#" + page;
  const room = i => "assets/investigations/attention-" + i + ".jpg";
  // Each image carries its own observation. The cover can be any image in the study.
  const items = [
    {
      name:"A curtain on Tryon", source:"Velare", group:"Geometry", medium:"Interactive drawing",
      cover:"assets/velare-linework.png", ratio:1.32, lab:true
    },
    {
      name:"Designed Friction", source:"Diploma research", group:"Perception", medium:"Perspective drawing",
      ratio:.75, process:"One-point perspective studies in Illustrator",
      images:[
        [room(1),"Classroom · Procession","What makes someone slow down at the threshold? I broke the floor into a sequence of orange planes and drew them toward a single vanishing point."],
        [room(2),"Office · Posture","What happens when a surface interrupts a familiar position? The orange ledges bring the change close to the body."],
        [room(3),"Lobby · Sight","A succession of orange frames narrows the field of view. I wanted to see how little of the room had to change to draw the eye forward."]
      ]
    },
    {
      name:"Contour in wire", cover:"assets/investigations/handbox.svg", source:"Handbox", group:"Making", medium:"Wire and light", ratio:1.12,
      process:"Wire, light and translucent panels · Fall 2022", link:book("handbox",1),
      images:[
        [extra("handbox-3"),"Drawing in space","I bent wire along the contours of my hand. Lifting the line off the paper gave it a second outline in shadow."],
        [extra("handbox-2"),"The first line","The drawing follows the ridges of the knuckles and the spaces between the fingers."],
        [extra("handbox-5"),"Testing the screen","I placed translucent panels between the light and the wire to control how much of the hand was visible."],
        [extra("handbox-7"),"The lit frame","Inside the frame, the outline shifts as the light moves behind the panels."]
      ]
    },
    {
      name:"From screen to seat", cover:"assets/investigations/garden-walk.svg?v=43", source:"Spirit Square Garden Walk", group:"Geometry", medium:"Grasshopper",
      process:"Rhino and Grasshopper · Research with Thomas Schmidt · Summer 2026", ratio:.85, link:book("garden-walk",3),
      images:[
        [extra("garden-walk-3"),"A bend in the screen","I varied the height and spacing of the ribs along the garden walk. A bend near the ground makes room to sit."],
        [extra("garden-walk-4"),"Setting the rules","The Grasshopper definition connects the profile of a rib to its position along the walk."],
        [extra("garden-walk-5"),"Control curves","A set of curves gathers the ribs at the base and fans them outward above eye level."],
        [extra("garden-walk-6"),"Overhead","Opening the upper ends of the ribs turns the enclosure into a canopy."]
      ]
    },
    {
      name:"Folding a threshold", cover:"assets/investigations/confessionals.svg", source:"Cardboard Confessionals", group:"Making", medium:"Cardboard", ratio:.93,
      process:"With Jack, Andrew, Lysander and Winni · Fall 2023", link:book("confessionals",1),
      images:[
        [extra("confessionals-1"),"A sliver of light","We aligned the opening between two tapered walls with the long axis of the salon. A passerby comes into view for a moment."],
        [extra("confessionals-2"),"Crease and seam","Folding a flat sheet gave the wall depth. Each seam records the change in its direction."],
        [extra("confessionals-5"),"Holding the folds","The roof joints bring the two faceted surfaces together above the entrance."],
        [extra("confessionals-6"),"Looking through","The opening frames a narrow view down the room."]
      ]
    },
    {
      name:"Branching from a street", cover:"assets/investigations/mercato.svg?v=43", source:"Mercato Palinsesto", group:"Geometry", medium:"Structural studies",
      ratio:1.24, process:"With Calla Smith and Hilleary Wray · Rome · Spring 2026", link:book("mercato",3),
      images:[
        [extra("mercato-8"),"Branching columns","The columns spread overhead to carry a timber canopy. Between them, the open ground continues the path down to the river."],
        [extra("mercato-3"),"Via Giulia","We used the street’s vanishing point to set the angle of the first branches."],
        [extra("mercato-4"),"Five arrangements","Changing the column positions reshapes the routes through the market."],
        [extra("mercato-9"),"A closer look","Steel plates connect the individual timber members where the column divides."]
      ]
    },
    {
      name:"Timber and tension", source:"Paramorphic", group:"Making", medium:"Full-scale tests", ratio:1.16, coverIndex:1,
      process:"Design-build studio · Fall 2025", link:"project.html?work=paramorphic&view=study#model", action:"Explore the 3D studies",
      images:[
        [drawing("paramorphic-4"),"Testing at full scale","Working with the frames at full scale let us check them against a body in motion. Could someone sit, reach or demonstrate an experiment?"],
        [drawing("paramorphic-3"),"Four families","We tested variations for seating, demonstration, display and shade."],
        [drawing("paramorphic-1"),"From line to frame","The position of each timber member changes the surface traced by the tensioned string."],
        ["assets/paramorphic-2.webp","The installation","On the lawn, the frames form a temporary chemistry exhibit for children."]
      ]
    },
    {
      name:"A ridge by the river", cover:"assets/investigations/rise.svg", source:"The Rise", group:"Perception", medium:"Memorial study", ratio:1.25,
      process:"UNC Charlotte · Chimney Rock, NC · Summer 2026", link:book("the-rise",1),
      images:[
        [extra("the-rise-4"),"Tracing the ridge","We traced the mountain profile with vertical ribs. Their changing height wraps a place to sit while leaving a view toward the Broad River."],
        [extra("the-rise-3"),"At the riverbank","The section follows the ground from the village to the water, placing the memorial between the two."],
        [extra("the-rise-6"),"Chimney Rock","Our team’s design was selected, built, delivered to Chimney Rock and displayed in the village."]
      ]
    },
    {
      name:"Light along the garden", cover:"assets/investigations/garden-light.svg", source:"Sana Nova", group:"Perception", medium:"Sun and section", ratio:1.05,
      process:"ACE Studio · Evan Acome, Carly Ly-Hang and Alex Montgomery", link:"project.html?work=sana-nova&page=7",
      images:[
        [drawing("sana-nova-17"),"Solstice","The sun path traces the exposure of the two wings around a garden that stays open to the neighborhood."],
        [drawing("sana-nova-11"),"Growing in section","Planting beds rise up the south wall, carrying the garden to the research floors."],
        [drawing("sana-nova-13"),"Greenhouse edge","At the scale of the façade, shelves for planting meet the glazed wall."],
        ["assets/sana-nova-3.webp","Inside the greenhouse","From the path below, the edge of the room reads as a vertical garden."]
      ]
    }
  ];
  const get = id => document.getElementById(id);
  const archive = get("archive"), viewer = get("study-reader");
  const area = viewer.querySelector(".study-image"), image = area.firstElementChild;
  const picks = get("picks");
  const observer = new ResizeObserver(entries => {
    // Measure the real captions as well as the artwork, including wrapped labels.
    for (const entry of entries) {
      const card = entry.target;
      card.style.gridRowEnd = "span " + Math.ceil(card.offsetHeight/4);
    }
  });
  for (const item of items) {
    const card=document.createElement("button");
    card.className="specimen";
    card.dataset.group=item.group;
    card.setAttribute("aria-haspopup","dialog");
    card.innerHTML='<span class="specimen-art"><img alt=""></span><span class="specimen-name"></span><span class="specimen-medium"></span>';
    const picture=card.querySelector("img");
    picture.loading=archive.children.length<3 ? "eager" : "lazy";
    picture.src=item.cover || item.images[item.coverIndex||0][0];
    picture.parentElement.style.aspectRatio=item.ratio;
    card.querySelector(".specimen-name").textContent=item.name;
    card.querySelector(".specimen-medium").textContent=item.medium;
    if (item.lab) card.dataset.velare="";
    else card.onclick=()=>open(item);
    archive.append(card);
    observer.observe(card);
  }
  const filters=[...document.querySelectorAll(".switch button")];
  filters.forEach((button,i)=>button.onclick=()=>{
    filters.forEach(b=>b.setAttribute("aria-pressed",String(button===b)));
    for (const tile of archive.children) tile.hidden = i!==0 && tile.dataset.group!==button.textContent;
  });
  // The review link opens the existing Geometry filter. Plain Studies links keep showing all work.
  if (location.hash === "#geometry") filters.find(button => button.textContent === "Geometry")?.click();
  let study, at, touch;
  function open(item) {
    study=item;
    get("study-source").textContent=item.source;
    get("medium").textContent=item.process;
    get("related").hidden=!item.link;
    get("related").textContent=item.action || "View project";
    get("related").href=item.link || "#";
    picks.replaceChildren(...item.images.map(([url,title],i)=>{
      const b=document.createElement("button");
      b.setAttribute("aria-label",title);
      const img=new Image();
      img.alt="";
      img.src=url;
      b.append(img);
      b.onclick=()=>show(i);
      return b;
    }));
    viewer.showModal();
    show(item.coverIndex||0);
  }
  journey.remember("studies",()=>({filter:filters.findIndex(b=>b.getAttribute("aria-pressed")==="true"),item:viewer.open?items.indexOf(study):-1,at}),
    data=>{
      filters[data.filter]?.click();
      if(data.item>=0){open(items[data.item]);show(data.at)}
    });
  if(location.hash==="#designed-friction"&&journey.origin?.label==="Computation"){
    viewer.addEventListener("close",()=>history.back(),{once:true});
  }
  if(location.hash==="#designed-friction"&&!journey.previous){
    const study=items.find(item=>item.name==="Designed Friction");
    if(study)requestAnimationFrame(()=>{
      open(study);
      const i=["classroom","office","lobby"].indexOf(new URLSearchParams(location.search).get("room"));
      if(i>=0)show(i);
    });
  }
  function show(i) {
    at=(i+study.images.length)%study.images.length;
    const [src,title,note]=study.images[at];
    image.alt=study.source+", "+title;
    get("study-name").textContent=title;
    get("observation").textContent=note;
    image.src=src;
    [...picks.children].forEach((b,j)=>b.setAttribute("aria-pressed",String(at===j)));
    zoom(false);
  }
  function zoom(on,event) {
    const rect=image.getBoundingClientRect();
    const x=event?(event.clientX-rect.left)/rect.width:.5, y=event?(event.clientY-rect.top)/rect.height:.5;
    const w=area.clientWidth,h=area.clientHeight,ratio=image.naturalWidth/image.naturalHeight||1;
    const scale=on?(w<640?3:2.15):1;
    image.style.width=Math.min(w,h*ratio)*scale+"px";
    image.style.height=Math.min(h,w/ratio)*scale+"px";
    area.classList.toggle("magnified",on);
    get("fit").textContent=on?"Fit image":"Zoom in";
    area.scrollTo(x*image.offsetWidth-w/2,y*image.offsetHeight-h/2);
  }
  image.onload=()=>{ if(viewer.open) zoom(false); };
  new ResizeObserver(()=>{ if(viewer.open) zoom(false); }).observe(area);
  const large=()=>area.classList.contains("magnified");
  image.onclick=e=>zoom(!large(),e);
  get("fit").onclick=()=>zoom(!large());
  viewer.querySelector(".close").onclick=()=>viewer.close();
  viewer.onkeydown=e=>{
    if (large() || e.altKey || e.metaKey || !["ArrowLeft","ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    show(at+(e.key==="ArrowLeft"?-1:1));
    if(picks.contains(e.target))picks.children[at].focus();
  };
  area.addEventListener("touchstart",e=>{touch=!large()&&e.touches.length===1?e.touches[0]:null;},{passive:true});
  area.addEventListener("touchend",e=>{
    if (!touch) return;
    const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
    touch=null;
    if(Math.abs(dx)>Math.max(44,Math.abs(dy)*1.5)) {
      if(e.cancelable)e.preventDefault();
      show(at+(dx<0?1:-1));
    }
  },{passive:false});
})();
