(() => {
  const extra = key => "assets/extra/" + key + ".webp";
  const drawing = key => "drawings/" + key + ".webp";
  const room = i => "assets/investigations/attention-" + i + ".jpg";
  // Every project, newest first, with the studies beside the projects they belong to.
  // "page" opens the project's own page. The rest open in the reader below, with a caption for each image.
  const items = [
    {name:"Sana Nova", type:"Health research center", date:"Fall 2026", tags:["Projects", "Computation"], page:"sana-nova.html", cover:"assets/preview/sana-nova-light-1280.webp", ratio:1.34},
    {
      kind:"project", id:"designed-friction", type:"Diploma research", date:"Ongoing", tags:["Projects","Computation"],
      name:"Designed Friction", source:"Designed Friction", 
      ratio:.75, process:"Diploma research · One-point perspective studies in Illustrator",
      images:[
        [room(1),"Classroom · Procession","What makes someone slow down at the threshold? I broke the floor into a sequence of orange planes and drew them toward a single vanishing point."],
        [room(2),"Office · Posture","What happens when a surface interrupts a familiar position? The orange ledges bring the change close to the body."],
        [room(3),"Lobby · Sight","A succession of orange frames narrows the field of view. I wanted to see how little of the room had to change to draw the eye forward."]
      ]
    },
    {
      type:"Study for Sana Nova", date:"Fall 2026", tags:["Studies"],
      name:"Light along the garden", cover:"assets/investigations/garden-light.svg", source:"Sana Nova", ratio:1.05,
      process:"ACE Studio · Evan Acome, Carly Ly-Hang and Alex Montgomery · Fall 2026", link:"sana-nova.html?page=15",
      images:[
        [drawing("sana-nova-17"),"Solstice","The sun path traces the exposure of the two wings around a garden that stays open to the neighborhood."],
        [drawing("sana-nova-11"),"Growing in section","Planting beds rise up the south wall, carrying the garden to the research floors."],
        [drawing("sana-nova-13"),"Greenhouse edge","At the scale of the façade, shelves for planting meet the glazed wall."],
        ["assets/sana-nova-3.webp","Inside the greenhouse","From the path below, the edge of the room reads as a vertical garden."]
      ]
    },
    {name:"Mercato Trigario", type:"Market hall and garden in Rome", date:"2026", tags:["Projects"], page:"mercato-trigario.html", cover:"assets/preview/mercato-trigario-light-1280.webp", ratio:1.34},
    {name:"The Rise", type:"Hurricane Helene memorial", date:"Summer 2026", tags:["Projects", "Built work", "Computation"], page:"the-rise.html", cover:"assets/preview/the-rise-light-1280.webp", ratio:1.34},
    {
      kind:"project", id:"research-co-design", source:"Research Co-design", name:"Research Co-design", type:"Design research", date:"2026",
      tags:["Projects","Computation"], cover:extra("co-design-1"), ratio:1.4, process:"Co-research designer · 2026",
      images:[
        [extra("co-design-1"),"A surface that curls","Tiles lift away from the wall and show the color on their undersides. I helped develop the tiles as a co-research designer."],
        [extra("co-design-9"),"A smaller tile","The same curl at a smaller size gives the wall a finer texture."]
      ]
    },
    {name:"Garden Veils", type:"Garden walk sculpture", date:"Summer 2026", tags:["Projects", "Computation"], page:"garden-veils.html", cover:"assets/preview/garden-veils-light-1280.webp", ratio:0.86, focus:"42% 50%"},
    {
      type:"Study for The Rise", date:"Summer 2026", tags:["Studies","Computation"],
      name:"A ridge by the river", cover:"assets/investigations/rise.svg", source:"The Rise", id:"the-rise", ratio:1.25,
      process:"UNC Charlotte · Chimney Rock, NC · Summer 2026",
      images:[
        [extra("the-rise-4"),"Tracing the ridge","We traced the mountain profile with vertical ribs. Their changing height wraps a place to sit while leaving a view toward the Broad River."],
        [extra("the-rise-3"),"At the riverbank","The section follows the ground from the village to the water, placing the memorial between the two."],
        [extra("the-rise-6"),"Chimney Rock","Our team’s design was selected, built, delivered to Chimney Rock and displayed in the village."]
      ]
    },
    {
      kind:"project", id:"interstice", source:"Interstice", name:"Interstice", type:"Affordable housing", date:"Summer 2026",
      tags:["Projects"], cover:extra("interstice-1"), ratio:1.6, images:[]
    },
    {
      type:"Study for Spirit Square Garden Walk", date:"Summer 2026", tags:["Studies","Computation"],
      name:"From screen to seat", cover:"assets/investigations/garden-walk.svg?v=43", source:"Spirit Square Garden Walk", id:"garden-walk", 
      process:"Rhino and Grasshopper · Research with Thomas Schmidt · Summer 2026", ratio:.85,
      images:[
        [extra("garden-walk-3"),"A bend in the screen","I varied the height and spacing of the ribs along the garden walk. A bend near the ground makes room to sit."],
        [extra("garden-walk-4"),"Setting the rules","The Grasshopper definition connects the profile of a rib to its position along the walk."],
        [extra("garden-walk-5"),"Control curves","A set of curves gathers the ribs at the base and fans them outward above eye level."],
        [extra("garden-walk-6"),"Overhead","Opening the upper ends of the ribs turns the enclosure into a canopy."]
      ]
    },
    {
      kind:"project", type:"Market in Rome", date:"Spring 2026", tags:["Projects","Computation"],
      name:"Branching from a street", cover:"assets/extra/mercato-1.webp", source:"Mercato Palinsesto", id:"mercato", 
      ratio:1.5, process:"With Calla Smith and Hilleary Wray · Rome · Spring 2026",
      images:[
        [extra("mercato-8"),"Branching columns","The columns spread overhead to carry a timber canopy. Between them, the open ground continues the path down to the river."],
        [extra("mercato-3"),"Via Giulia","We used the street’s vanishing point to set the angle of the first branches."],
        [extra("mercato-4"),"Five arrangements","Changing the column positions reshapes the routes through the market."],
        [extra("mercato-9"),"A closer look","Steel plates connect the individual timber members where the column divides."]
      ]
    },
    {name:"Limen Station", type:"Charlotte Gateway Station proposal", date:"2024 to 2026", tags:["Projects", "Computation"], page:"limen-station.html", cover:"assets/preview/wave-station-park-walk-1280.webp", ratio:1.3, focus:"42% 50%"},
    {name:"Paramorphic", type:"Chemistry exhibition", date:"Fall 2025", tags:["Projects", "Built work", "Computation"], page:"paramorphic.html", cover:"assets/preview/paramorphic-motion-light-1280.webp", ratio:1.29},
    {
      type:"Study for Paramorphic", date:"Fall 2025", tags:["Studies","Computation"],
      name:"Timber and tension", source:"Paramorphic", ratio:1.16, coverIndex:1,
      process:"Design-build studio · Fall 2025", link:"paramorphic.html?view=study#model", action:"Explore the 3D studies",
      images:[
        [drawing("paramorphic-4"),"Testing at full scale","Working with the frames at full scale let us check them against a body in motion. Could someone sit, reach or demonstrate an experiment?"],
        [drawing("paramorphic-3"),"Four families","We tested variations for seating, demonstration, display and shade."],
        [drawing("paramorphic-1"),"From line to frame","The position of each timber member changes the surface traced by the tensioned string."],
        ["assets/paramorphic-2.webp","The installation","On the lawn, the frames form a temporary chemistry exhibit for children."]
      ]
    },
    {name:"Water Cherry House", type:"Case study of a house by Kengo Kuma", date:"Fall 2025", tags:["Projects"], page:"water-cherry.html", cover:"assets/preview/water-cherry-light-1280.webp", ratio:1.34},
    {name:"Velare", type:"Carolina Theatre addition", date:"Spring 2025", tags:["Projects", "Computation"], page:"velare.html", cover:"assets/preview/velare-light-1280.webp", ratio:0.8, focus:"49% 50%"},
    {
      type:"Study for Velare", date:"Spring 2025", tags:["Studies","Computation"],
      name:"A curtain on Tryon", source:"Velare", 
      cover:"assets/velare-linework.png", ratio:1.32, lab:true
    },
    {name:"Schwarz Diamond", type:"Form finding and fabrication", date:"Spring 2025", tags:["Projects", "Computation"], page:"schwarz-diamond.html", cover:"pages/scroll/schwarz-diamond/inside-1000.webp", ratio:1.6},
    {
      type:"Grasshopper studies", date:"Spring 2025", tags:["Studies","Computation"],
      name:"Curves into surfaces", source:"Curves into surfaces", id:"curves-into-surfaces", ratio:.95,
      process:"Rhino and Grasshopper · Spring 2025",
      images:[
        [extra("surfaces-1"),"A façade that twists","The script pulls rows of points apart along a curve. The lines between them bend with the points and become the fins of a façade."],
        [extra("surfaces-2"),"The same façade in lines","The fins draw close and open again as they rise."],
        [extra("surfaces-3"),"Form finding","A flat mesh lifts into layers. I dragged its corners, mirrored it and let the script smooth the edges."],
        [extra("surfaces-4"),"Simple surfaces","Three small surfaces, each repeated and turned into a larger form."]
      ]
    },
    {
      kind:"project", id:"transportation-station", source:"Charlotte Transportation Station", name:"Charlotte Transportation Station",
      type:"Bus station and workshop", date:"Fall 2024", tags:["Projects"], cover:extra("station-1"), ratio:1.75, focus:"50% 60%",
      process:"South End, Charlotte · Precedent study with Erik · Fall 2024",
      images:[
        [extra("station-1"),"A roof of ribs","A row of tree-like supports carries the long roof over the buses, with room for offices and a workshop beside them."],
        [extra("station-2"),"Learning from Valencia","We rebuilt one bay of Santiago Calatrava’s science museum to see how the tree, the base and the roof hold each other up."],
        [extra("station-3"),"Across the station","The roof arches from one side to the other and leaves the floor below open for buses."],
        [extra("station-4"),"Along the station","The bays repeat, and the roof steps up along the length of the building."]
      ]
    },
    {
      kind:"project", id:"voronoi-canopy", source:"Voronoi Canopy", name:"Voronoi Canopy",
      type:"Computational design", date:"Fall 2024", tags:["Projects","Computation"], cover:extra("canopy-1"), ratio:1.4,
      process:"With Razan and Navya · Fall 2024", link:"computation.html#voronoi-canopy", action:"Open the 3D model",
      images:[
        [extra("canopy-1"),"Under the canopy","The openings are Voronoi cells. The columns widen as they rise, until they meet the roof like the crowns of trees."],
        [extra("canopy-3"),"The model","Light passes through the Voronoi cells and catches their edges."],
        [extra("canopy-2"),"Finding the openings","A Voronoi diagram divides each column into cells. More points make the cells smaller and the mesh finer."],
        [extra("canopy-4"),"Putting it together","The Voronoi pattern and the overall form come together under a single curved roof."]
      ]
    },
    {name:"Catasta", type:"Single-room occupancy housing", date:"Spring 2024", tags:["Projects"], page:"catasta.html", cover:"assets/preview/catasta-kingston-1280.webp", ratio:0.95},
    {
      kind:"project", id:"spinal-house", source:"Spinal House", name:"Spinal House", type:"Guest house for the Farnsworth House", date:"Spring 2024",
      tags:["Projects"], cover:extra("spinal-house-1"), ratio:1.44, process:"Farnsworth House site, Illinois · Spring 2024",
      images:[
        [extra("spinal-house-1"),"Four guests, one spine","Four rooms branch from a shared core. Horizontal boards follow movement, and vertical boards mark the places to stay still and look out."],
        [extra("spinal-house-2"),"Four volumes","It began as one volume for each guest, joined by a spine where they gather."],
        [extra("spinal-house-3"),"Breaking with the hill","The spine bends to follow the slope and turns the rooms toward the Farnsworth House."],
        [extra("spinal-house-4"),"Section perspective","The stair climbs through the tall core."],
        [extra("spinal-house-5"),"Through the entry","The rooms push outward from the center of the house."],
        [extra("spinal-house-6"),"First floor","The plan fans open across the slope, between the trees."]
      ]
    },
    {
      type:"Hand drawing", date:"Spring 2024", tags:["Studies"],
      name:"A bell tower by hand", source:"Bell Tower", id:"bell-tower", ratio:1.08,
      process:"Beaux-Arts exercise in architectural history · Spring 2024",
      images:[
        [extra("bell-tower-1"),"One arch, many sizes","I repeated a pointed arch in the door, the window and the belfry, so the parts relate as the tower climbs."]
      ]
    },
    {
      kind:"project", id:"blueseum", source:"Blueseum", name:"Blueseum", type:"Blues museum", date:"Fall 2023",
      tags:["Projects"], cover:extra("blueseum-1"), ratio:1.5, focus:"45% 50%", process:"Chicago, IL · Fall 2023",
      images:[
        [extra("blueseum-1"),"Beside the train","How can a building have rhythm? Each fin reaches out a different distance, so the front opens and closes as you approach."],
        [extra("blueseum-2"),"The folded front","Fins, balconies and the roofline break the front into repeating beats above the tracks."],
        [extra("blueseum-3"),"Stacked programs","The café, record shop and exhibits share the lower floors. Recording studios sit above them."],
        [extra("blueseum-4"),"Section in the city","The museum steps up in front of its taller neighbors."],
        [extra("blueseum-5"),"From the side street","The fins stop short of the ground, so the inside shows from the street."]
      ]
    },
    {
      kind:"project", type:"Folded cardboard installation", date:"Fall 2023", tags:["Projects","Built work"],
      name:"Folding a threshold", cover:"pages/models/cardboard-confessional-front-detail-900.webp", source:"Cardboard Confessionals", id:"confessionals", ratio:1.14,
      process:"With Jack, Andrew, Lysander and Winni · Fall 2023",
      images:[
        [extra("confessionals-1"),"A sliver of light","We aligned the opening between two tapered walls with the long axis of the salon. A passerby comes into view for a moment."],
        [extra("confessionals-2"),"Crease and seam","Folding a flat sheet gave the wall depth. Each seam records the change in its direction."],
        [extra("confessionals-5"),"Holding the folds","The roof joints bring the two faceted surfaces together above the entrance."],
        [extra("confessionals-6"),"Looking through","The opening frames a narrow view down the room."]
      ]
    },
    {
      kind:"project", id:"tea-house", source:"Tea House", name:"Tea House", type:"Three dwellings on a canal", date:"Spring 2023",
      tags:["Projects"], cover:extra("tea-house-1"), ratio:2.42, process:"Landsford Canal, SC · Spring 2023",
      images:[
        [extra("tea-house-1"),"Three dwellings","One dwelling meets the water, one meets the old guard lock, and the tea house stands on higher ground with a stair to its upper level."],
        [extra("tea-house-2"),"At the threshold","Walls slide past each other and frame the way in."],
        [extra("tea-house-3"),"A framed view","A single opening lines up the rooms beyond it."],
        [extra("tea-house-4"),"Plans and sections","From left to right, the water dwelling, the guard lock dwelling and the tea house."]
      ]
    },
    {
      type:"Study of a house by Eileen Gray", date:"Spring 2023", tags:["Studies"],
      name:"Reading E-1027", source:"E-1027", id:"e-1027", ratio:1.29,
      process:"Diagrams of Eileen Gray’s house · Spring 2023",
      images:[
        [extra("e1027-1"),"Layers of the plan","Color separates the overlapping zones of the house. The darkest red marks its main space."],
        [extra("e1027-2"),"The full set","Nine diagrams look at balance, enclosure, geometry and the order of the rooms."]
      ]
    },
    {
      kind:"project", type:"Wire, light and shadow", date:"Fall 2022", tags:["Projects"],
      name:"Contour in wire", cover:"pages/models/handbox-frame-detail-900.webp", source:"Handbox", id:"handbox", ratio:1.36,
      process:"Wire, light and translucent panels · Fall 2022",
      images:[
        [extra("handbox-3"),"Drawing in space","I bent wire along the contours of my hand. Lifting the line off the paper gave it a second outline in shadow."],
        [extra("handbox-2"),"The first line","The drawing follows the ridges of the knuckles and the spaces between the fingers."],
        [extra("handbox-5"),"Testing the screen","I placed translucent panels between the light and the wire to control how much of the hand was visible."],
        [extra("handbox-7"),"The lit frame","Inside the frame, the outline shifts as the light moves behind the panels."]
      ]
    },
    {
      kind:"project", id:"occupying-ground", source:"Occupying Ground", name:"Occupying Ground", type:"First-year model", date:"Fall 2022",
      tags:["Projects"], cover:extra("occupying-ground-1"), ratio:1.3, process:"First-year studio · Fall 2022",
      images:[
        [extra("occupying-ground-1"),"From relief to room","My first studio model. Shallow layers of board grew into steps, walls and a roof with openings cut through it."],
        [extra("occupying-ground-2"),"Under the roof","A small figure gives the space its scale."],
        [extra("occupying-ground-3"),"Around the wall","Light falls along one wall and leaves the other side in shade."],
        [extra("occupying-ground-4"),"Looking across","The levels step down between the two covered spaces."]
      ]
    }
  ];
  // Add the remaining photographs and sheets of a project that has a book.
  for (const item of items) {
    const work=extraProjects.find(p=>p.id===item.id);
    if(!work)continue;
    item.link=bookLinkFor(work.id);
    item.action="Project Book";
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
  // Each card goes into the shortest column, so the page still reads newest to oldest.
  // The last few cards then try every column, to end the columns as level as they can.
  let arranging = 0;
  function arrange() {
    arranging = 0;
    const cards = [...archive.children].filter(card => !card.hidden);
    const next = Array(getComputedStyle(archive).gridTemplateColumns.split(" ").length).fill(1);
    const spans = cards.map(card => Math.ceil(card.offsetHeight / 4));
    const place = (card, i, c) => {
      card.style.gridArea = next[c] + " / " + (c + 1) + " / span " + spans[i] + " / span 1";
      next[c] += spans[i];
    };
    const tail = Math.max(next.length, cards.length - 5);
    cards.slice(0, tail).forEach((card, i) => place(card, i, next.indexOf(Math.min(...next))));
    let best = Infinity, ending = [];
    (function attempt(i, ends, chosen) {
      if (i >= cards.length) {
        const gap = Math.max(...ends) - Math.min(...ends);
        if (gap < best) { best = gap; ending = chosen; }
        return;
      }
      ends.forEach((_, c) => attempt(i + 1, ends.map((e, k) => k === c ? e + spans[i] : e), [...chosen, c]));
    })(tail, next, []);
    ending.forEach((c, j) => place(cards[tail + j], tail + j, c));
  }
  const later = () => { arranging ||= requestAnimationFrame(arrange); };
  const observer = new ResizeObserver(later);
  for (const item of items) {
    const card=document.createElement("article");
    card.className="specimen";
    const trigger=document.createElement(item.page?"a":"button");
    if(item.page)trigger.href=item.page;
    else{
      trigger.type="button";
      trigger.setAttribute("aria-haspopup","dialog");
    }
    trigger.innerHTML='<span class="specimen-art"><img alt=""></span><span class="specimen-name"></span><span class="specimen-medium"></span>';
    const picture=trigger.querySelector("img");
    picture.loading=archive.children.length<8 ? "eager" : "lazy";
    picture.decoding="async";
    picture.src=item.cover || item.images[item.coverIndex||0][0];
    picture.style.objectPosition=item.focus||"";
    picture.parentElement.style.aspectRatio=item.ratio;
    trigger.querySelector(".specimen-name").textContent=item.kind==="project"?item.source:item.name;
    trigger.querySelector(".specimen-medium").textContent=item.type+", "+item.date.replaceAll(" ","\u00a0");
    if (item.lab) trigger.dataset.velare="";
    else if (!item.page) trigger.onclick=()=>open(item);
    card.append(trigger);
    archive.append(card);
    observer.observe(card);
  }
  arrange();
  const filters=[...document.querySelectorAll(".switch button")];
  const kinds=["All","Projects","Studies","Built work","Computation"]; // The buttons may show another language.
  const select=document.createElement("select");
  select.className="study-filter";
  select.setAttribute("aria-label","Filter the archive");
  filters.forEach((b,i)=>select.add(new Option(b.textContent,String(i))));
  select.onchange=()=>filters[select.selectedIndex].click();
  filters[0].parentElement.after(select);
  filters.forEach((button,i)=>button.onclick=()=>{
    filters.forEach(b=>b.setAttribute("aria-pressed",String(button===b)));
    select.selectedIndex=i;
    items.forEach((item,n)=>archive.children[n].hidden=i!==0&&!item.tags.includes(kinds[i]));
    later();
  });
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
    requestAnimationFrame(()=>{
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
