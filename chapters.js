// Each sheet has a label for single-page reading and a caption for its spread.
// The folder names identify the web exports. Page IDs refer to the source PDFs.
function chapterSpread(folder, first, left, right, heading, note) {
  const info = label => typeof label === "string" ? {label} : label;
  return [printedPair(folder + "-85", first, [info(left), info(right)]), heading, note];
}

function modelPage(label) {
  return {label, view:"model", action:"Open the interactive 3D model",
    singleNote:"Tap the QR code to explore the project in 3D."};
}

function wood(n, label) {
  return {src:"pages/wood-85/" + n + ".webp", label, plate:true};
}

const chapters = {
  "sana-nova": [
    [printedPair("sana-85", 4, [
      {label:"Sana Nova"},
      {label:"The garden path"}
    ]), "A garden beneath the labs", "A public path winds through medicinal plants to the greenhouse."],
    [printedPair("sana-85", 6, [
      {label:"Site concept and plan"},
      {label:"City elevation and site axonometric"}
    ]), "Two edges of the site", "The bend in I-277 gave the two lab wings their shape and left room for a garden between them."],
    [printedPair("sana-85", 8, [
      {label:"Ground floor plan"},
      {label:"Second and third floor plans"}
    ]), "At garden level", "The public path meets the atrium stair beneath the research floors."],
    [printedPair("sana-85", 10, [
      {label:"Through the atrium"},
      {label:"A vertical garden"}
    ]), "Through the atrium", "The stair overlooks the terraced garden. Across the atrium, planting beds climb the greenhouse wall."],
    [printedPair("sana-85", 12, [
      {label:"End elevation and cross section"},
      {label:"Long elevation and longitudinal section"}
    ]), "Elevations and sections", "The sections show how the stair connects the lab wings across the sloping site."],
    [printedPair("sana-85", 14, [
      {label:"Structure above the garden"},
      {label:"Greenhouse wall detail"}
    ]), "Above the garden", "The frame lifts the labs over the garden path. At the greenhouse, clear glass replaces the perforated screen."],
    [printedPair("sana-85", 16, [
      {label:"Filtering daylight", view:"computation", action:"Open the interactive screen study",
       singleNote:"Tap the QR code to adjust the screen openings and the angle of the sun."},
      {label:"Sana Nova from above", view:"model", action:"Open the interactive 3D model",
       singleNote:"Tap the QR code to explore the building in 3D."}
    ]), "Filtering daylight", "Select a QR code to explore the perforated screen or open the building in 3D."]
  ],
  "wave-station": [
    chapterSpread("limen", 18, "Limen Station", "The station and the park",
      "A station and a park", "A walk between Third Ward and Uptown widens into a station hall."),
    chapterSpread("limen", 20, "From Third Ward to Uptown", "Arrival, pause, departure",
      "Arrival, pause, departure", "The roof dips between two crests where the walk crosses the tracks."),
    chapterSpread("limen", 22, "Six steps in the design", "The train hall from above",
      "Form and structure", "The hall spans the tracks and curves around the edge of the park."),
    chapterSpread("limen", 24, "Site plan", "Ticketing hall and dining level",
      "From the street to the platforms", "The station bridges the rail corridor. Ticketing and dining open onto the park."),
    chapterSpread("limen", 26, "The music steps", "Concourse and planted terrace",
      "The music steps", "A piano sits at the foot of the steps where the concourse opens toward the park."),
    chapterSpread("limen", 28, "Longitudinal section, left", "Longitudinal section, right",
      "Longitudinal section", "The section follows the changing height of the roof across the hall."),
    chapterSpread("limen", 30, "Front section, left", "Front section, right",
      "Front section", "The cut through the station places the platforms against the Charlotte skyline."),
    chapterSpread("limen", 32, "Structural bays", "Platform edge truss",
      "Structural bays and edge truss", "The roof grid follows the curved gallery. At the platform edge, a truss spans between the supports."),
    chapterSpread("limen", 34, "Arrival by rail", "The park walk",
      "Arrival by rail and the park walk", "The canopy reaches beyond the glass to shelter the walk along the park."),
    chapterSpread("limen", 36, modelPage("Weaving the roof"), "Limen Station from above",
      "Weaving the roof", "Two sets of diagonal members form a diamond lattice. Select the QR code to explore the station in 3D.")
  ],
  "velare": [
    chapterSpread("velare", 32, "Velare", "The entrance on North Tryon",
      "The curtain comes to the street", "White fins part around the lobby and balconies of the Carolina Theatre addition."),
    chapterSpread("velare", 34, "North Tryon and East Sixth", "From fabric to fins",
      "From fabric to fins", "The folds of a theatre curtain shape the openings toward North Tryon Street."),
    chapterSpread("velare", 36, "Curtain studies", "The corner from above",
      "Where the curtain opens", "The fins draw back from the street to frame the entrance."),
    chapterSpread("velare", 38, "Site plan", "Lobby and upper lobby plans",
      "From the corner to the lobby", "At Sixth and Tryon, the curved lobby wraps the edge of the historic auditorium."),
    chapterSpread("velare", 40, "Section axonometric", "Gallery and balcony plans",
      "Climbing beside the theatre", "The stair follows the open edge of the lobby. Above it, the balcony looks back into the gallery."),
    chapterSpread("velare", 42, "Longitudinal section", "Floor framing and fin attachment",
      "The tower in section", "The section locates the tower beside the auditorium. The details follow a floor beam out to the façade."),
    chapterSpread("velare", 44, "Inside the lobby", modelPage("Velare from above"),
      "Inside the lobby", "Glass tubes hang in folds above the entrance. Select the QR code to explore Velare in 3D.")
  ],
  "catasta": [
    chapterSpread("catasta", 56, "Catasta", "The courtyard in Wilmore",
      "Catasta in Wilmore", "The walk home passes a market, a courtyard and a series of planted galleries."),
    chapterSpread("catasta", 58, "Four lots on West Kingston", "Where the streets meet",
      "Where the streets meet", "West Kingston Avenue and South Tryon Street set the angle of the two wings."),
    chapterSpread("catasta", 60, "From the lots to the court", "Gallery and stair circulation",
      "Form and circulation", "Open stairs connect the staggered galleries across the courtyard."),
    chapterSpread("catasta", 62, "Café and studios", "A shared terrace",
      "Café, studios and terrace", "A café opens toward the court. The gym and food court share the terrace above."),
    chapterSpread("catasta", 64, "Third through fifth floors", "Sixth through eighth floors",
      "Residential floors", "The plans follow the rooms and galleries from the third floor to the roof garden."),
    chapterSpread("catasta", 66, "Above the market", "Across the courtyard",
      "Above the market", "The wings step back at different heights, leaving space to sit along the upper galleries."),
    chapterSpread("catasta", 68, "Looking up from the market", "Looking down from the landing",
      "Looking across the court", "The market and the upper landing offer two views of the same stair."),
    chapterSpread("catasta", 70, "Outside the front door", "Inside the unit",
      "Outside the front door", "The gallery leads to a single room where the bathroom divides the kitchen from the bed."),
    chapterSpread("catasta", 72, "A landing becomes a garden", modelPage("Catasta at dusk"),
      "A landing becomes a garden", "The pink rail follows the stair to a planted terrace. Select the QR code to explore Catasta in 3D.")
  ],
  "paramorphic": [
    chapterSpread("paramorphic", 74, "Paramorphic", "The chemistry exhibition",
      "Chemistry at full scale", "Timber frames and taut strings form a bench, a display and a canopy at the scale of a child."),
    chapterSpread("paramorphic", 76, "Testing at full scale", "Straight lines, curved surfaces",
      "Straight lines, curved surfaces", "Rotating a timber frame changes the angle of every string. Together the straight strands trace a curve."),
    chapterSpread("paramorphic", 78, "In the schoolyard", modelPage("Paramorphic from above"),
      "In the schoolyard", "Children can gather around a demonstration or watch from the edge. Select the QR code to explore the exhibit in 3D.")
  ],
  "water-cherry": [
    chapterSpread("water-cherry", 46, "Water Cherry House", "The garden elevation",
      "Reconstructing Water Cherry House", "The rhythm of timber bays helped me reconstruct Kengo Kuma’s house around a pond."),
    chapterSpread("water-cherry", 48, "Measuring the courtyard", "Lower and upper levels",
      "Measuring the courtyard", "I aligned photographs along the pond’s edges to estimate the depth of each terrace."),
    [[{src:"pages/water-cherry-85/50.webp", label:"Form studies"}, wood(2,"Exploded axonometric")],
      "Taking the house apart", "The roof, upper floor and timber frame lift away to reveal how the rooms fit together."],
    [[wood(1,"Site axonometric"), {src:"pages/water-cherry-85/51.webp", label:"Section through the courtyard"}],
      "Around the pond", "The roofline traces the edge of the courtyard. The cutaway follows the rooms along the water."],
    [[wood(4,"Room cutaway"), wood(5,"The reverse view")],
      "Inside a timber bay", "Two views of the same room show how the partitions frame a view of the garden."],
    chapterSpread("water-cherry", 52, "Covered crossings", "Looking through timber",
      "Looking through timber", "Timber slats cast strips of light across the floor beside the bath."),
    chapterSpread("water-cherry", 54, "Across the pond", modelPage("Water Cherry House from above"),
      "Across the pond", "A gap between the roofs frames the tree and its reflection. Select the QR code to explore the house in 3D.")
  ]
};

// Keep both sides of each printed spread together. Use the numbered
// sheets independently on small screens and in the full portfolio.
function printedPair(folder, first, details = []) {
  return [first, first + 1].map((n, i) => ({
    src: "pages/" + folder + "/" + n + ".webp", ...details[i]
  }));
}
