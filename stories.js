// One entry per project that opens as a scrolling page. A project without an entry opens its book.
// Pictures live in pages/scroll/<slug>/. Those wider than 1100 px have a "-1000" copy for phones.
// Rows: words (heading, text), one picture (src, w, h, wide, cap), a set of pictures,
// or a pair that runs edge to edge. "tags" are labels above a drawing, placed by percent.
const stories = {
  "velare": {
    facts: ["Charlotte, NC", "Spring 2025", "With Danielle Heckler", "Design Excellence Award"],
    rows: [
      {src: "curtain", w: 1238, h: 1285, wide: "s", alt: "Cutaway of Velare’s lower floors, with the fins parting around the balconies"},
      {lead: "We turned the theater curtain toward the street. White fins part at the lobby and balconies, putting the audience in view of passersby."},
      {src: "street", w: 1900, h: 1452, wide: "l", alt: "Velare’s entrance on North Tryon Street"},
      {heading: "From fabric to fins", text: "Two views meet at the Carolina Theatre, in to the stage and out to the street. The addition turns the curtain between them into a facade."},
      {set: 3, name: "steps", items: [
        {src: "step-1", w: 357, h: 648, cap: "The stage curtain hangs from a rail"},
        {src: "step-2", w: 357, h: 648, cap: "Points pull the cloth open"},
        {src: "step-3", w: 357, h: 648, cap: "The rail folds into a plan"},
        {src: "step-4", w: 357, h: 648, cap: "Each fold becomes the edge of a floor"},
        {src: "step-5", w: 357, h: 648, cap: "The cloth hangs around the floors"},
        {src: "step-6", w: 357, h: 648, cap: "The same points part the fins at the balconies"}]},
      {src: "site", w: 1938, h: 1361, wide: "l", cap: "North Tryon and East Sixth"},
      {heading: "The tower and the theatre", text: "The tower rises beside the historic auditorium. The lobby connects the two at street level."},
      {src: "section", w: 1833, h: 1462, wide: "l", cap: "Longitudinal section"},
      {heading: "Lobby to balcony", text: "A free plan of columns, benches and one round platform, open to the old auditorium. The black wall marks where the addition meets the theatre."},
      {src: "lobby", w: 2001, h: 1126, wide: "l", cap: "Lobby"},
      {set: 3, name: "plans", items: [
        {src: "plan-1", w: 660, h: 945, cap: "Upper lobby"},
        {src: "plan-2", w: 660, h: 945, cap: "Gallery"},
        {src: "plan-3", w: 660, h: 945, cap: "Gallery balcony"}]},
      {heading: "Under the stair", text: "One long textile hangs under the stair, above the round platform. On the gallery floors, small rooms for art sit along the solid wall and the middle stays open to the lobby."},
      {src: "section-lobby", w: 2055, h: 1061, wide: "l", cap: "Section through the lobby", tags: [[14.7, "Cafe"], [46.9, "Hanging textile"], [86.5, "Upper lobby"]]},
      {src: "section-gallery", w: 2055, h: 865, wide: "l", cap: "Section through the gallery", tags: [[10.2, "Overlook"], [27.5, "Textile and glass tubes"], [62, "Upper stair"], [78.2, "Gallery"]]},
      {src: "balcony", w: 2200, h: 1426, wide: "l", cap: "A balcony over North Tryon"},
      {heading: "Two faces", text: "Fins cross both street fronts and open at the lobby and the balconies."},
      {pair: [
        {src: "east-sixth", w: 2200, h: 1657, cap: "East Sixth Street"},
        {src: "north-tryon", w: 2200, h: 1657, cap: "North Tryon Street"}]},
      {heading: "Behind the curtain", text: "Fins clip to brackets at every floor, and the brackets bolt to the steel behind. Half the curtain is drawn aside to show the frame that carries it. Structure by Danielle Heckler. The steel layout and joints shown are proposed."},
      {src: "structure", w: 1600, h: 1700, wide: "m", cap: "The tower with half the curtain drawn aside"},
      {set: 3, name: "joints", items: [
        {src: "joint-1", w: 610, h: 550, cap: "Bracket. Bolts to the floor edge through a thermal pad"},
        {src: "joint-2", w: 610, h: 550, cap: "Fin splice. Fixed at one floor, free to slide at the next"},
        {src: "joint-3", w: 610, h: 550, cap: "Column. Girders bolt to plates welded to a round column"}]},
      {src: "above", w: 2200, h: 1579, wide: "l", cap: "From above North Tryon"}
    ]
  }
};
