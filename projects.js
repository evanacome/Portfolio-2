// Gallery order, project links, and captions share this list.
// The first image of each project supplies its thumbnail and portrait crop.
const projects = [
  {
    slug: "sana-nova", title: "Sana Nova", type: "Health research center",
    context: "Charlotte, NC · Fall 2026", focus: "56%",
    credit: "ACE Studio · Evan Acome, Carly Ly-Hang and Alex Montgomery",
    text: "A garden path runs beneath the research floors at Sana Nova. Beside The Pearl, the building brings laboratories for medicinal plants together with a multistory greenhouse. The sloping ground remains open to the neighborhood.",
    views: [
      "Covered garden path beneath the research floors",
      "Street view of the screened labs above the garden",
      "Inside the multistory greenhouse",
      "Gathering steps along the atrium",
      "Axonometric view of the center and surrounding streets"
    ]
  },
  {
    slug: "wave-station", title: "Limen Station", type: "Charlotte Gateway Station proposal",
    galleryPlates: {4: "limen-roof"},
    context: "Charlotte, NC · 2024 to 2026", focus: "62%",
    text: "Limen Station connects Third Ward to Uptown across the rail lines at Charlotte Gateway. The hall widens over the tracks and curves around a public park where neighbors and passengers share a lawn, a stage and a place to eat.",
    views: [
      "Station entrance beneath the curved roof",
      "Aerial view of Limen Station and the public park",
      "Outdoor walkway overlooking the park",
      "A view through the columns toward Uptown Charlotte",
      "Roof plan above the platforms and park"
    ]
  },
  {
    slug: "velare", title: "Velare", type: "Carolina Theatre addition",
    context: "Charlotte, NC · Spring 2025", focus: "46%",
    credit: "Design award submission with Danielle Heckler",
    galleryPlates: {4: "velare-section"},
    text: "At the Carolina Theatre, the curtain moves to the street. White fins part around the glass lobby and restaurant balconies, framing the people inside for an audience on the sidewalk.",
    views: [
      "The addition beside the historic Carolina Theatre",
      "Street entrance framed by the twisting white façade",
      "Auditorium lobby and restaurant balcony",
      "Looking across the restaurant toward the façade",
      "Perspective section through the tower and Carolina Theatre"
    ]
  },
  {
    slug: "catasta", title: "Catasta", type: "Single-room occupancy housing",
    context: "Wilmore, Charlotte, NC · Spring 2024", focus: "52%",
    text: "Catasta pairs private rooms with shared spaces for counseling, job training and health care. Open balconies make the routes between floors visible across the courtyard. Shops and community spaces meet the street below.",
    views: [
      "Neighbors crossing the courtyard gallery behind a pink perforated screen",
      "The market and stairs seen from the lower gallery",
      "Looking down from the upper stair into the planted courtyard",
      "Diagram of public and residential circulation",
      "Section through the courtyard and housing"
    ]
  },
  {
    slug: "paramorphic", title: "Paramorphic", type: "Chemistry exhibition",
    context: "Design-build studio · Fall 2025", focus: "23%",
    credit: "Award team · Evan Acome, Kimberly Truong, Carly Ly-Hang and Ali Chaaraoui",
    text: "For a children’s chemistry exhibit, our team tested four things a structure needed to do. It had to offer a seat, a place to demonstrate, a display surface and shade. Physical prototypes led us from bending wood to forming curves with tensioned string.",
    views: [
      "Perspective of the outdoor chemistry exhibit",
      "The finished timber and string installation",
      "Physical prototypes for seating, demonstrations, display and shade",
      "Parametric studies of the exhibit structure",
      "Illustration of visitors using the exhibit"
    ]
  },
  {
    slug: "water-cherry", title: "Water Cherry House", type: "Case study · Kengo Kuma",
    context: "Japanese Spaces and Concepts · Fall 2025", focus: "59%",
    credit: "Original architecture by Kengo Kuma",
    text: "Working from photographs alone, I reconstructed the house in a digital model. Plans, sections and a 3D print helped me test the proportions. I made these renderings to study how light moves through the timber screens and across the pond.",
    views: [
      "The courtyard and pond between the timber volumes",
      "Bath house and living spaces seen from the garden",
      "Timber screens in the bath house",
      "A framed garden view from the bath",
      "Cutaway axonometric of the house and courtyard"
    ]
  }
];

// Projects with a scrolling page but no walkthrough. Mercato Trigario also has a book and a 3D model. Those with a "text" are on the Projects wheel.
const pageProjects = [
  {
    slug: "mercato-trigario", title: "Mercato Trigario", type: "Market hall and garden",
    context: "Rome, Italy · 2026", book: true, // Lists its project book on the wheel.
    model: "drawn-1", // Version of its 3D model, in mercato-trigario/.
    text: "Racehorses once trained by this stretch of the Tiber. Eight brick roofs now rise and fall over market stalls, with gardens between. One open road runs through them, from the bridge to Via Giulia."
  },
  {
    slug: "the-rise", title: "The Rise", type: "Hurricane Helene memorial",
    context: "Chimney Rock, NC · Summer 2026",
    text: "Vertical ribs trace the mountain ridgeline above Chimney Rock. They curve around a place to sit together and look out toward the Broad River. The design led to the memorial built for the village.",
    links: [["computation.html#the-rise", "Computation study"]]
  },
  {
    slug: "garden-veils", title: "Garden Veils", type: "Garden walk sculpture",
    context: "Spirit Square, Charlotte, NC · 2026",
    text: "Metal pipes lean and part like a veil along the garden walk at Spirit Square. Clusters stand apart, with room for people to pass between them.",
    // On the wheel it shares one entry, half and half, with a second research piece.
    wheel: {title: "Research Co-design", type: "Tiled wall and garden sculpture", context: "2026", row: "Garden Veils", more: ["Tiled wall", "archive.html#research-co-design", "In the Archive"],
      text: "Two research pieces, each grown from a script. Tiles curl away from a wall to show the color beneath them. Outside, metal pipes lean and part like a veil along a garden walk."}
  },
  {slug: "schwarz-diamond", title: "Schwarz Diamond", type: "Form finding and fabrication",
    links: [["#computation", "Interactive model"]]}
];

const hasModel = project => projects.includes(project) || !!project.model;

function asset(project, index = 0, variant = "") {
  const plate = project.galleryPlates?.[index];
  if (plate) return "drawings/" + plate + variant + ".webp";
  const version = project.slug === "catasta" && index < 3 ? "?v=74" : "";
  return "assets/" + project.slug + "-" + (index + 1) + variant + ".webp" + version;
}

// The order of the Projects wheel. The project pages follow it too.
const wheelOrder = ["sana-nova", "wave-station", "velare", "mercato-trigario", "catasta", "paramorphic", "the-rise", "garden-veils", "water-cherry"];

// Each project has its own page, so a shared link shows that project's picture.
// The pages are copies of project.html made by tools/project-pages.py.
function projectPage(slug) {
  return (slug === "wave-station" ? "limen-station" : slug) + ".html";
}
function projectLink(project, query = "") {
  return projectPage(project.slug) + (query && "?" + query);
}
// One entry per playable walk, named for the view in its eye-level preview.
const walkthroughs = {
  "sana-nova": "Reflecting pool",
  "wave-station": "Station hall",
  velare: "Theatre entrance",
  catasta: "Market court",
  paramorphic: "Timber and string",
  "water-cherry": "Pool and pavilions"
};
// Version the viewer entry point and its catalog image together.
const modelVersions = {
  "sana-nova": "daylight-52", "wave-station": "daylight-51", velare: "daylight-52",
  catasta: "daylight-52", paramorphic: "daylight-51", "water-cherry": "daylight-51"
};
function modelLink(project) {
  const version = modelVersions[project.slug] || project.model;
  return version ? project.slug + "/index.html?v=" + version :
    "model.html?work=" + encodeURIComponent(project.slug);
}
