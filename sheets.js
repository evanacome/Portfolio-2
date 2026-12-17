// Named sheets are shared with the books. Existing model cutaways keep their
// numbered files so adding a plan here never changes a 3D level's drawing.
const drawings = {
  "velare": [
    {file: "velare-context", label: "Site analysis · North Tryon Street"},
    {file: "velare-concept", label: "Concept and parti · The curtain"},
    {file: "velare-folds", label: "Façade study · Folds and openings"},
    {file: "velare-site", label: "Site plan · Carolina Theatre"},
    {file: "velare-lobby", label: "01 · Lobby"},
    {file: "velare-mezzanine", label: "01M · Mezzanine"},
    {file: "velare-upper", label: "02 · Upper lobby"},
    {file: "velare-gallery", label: "03 · Gallery"},
    {file: "velare-balcony", label: "04 · Gallery balcony"},
    {file: "velare-lobby-section", label: "Section A · Lobby and stair"},
    {file: "velare-gallery-section", label: "Section B · Upper gallery"},
    {file: "velare-section", label: "Theatre and tower section"},
    {file: "velare-frame", label: "Steel floor framing"},
    {file: "velare-5", label: "Construction details"},
    {file: "velare-6", label: "Frame and curtain wall connections"},
    {file: "velare-9", label: "Structural axonometric and connections"}
  ],
  "wave-station": [
    {file: "limen-context", label: "Site analysis · Third Ward and Uptown"},
    {file: "limen-concept", label: "Concept and parti · Crossing the tracks"},
    {file: "limen-park", label: "P · Lower park walk"},
    {file: "limen-ticketing", label: "01 · Ticketing hall"},
    {file: "limen-dining", label: "02 · Dining level"},
    {file: "limen-concourse", label: "03 · Concourse"},
    {file: "limen-terrace", label: "04 · Planted terrace"},
    {file: "limen-roof", label: "R · Roof plan"},
    {file: "wave-station-1", label: "Site plan · Charlotte Gateway"},
    {file: "wave-station-2", label: "Longitudinal section"}
  ],
  "catasta": [
    "Floor plans",
    "Building section",
    "Interior sections and perspectives",
    "Circulation diagram",
    "Program axonometric",
    "Site axonometric",
    "Floor 1 plan",
    "Floor 2 plan",
    "Floor 3 plan",
    "Floor 4 plan",
    "Floor 5 plan",
    "Floor 6 plan",
    "Floor 7 plan",
    "Floor 8 plan"
  ],
  "paramorphic": [
    "Installation sequence and elevation",
    "Pavilion concept",
    "Form studies",
    "Fabrication studies"
  ],
  "water-cherry": [
    "House plans",
    "Building section",
    "Courtyard cutaway",
    "Exploded axonometric",
    "First floor plan",
    "Second floor plan",
    "Transverse section",
    "Site diagrams",
    "Building analysis",
    "Overall axonometric",
    "Wall assembly study 01",
    "Wall assembly study 02"
  ],
  "sana-nova": [
    "Site Plan",
    "Floor 1 Plan",
    "Floor 2 Plan",
    "Floor 3 Plan",
    "Longitudinal Building Section",
    "Building Section - Foundations",
    "Elevation 01 - Long Elevation",
    "Elevation 02 - End Elevation",
    "Overall Axonometric",
    "Building and Landscape Section Axonometric",
    "Greenhouse Section Axonometric",
    "Greenhouse Wall Section",
    "South Greenhouse Facade Detail",
    "Exploded Structural Axonometric",
    "Framing Systems Axonometric",
    "Program by Floor",
    "Summer Solstice Sun Study",
    "Charlotte City Elevation",
    "City-Scale Concept"
  ]
};

// The other projects still use the original numbered plates.
for (const [slug, sheets] of Object.entries(drawings)) {
  drawings[slug] = sheets.map((sheet, i) =>
    typeof sheet === "string" ? {file: slug + "-" + (i + 1), label: sheet} : sheet);
}
