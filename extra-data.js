"use strict";

// Entries follow the numbered files in assets/extra. The first view faces the project introduction.
const views = {
  mercato: [
    "Beneath the timber canopy at dusk",
    "The approach from across the street",
    "Via Giulia and its vanishing point",
    "Five studies for the branching columns",
    "A path between the market canopies",
    "Market plan at the level of Via Giulia",
    "Section from the market toward the Tiber",
    "Structural axonometric of the canopy",
    "Timber connections and steel plates",
    "The market terraces from above"
  ],
  "garden-walk": [
    "Proposed installation along the garden walk",
    "Rhino site model of Spirit Square",
    "A screen curves into a seat",
    "Grasshopper definition for the ribs",
    "Control curves for the canopy",
    "Canopy model with splayed ribs"
  ],
  "the-rise": [
    "Site rendering of the memorial proposal",
    "Concept collage of the ridge and shelter",
    "Site plan and section through the riverbank",
    "Model study of the curved enclosure",
    "Rendering at an alternate site",
    "Healing After Helene · Village presentation board"
  ],
  interstice: [
    "Corner view of the sheltered entrances",
    "Elevations and the glazed stair",
    "Ground and upper floor plans",
    "Cross section through the homes",
    "Longitudinal section"
  ],
  confessionals: [
    "Folded cardboard model at the entrance",
    "Detail of the faceted wall",
    "Approach to the opening in the salon",
    "Plans from above and below",
    "Joints and folds in the roof",
    "The narrow view through the enclosure"
  ],
  handbox: [
    "The illuminated box",
    "Contour drawing of my hand",
    "The drawing translated into wire",
    "Studies for the frame joints",
    "Testing translucent panels",
    "Wire and shadow through the side panels",
    "The lit frame seen from above"
  ]
};

// Numbered views remain available in the gallery. In the books, zero is a
// typeset title page and an array groups two views on the same page.
const extraProjects = [
  {
    id: "mercato", title: "Mercato Palinsesto", subtitle: "Market on Via Giulia",
    place: "Rome, Italy", term: "Spring 2026",
    credit: "With Calla Smith and Hilleary Wray",
    text: "From Via Giulia, the market steps down toward the Tiber. We borrowed the overlapping paths of Trajan’s Market and used the street’s vanishing point to set out a canopy of branching timber columns.",
    spreads: [
      [0, 1, "Market on Via Giulia", "The approach from Via Giulia gives way to a room beneath the canopy."],
      [3, 4, "Perspective and form", "The street’s vanishing point sets the angle of the first branches."],
      [6, 7, "Plan and section", "The plan follows the street. The section follows the ground down to the river."],
      [8, 9, "Timber connections", "Steel plates join individual timber members into a branching frame."],
      [[2, 5], 10, "The market terraces", "Between the canopies, a path opens onto the next terrace."]
    ]
  },
  {
    id: "garden-walk", title: "Spirit Square Garden Walk", subtitle: "Sculpture research",
    place: "Charlotte, NC", term: "Summer 2026",
    credit: "Sculpture research with Thomas Schmidt",
    text: "How many ways can one row of ribs shape a garden walk? I modeled Spirit Square in Rhino and varied the height and spacing of the ribs in Grasshopper. The screen folds into a bench and opens overhead into a canopy.",
    spreads: [
      [0, 1, "The garden walk", "The theater and the trees define a narrow strip for a public sculpture."],
      [[2, 3], 4, "From screen to seat", "A change in the profile of each rib makes room to sit."],
      [5, 6, "A canopy overhead", "Spreading the upper ends of the ribs creates shelter overhead."]
    ]
  },
  {
    id: "the-rise", title: "The Rise", subtitle: "Hurricane Helene memorial",
    place: "Chimney Rock, NC", term: "Summer 2026",
    credit: "Hurricane Helene memorial · UNC Charlotte",
    text: "We traced the mountain ridgeline in a series of vertical ribs. They curve around a place to sit together and look out toward the Broad River.",
    outcome: "Our team’s design was selected for construction. The memorial was built, delivered to Chimney Rock and displayed in the village.",
    spreads: [
      [0, 1, "A memorial by the river", "The memorial takes its profile from the ridge across the river."],
      [3, 4, "Site and enclosure", "The curve shelters the bench and keeps the view of the river open."],
      [[2, 5], 6, "The village presentation", "Our team’s design was selected, built, delivered to Chimney Rock and displayed there."]
    ]
  },
  {
    id: "interstice", title: "Interstice", subtitle: "Affordable housing",
    place: "Charlotte, NC", term: "Summer 2026",
    credit: "Low-income housing with Carly Ly-Hang",
    text: "A narrow band of glass brings daylight into the stair between homes. We recessed the ground-floor entrances beneath the upper story to give each household a sheltered place at the threshold.",
    spreads: [
      [0, 1, "Sheltered entrances", "The upper story projects over both entrances to form a shared shelter."],
      [2, 3, "Light at the stair", "The glazed opening on the elevation marks the stair in plan."],
      [4, 5, "Building sections", "Two sections follow the stair from the entries to the upper floor."]
    ]
  },
  {
    id: "confessionals", title: "Cardboard Confessionals", subtitle: "Folded cardboard installation",
    place: "UNC Charlotte", term: "Fall 2023",
    credit: "With Jack, Andrew, Lysander and Winni",
    text: "We folded sheets of cardboard into two tapered walls and aligned the opening between them with the long axis of the salon. From the entrance, someone passing on the far side appears for just a moment in a sliver of light.",
    spreads: [
      [0, 1, "The salon entrance", "Seen from the salon entrance, the folded walls frame a single figure."],
      [3, 2, "Approaching the opening", "From across the salon, the opening reads as a thin line. Up close, the folds reveal the depth of the walls."],
      [[4, 5], 6, "The view through", "The gap between the walls narrows the view to a line of light."]
    ]
  },
  {
    id: "handbox", title: "Handbox", subtitle: "A study of light and shadow",
    place: "First-year studio", term: "Fall 2022",
    credit: "Wire, light and translucent panels",
    text: "I bent wire along the contours of a drawing of my hand, then built a frame around it. Moving a light behind the panels let me choose which parts of the hand appeared in wire and which appeared in shadow.",
    spreads: [
      [0, 1, "The illuminated box", "A contour drawing becomes a small study of light and shadow."],
      [2, 3, "From drawing to wire", "Lifting the line off the paper gives the drawing depth."],
      [4, 5, "Frame and cladding", "The joints hold the frame together as translucent panels enclose the wire."],
      [6, 7, "Light and shadow", "Looking down into the box reveals the frame behind the shadows."]
    ]
  }
];


function bookLinkFor(id) {
  return "extra-book.html?work=" + encodeURIComponent(id);
}
