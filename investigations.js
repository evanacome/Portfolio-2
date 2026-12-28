(() => {
  const extra = key => "assets/extra/" + key + ".webp";
  const drawing = key => "drawings/" + key + ".webp";
  const room = i => "assets/investigations/attention-" + i + ".jpg";
  // Each image carries its own observation. The cover can be any image in the study.
  const items = [
    {
      name:"A curtain on Tryon", date:"Spring 2025", source:"Velare", tags:["Drawings","Research"], medium:"Interactive drawing",
      cover:"assets/velare-linework.png", ratio:1.32, lab:true
    },
    {
      name:"Designed Friction", date:"Ongoing", source:"Diploma research", tags:["Research","Drawings"], medium:"Perspective drawing",
      ratio:.75, process:"One-point perspective studies in Illustrator",
      images:[
        [room(1),"Classroom · Procession","What makes someone slow down at the threshold? I broke the floor into a sequence of orange planes and drew them toward a single vanishing point."],
        [room(2),"Office · Posture","What happens when a surface interrupts a familiar position? The orange ledges bring the change close to the body."],
        [room(3),"Lobby · Sight","A succession of orange frames narrows the field of view. I wanted to see how little of the room had to change to draw the eye forward."]
      ]
    },
    {
      name:"Contour in wire", cover:"assets/investigations/handbox.svg", source:"Handbox", id:"handbox", tags:["Fabrication","Academic"], medium:"Wire and light", ratio:1.12,
      process:"Wire, light and translucent panels · Fall 2022",
      images:[
        [extra("handbox-3"),"Drawing in space","I bent wire along the contours of my hand. Lifting the line off the paper gave it a second outline in shadow."],
        [extra("handbox-2"),"The first line","The drawing follows the ridges of the knuckles and the spaces between the fingers."],
        [extra("handbox-5"),"Testing the screen","I placed translucent panels between the light and the wire to control how much of the hand was visible."],
        [extra("handbox-7"),"The lit frame","Inside the frame, the outline shifts as the light moves behind the panels."]
      ]
    },
    {
      name:"From screen to seat", cover:"assets/investigations/garden-walk.svg?v=43", source:"Spirit Square Garden Walk", id:"garden-walk", tags:["Research","Drawings"], medium:"Grasshopper",
      process:"Rhino and Grasshopper · Research with Thomas Schmidt · Summer 2026", ratio:.85,
      images:[
        [extra("garden-walk-3"),"A bend in the screen","I varied the height and spacing of the ribs along the garden walk. A bend near the ground makes room to sit."],
        [extra("garden-walk-4"),"Setting the rules","The Grasshopper definition connects the profile of a rib to its position along the walk."],
        [extra("garden-walk-5"),"Control curves","A set of curves gathers the ribs at the base and fans them outward above eye level."],
        [extra("garden-walk-6"),"Overhead","Opening the upper ends of the ribs turns the enclosure into a canopy."]
      ]
    },
    {
      name:"Folding a threshold", cover:"assets/investigations/confessionals.svg", source:"Cardboard Confessionals", id:"confessionals", tags:["Fabrication","Built Work"], medium:"Cardboard", ratio:.93,
      process:"With Jack, Andrew, Lysander and Winni · Fall 2023",
      images:[
        [extra("confessionals-1"),"A sliver of light","We aligned the opening between two tapered walls with the long axis of the salon. A passerby comes into view for a moment."],
        [extra("confessionals-2"),"Crease and seam","Folding a flat sheet gave the wall depth. Each seam records the change in its direction."],
        [extra("confessionals-5"),"Holding the folds","The roof joints bring the two faceted surfaces together above the entrance."],
        [extra("confessionals-6"),"Looking through","The opening frames a narrow view down the room."]
      ]
    },
    {
      name:"Branching from a street", cover:"assets/investigations/mercato.svg?v=43", source:"Mercato Palinsesto", id:"mercato", tags:["Academic","Drawings"], medium:"Structural studies",
      ratio:1.24, process:"With Calla Smith and Hilleary Wray · Rome · Spring 2026",
      images:[
        [extra("mercato-8"),"Branching columns","The columns spread overhead to carry a timber canopy. Between them, the open ground continues the path down to the river."],
        [extra("mercato-3"),"Via Giulia","We used the street’s vanishing point to set the angle of the first branches."],
        [extra("mercato-4"),"Five arrangements","Changing the column positions reshapes the routes through the market."],
        [extra("mercato-9"),"A closer look","Steel plates connect the individual timber members where the column divides."]
      ]
    },
    {
      name:"Timber and tension", date:"Fall 2025", source:"Paramorphic", tags:["Fabrication","Built Work"], medium:"Full-scale tests", ratio:1.16, coverIndex:1,
      process:"Design-build studio · Fall 2025", link:"paramorphic.html?view=study#model", action:"Explore the 3D studies",
      images:[
        [drawing("paramorphic-4"),"Testing at full scale","Working with the frames at full scale let us check them against a body in motion. Could someone sit, reach or demonstrate an experiment?"],
        [drawing("paramorphic-3"),"Four families","We tested variations for seating, demonstration, display and shade."],
        [drawing("paramorphic-1"),"From line to frame","The position of each timber member changes the surface traced by the tensioned string."],
        ["assets/paramorphic-2.webp","The installation","On the lawn, the frames form a temporary chemistry exhibit for children."]
      ]
    },
    {
      name:"A ridge by the river", cover:"assets/investigations/rise.svg", source:"The Rise", id:"the-rise", tags:["Built Work","Fabrication"], medium:"Memorial study", ratio:1.25,
      process:"UNC Charlotte · Chimney Rock, NC · Summer 2026",
      images:[
        [extra("the-rise-4"),"Tracing the ridge","We traced the mountain profile with vertical ribs. Their changing height wraps a place to sit while leaving a view toward the Broad River."],
        [extra("the-rise-3"),"At the riverbank","The section follows the ground from the village to the water, placing the memorial between the two."],
        [extra("the-rise-6"),"Chimney Rock","Our team’s design was selected, built, delivered to Chimney Rock and displayed in the village."]
      ]
    },
    {
      name:"Light along the garden", date:"Fall 2026", cover:"assets/investigations/garden-light.svg", source:"Sana Nova", tags:["Drawings","Academic"], medium:"Sun and section", ratio:1.05,
      process:"ACE Studio · Evan Acome, Carly Ly-Hang and Alex Montgomery · Fall 2026", link:"sana-nova.html?page=13",
      images:[
        [drawing("sana-nova-17"),"Solstice","The sun path traces the exposure of the two wings around a garden that stays open to the neighborhood."],
        [drawing("sana-nova-11"),"Growing in section","Planting beds rise up the south wall, carrying the garden to the research floors."],
        [drawing("sana-nova-13"),"Greenhouse edge","At the scale of the façade, shelves for planting meet the glazed wall."],
        ["assets/sana-nova-3.webp","Inside the greenhouse","From the path below, the edge of the room reads as a vertical garden."]
      ]
    }
  ];
  // Keep the original study drawings and captions, then add the remaining
  // photographs and sheets from the corresponding project to that same reader.
  items.splice(6,0,{
    id:"interstice", source:"Interstice", name:"Light at the stair",
    tags:["Academic","Drawings"], medium:"Affordable housing", cover:extra("interstice-2"),
    ratio:1.26, images:[]
  });
  for (const item of items) {
    if(!item.id)continue;
    const work=extraProjects.find(p=>p.id===item.id);
    item.link=bookLinkFor(work.id);
    item.action="Project Book";
    item.date=work.term;
    item.process=[work.place,work.term,work.credit].join(" · ");
    views[work.id].forEach((caption,i)=>{
      const url=extra(work.id+"-"+(i+1));
      if(item.images.some(([src])=>src===url))return;
      item.images.push([url,caption,i===0?work.text:""]);
    });
  }
  const get = id => document.getElementById(id);
  const archive = get("archive"), viewer = get("study-reader");
  const area = viewer.querySelector(".study-image"), image = area.firstElementChild;
  const picks = get("picks");
  // Give every card a column so that the columns end as level as they can.
  // The first card of each column keeps its place at the top of the page.
  let arranging = 0;
  function arrange() {
    arranging = 0;
    const cards = [...archive.children].filter(card => !card.hidden);
    const columns = getComputedStyle(archive).gridTemplateColumns.split(" ").length;
    const spans = cards.map(card => Math.ceil(card.offsetHeight / 4));
    const totals = Array(columns).fill(0), chosen = [];
    let best = Infinity, layout = null;
    (function place(i) {
      if (i === cards.length) {
        const gap = Math.max(...totals) - Math.min(...totals);
        if (gap < best) { best = gap; layout = [...chosen]; }
        return;
      }
      const only = i < columns ? i : -1;
      for (let c = 0; c < columns; c++) {
        if (only >= 0 && c !== only) continue;
        totals[c] += spans[i]; chosen[i] = c;
        place(i + 1);
        totals[c] -= spans[i];
      }
    })(0);
    const next = Array(columns).fill(1);
    cards.forEach((card, i) => {
      const c = layout[i];
      card.style.gridArea = next[c] + " / " + (c + 1) + " / span " + spans[i] + " / span 1";
      next[c] += spans[i];
    });
  }
  const later = () => { arranging ||= requestAnimationFrame(arrange); };
  const observer = new ResizeObserver(later);
  for (const item of items) {
    const card=document.createElement("article");
    card.className="specimen";
    card.innerHTML='<button type="button" aria-haspopup="dialog"><span class="specimen-art"><img alt=""></span><span class="specimen-name"></span><span class="specimen-medium"></span></button>';
    const trigger=card.firstElementChild;
    const picture=card.querySelector("img");
    picture.loading=archive.children.length<3 ? "eager" : "lazy";
    picture.src=item.cover || item.images[item.coverIndex||0][0];
    picture.parentElement.style.aspectRatio=item.ratio;
    card.querySelector(".specimen-name").textContent=item.id?item.source:item.name;
    card.querySelector(".specimen-medium").textContent=[item.id?item.name:item.medium,item.date].filter(Boolean).join(" · ");
    if (item.lab) trigger.dataset.velare="";
    else trigger.onclick=()=>open(item);
    if(item.id){
      const link=document.createElement("a");
      link.href=item.link;
      link.textContent="Project Book ↗";
      link.setAttribute("aria-label","Open "+item.source+" project book");
      card.append(link);
    }
    archive.append(card);
    observer.observe(card);
  }
  const filters=[...document.querySelectorAll(".switch button")];
  const select=document.createElement("select");
  select.className="study-filter";
  select.setAttribute("aria-label","Filter studies");
  filters.forEach((b,i)=>select.add(new Option(i?b.textContent:"All studies",String(i))));
  select.onchange=()=>filters[select.selectedIndex].click();
  filters[0].parentElement.after(select);
  filters.forEach((button,i)=>button.onclick=()=>{
    filters.forEach(b=>b.setAttribute("aria-pressed",String(button===b)));
    select.selectedIndex=i;
    items.forEach((item,n)=>archive.children[n].hidden=i!==0&&!item.tags.includes(button.textContent));
    later();
  });
  if (location.hash === "#geometry") filters.find(button => button.textContent === "Drawings")?.click();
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
  function openLinkedStudy(){
    const item=items.find(i=>i.id && i.id===location.hash.slice(1));
    if(item)open(item);
  }
  if(!journey.previous)openLinkedStudy();
  window.addEventListener("hashchange",openLinkedStudy);
  viewer.addEventListener("close",()=>{
    if(study?.id && location.hash==="#"+study.id)history.replaceState(history.state,"",location.pathname+location.search);
  });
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
    get("observation").hidden=!note;
    image.src=src;
    [...picks.children].forEach((b,j)=>b.setAttribute("aria-pressed",String(at===j)));
    const thumb=picks.children[at];
    picks.scrollLeft=thumb.offsetLeft-(picks.clientWidth-thumb.offsetWidth)/2;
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
