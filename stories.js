// One entry per project that opens as a scrolling page. A project without an entry opens its book.
// Pictures live in pages/scroll/<slug>/. Those wider than 1100 px have a "-1000" copy for phones.
// Rows: words (heading, text), one picture (src, w, h, wide, cap), a set of pictures,
// or a pair that runs edge to edge. "tags" are labels above a drawing, placed by percent.
const stories = {
  "velare": {
    facts: ["Charlotte, NC", "Spring 2025", "With Danielle Heckler", "Design Excellence Award"],
    rows: [
      {src: "exploded", w: 2600, h: 3142, wide: "tall", alt: "Exploded axonometric of Velare: the floors, roof, fins, glass and red drapes drawn apart above rows of theater seats"},
      {lead: "We turned the theater curtain toward the street. White fins part at the lobby and balconies, putting the audience in view of passersby."},
      {src: "street", w: 1900, h: 1452, wide: "l", alt: "Velare’s entrance on North Tryon Street"},
      {src: "site", w: 1938, h: 1361, wide: "l", cap: "North Tryon and East Sixth"},
      {heading: "From fabric to fins", text: "Two views meet at the Carolina Theatre, in to the stage and out to the street. The addition turns the curtain between them into a facade."},
      {set: 3, name: "steps", items: [
        {src: "step-1", w: 357, h: 648, cap: "The stage curtain hangs from a rail"},
        {src: "step-2", w: 357, h: 648, cap: "Points pull the cloth open"},
        {src: "step-3", w: 357, h: 648, cap: "The rail folds into a plan"},
        {src: "step-4", w: 357, h: 648, cap: "Each fold becomes the edge of a floor"},
        {src: "step-5", w: 357, h: 648, cap: "The cloth hangs around the floors"},
        {src: "step-6", w: 357, h: 648, cap: "The same points part the fins at the balconies"}]},
      {set: 2, name: "models", items: [
        {src: "model-front", w: 1650, h: 2200, cap: "Model", alt: "Physical model of the tower, white fins crossing its curved floors"},
        {src: "model-middle", w: 1650, h: 2200, cap: "The fins open around the balconies", alt: "Close view of the model’s middle floors, with the fins pinching together and opening again"}]},
      {heading: "The tower and the theatre", text: "The tower rises beside the historic auditorium. The lobby connects the two at street level."},
      {src: "section-axon", w: 2070, h: 2200, wide: "l", cap: "Section axonometric", alt: "Velare cut open beside the Carolina Theatre, showing the lobby, stepped hall and upper floors next to the auditorium and stage"},
      {src: "section", w: 1833, h: 1462, wide: "l", cap: "Longitudinal section"},
      {heading: "Lobby to balcony", text: "A free plan of columns, benches and one round platform, open to the old auditorium. The black wall marks where the addition meets the theatre."},
      {src: "lobby-street", w: 3000, h: 1828, wide: "l", cap: "Lobby"},
      {set: 3, name: "plans", items: [
        {src: "floor-1", w: 1978, h: 2920, cap: "Upper lobby"},
        {src: "floor-2", w: 1978, h: 2920, cap: "Gallery"},
        {src: "floor-3", w: 1978, h: 2920, cap: "Gallery balcony"}]},
      {src: "route", w: 3000, h: 1822, wide: "full", phone: {src: "route-phone", w: 1100, h: 2275}, cap: "The public route, from the sidewalk to the hall", alt: "Velare’s public floors drawn apart and stepping up to the right, with one red line running from the sidewalk through the lobby, mezzanine, upper lobby, gallery, balcony and restaurant to the hall"},
      {src: "curtain", w: 2000, h: 2075, wide: "l", cap: "The lower floors, cut open", alt: "Cutaway of Velare’s lower floors: the lecture hall, bar and restrooms on the top level, stairs and balconies below, with the fins parting around them"},
      {heading: "Under the stair", text: "One long textile hangs under the stair, above the round platform. On the gallery floors, small rooms for art sit along the solid wall and the middle stays open to the lobby."},
      {src: "section-lobby", w: 2055, h: 1061, wide: "l", cap: "Section through the lobby", tags: [[14.7, "Cafe"], [46.9, "Hanging textile"], [86.5, "Upper lobby"]]},
      {src: "section-gallery", w: 2055, h: 865, wide: "l", cap: "Section through the gallery", tags: [[10.2, "Overlook"], [27.5, "Textile and glass tubes"], [62, "Upper stair"], [78.2, "Gallery"]]},
      {src: "balcony", w: 2200, h: 1426, wide: "l", cap: "A balcony over North Tryon"},
      {heading: "Two faces", text: "Fins cross both street fronts and open at the lobby and the balconies."},
      {pair: [
        {src: "east-sixth", w: 2200, h: 1657, cap: "East Sixth Street"},
        {src: "north-tryon", w: 2200, h: 1657, cap: "North Tryon Street"}]},
      {set: 2, name: "models", items: [
        {src: "model-corner", w: 1650, h: 2311, cap: "Model, the corner at street level", alt: "The model’s corner, with fins gathering into thin strands before they reach the ground"},
        {src: "model-base", w: 1650, h: 2200, cap: "Fins part at the ground", alt: "Close view of the model’s lowest floors, with the fins crossing in front of the entrance"}]},
      {heading: "Behind the curtain", text: "Fins clip to brackets at every floor, and the brackets bolt to the steel behind. Half the curtain is drawn aside to show the frame that carries it. Structure by Danielle Heckler. The steel layout and joints shown are proposed."},
      {src: "structure-white", w: 1600, h: 1677, wide: "m", cap: "The tower with half the curtain drawn aside"},
      {set: 3, name: "joints", items: [
        {src: "joint-white-1", w: 610, h: 550, cap: "Bracket. Bolts to the floor edge through a thermal pad"},
        {src: "joint-white-2", w: 610, h: 550, cap: "Fin splice. Fixed at one floor, free to slide at the next"},
        {src: "joint-white-3", w: 610, h: 550, cap: "Column. Girders bolt to plates welded to a round column"}]},
      {src: "above", w: 2200, h: 1579, wide: "l", cap: "From above North Tryon"},
      {set: 2, name: "models", items: [
        {src: "model-crown", w: 1650, h: 2200, cap: "Model, the top floors", alt: "Close view of the top of the model, with the fins rising past the roof edge"},
        {src: "model-up", w: 1650, h: 2200, cap: "Looking up", alt: "The model seen from below, narrowing toward the roof"}]}
    ]
  },
  "sana-nova": {
    facts: ["Charlotte, NC", "Fall 2026", "With Carly Ly-Hang and Alex Montgomery", "Master’s Studio Design Award"],
    even: true,
    rows: [
      {src: "opening", w: 2200, h: 1883, wide: "m", alt: "Sana Nova from above: the lab wings lifted off to show the public garden beneath, with people walking, picnicking and gardening"},
      {lead: "Sana Nova is a health research center rooted in the green prescription, the idea that nature is part of health, healing and everyday life. Research, growing and rehabilitation come together here, and the landscape takes an active part in the healing."},
      {src: "path-new", w: 1900, h: 1188, wide: "l", alt: "People walking the garden path beneath the lab wings"},
      {heading: "Giving the ground back", text: "This land was once part of Brooklyn, a historically Black neighborhood displaced by urban development and the construction of I-\u2060277. We cut the city along the highway’s bend, laid each side over half of the building, and lifted the wings to return the ground to public life."},
      {set: 3, name: "forms", items: [
        {src: "form-1", w: 1100, h: 767, cap: "I-277 divides the city, with the site in red", alt: "Aerial map of Charlotte cut in two along the bend of I-277, with the site marked beside it"},
        {src: "form-2", w: 1100, h: 767, cap: "Each side covers half of the site", alt: "Aerial photos of Brooklyn and Center City laid over two blocks, with I-277 between them and the coming cuts dashed"},
        {src: "form-3", w: 1100, h: 767, cap: "The bend cuts into both sides", alt: "Three curves carved out of the two blocks, with the removed corners dashed and arrows following each cut"},
        {src: "form-4", w: 1100, h: 767, cap: "The lab wings lift off the ground", alt: "Two white wings raised on columns above a green site"},
        {src: "form-5", w: 1100, h: 767, cap: "The highway’s gap becomes the atrium", alt: "A glass atrium between the two raised wings"},
        {src: "form-6", w: 1100, h: 767, cap: "The garden passes beneath", alt: "The finished form with the garden running below the wings"}]},
      {src: "model-plan", w: 2200, h: 1375, wide: "l", cap: "Model from above", alt: "Physical model from above, with the curved cuts in the wood roof and the garden inside the bend"},
      {src: "site", w: 2054, h: 799, wide: "l", cap: "Site plan"},
      {heading: "Two kinds of public space", text: "The carved curves shape two kinds of public space. One opens to the city and the landscape for casual gathering. The other is framed by the building, for pausing and meeting. The public path runs beneath the labs to the atrium stair."},
      {src: "ground", w: 2047, h: 915, wide: "l", cap: "Ground floor"},
      {set: 2, name: "two", items: [
        {src: "second", w: 1495, h: 708, cap: "Second floor"},
        {src: "third", w: 1489, h: 706, cap: "Third floor"}]},
      {src: "garden-core", w: 2200, h: 1134, wide: "l", cap: "Garden stair and elevators", alt: "People waiting at the elevators among the planting, with the garden stair rising behind them"},
      {heading: "What the floors hold", text: "Public rooms fill the lower floors. Research labs, clinical care and work space sit above them, with places to grow on several levels."},
      {set: 3, name: "forms", items: [
        {src: "floor-1", w: 1100, h: 767, alt: "Lowest floor, mostly public and community space"},
        {src: "floor-2", w: 1100, h: 767, alt: "Second diagram, with public space and work space in one wing and two separate cores"},
        {src: "floor-3", w: 1100, h: 767, alt: "Middle floor, with research labs, work space and the greenhouse"},
        {src: "floor-4", w: 1100, h: 767, alt: "Upper floor, mostly clinical care with work space and research labs"},
        {src: "floor-5", w: 1100, h: 767, alt: "Top floor, with public space beside a planted roof"},
        {src: "floor-key", w: 1100, h: 767, alt: "Color key: public and community, work and innovation, research labs, clinical care, growing and gardens, shared support"}]},
      {heading: "Through the atrium", text: "The gardens continue into the building and shape how people arrive, move and gather. Inside, the stair widens into seats, and planting beds step up the edge of the greenhouse."},
      {src: "atrium", w: 2200, h: 1375, wide: "l", cap: "Atrium from above", alt: "People meeting under the glass roof of the atrium"},
      {src: "garden-axon", w: 1916, h: 1769, wide: "m", cap: "Section axon from the pool side", alt: "The lab wings cut open above the garden, showing the atrium stair and the greenhouse"},
      {src: "stair", w: 2200, h: 1375, wide: "l", cap: "Atrium stair", alt: "Someone reading on the wide seats beside the atrium stair"},
      {set: 2, name: "two match", items: [
        {src: "greenhouse-new", w: 1400, h: 2130, cap: "Inside the greenhouse"},
        {src: "vertical-garden", w: 914, h: 924, cap: "A vertical garden"}]},
      {heading: "One ground", text: "The street climbs toward the highway, and the garden climbs with it. The landscape is planned to slow and filter rainwater on its way down, and to keep some for watering the plants."},
      {src: "elevation", w: 2200, h: 709, wide: "l", cap: "Long elevation"},
      {src: "section", w: 2200, h: 719, wide: "l", cap: "Longitudinal section"},
      {src: "corner", w: 2200, h: 1375, wide: "l", cap: "The street edge"},
      {heading: "Above the garden", text: "A concrete base carries the steel frame, and concrete cores anchor the wings above the landscape. At the greenhouse, clear glass replaces the perforated screen."},
      {src: "frame-pale", w: 2192, h: 1446, wide: "l", cap: "The frame over the garden"},
      {set: 2, name: "two match", items: [
        {src: "wall-pale", w: 2008, h: 1947, cap: "Greenhouse wall"},
        {src: "wall-section", w: 1243, h: 2597, cap: "Greenhouse section", alt: "Section through the greenhouse, with a tree rising through the floors and the garden below"}]},
      {src: "sun-pale", w: 2200, h: 1342, wide: "l", cap: "Summer solstice and equinox"},
      {heading: "The model", text: "The model shows how far the wings lift, and where the screen gives way to glass at the greenhouse."},
      {src: "model-front", w: 2200, h: 1128, wide: "l", cap: "Model from the street", alt: "Physical model seen from the street, with the wings on columns above the garden"},
      {set: 2, name: "two match", items: [
        {src: "model-greenhouse", w: 2200, h: 1467, cap: "Greenhouse roof", alt: "Close view of the glass greenhouse roof in the model"},
        {src: "model-dropoff", w: 2200, h: 1686, cap: "Drop-off", alt: "Close view of the curved glass wall over the drop-off in the model"}]}
    ]
  },
  "wave-station": {
    facts: ["Charlotte, NC", "2025 to 2026"],
    edges: true,
    rows: [
      {src: "above-wide", w: 2200, h: 1375, wide: "edge", alt: "Limen Station and the public lawn from above"},
      {lead: "A crossing between Third Ward and Uptown widens into a station hall. Beyond the tracks, the roof dips toward a stage and a public lawn."},
      {src: "station", w: 2600, h: 1394, wide: "edge", alt: "Limen Station beside the park"},
      {heading: "West Trade Street", text: "Buildings cover 21 percent of the sampled land in Third Ward and 63 percent in Uptown. At the railway between them, the crossing widens into a public hall."},
      {src: "map", w: 1736, h: 1289, wide: "l", cap: "Third Ward and Uptown"},
      {set: 3, name: "moves", items: [
        {src: "step-1", w: 957, h: 425, cap: "Two parts of Charlotte"},
        {src: "step-2", w: 956, h: 425, cap: "One line over the tracks"},
        {src: "step-3", w: 957, h: 434, cap: "The line widens into a hall"},
        {src: "step-4", w: 956, h: 434, cap: "The hall bends around a park"},
        {src: "step-5", w: 957, h: 435, cap: "The roof dips where they meet"},
        {src: "step-6", w: 956, h: 435, cap: "The threshold between them"}]},
      {heading: "A station and a public hall", text: "One entrance serves two kinds of visitor. Passengers climb past the dining gallery to a concourse above the trains. Anyone else can turn off at the foot of the stairs and stay for the piano."},
      {src: "routes", w: 1864, h: 1671, wide: "m", cap: "1 Entrance, 2 Music steps, 3 Dining gallery, 4 Concourse, 5 Platforms. The solid line leads to the trains, the dotted one to the piano.", alt: "Two routes through the hall", labels: [[99.5, 38.7, "Roof", 1], [99.5, 50.9, "Concourse", 1], [99.5, 67.3, "Dining gallery", 1], [99.5, 87.3, "Ticketing hall", 1]]},
      {heading: "Four levels", text: "Tickets, a café and the music steps sit level with the trains. The dining gallery looks down into the hall, the concourse crosses the tracks, and a garden grows on the roof of the offices."},
      {set: 4, name: "strip", items: [
        {src: "plan-1", w: 1188, h: 1492, cap: "Ticketing hall"},
        {src: "plan-2", w: 1188, h: 1492, cap: "Dining gallery"},
        {src: "plan-3", w: 1188, h: 1492, cap: "Concourse"},
        {src: "plan-4", w: 1188, h: 1492, cap: "Planted terrace"}]},
      {heading: "Cut and closed", text: "The same view twice, on one ground line. Cut open, the hall steps down from the street and the garden sits above the offices."},
      {src: "cut-level", w: 2053, h: 1052, wide: "edge", cap: "Cut open"},
      {src: "closed-level", w: 1889, h: 968, wide: "edge", cap: "Closed"},
      {heading: "Street to tracks", text: "One roof rises over the hall, dips at the offices and lifts again over the trains."},
      {src: "section-wide", w: 2982, h: 1067, wide: "edge", cap: "Longitudinal section"},
      {heading: "The shell arrives by train", text: "The columns and roof frame stand first. Shell strips come in by rail, bolt into one bay, then hang from the ring. The joints, strips and delivery by rail are proposed."},
      {src: "shell", w: 2200, h: 1700, wide: "l", cap: "One bay, cut on grid A"},
      {set: 4, name: "joints four", items: [
        {src: "joint-1", w: 561, h: 760, cap: "Foot. A casting welds to four tubes and bolts to the slab"},
        {src: "joint-2", w: 561, h: 760, cap: "Ring. One casting takes five tubes and pins to the shell"},
        {src: "joint-3", w: 561, h: 760, cap: "Concourse edge. The truss bolts up to anchors in the deck"},
        {src: "joint-4", w: 561, h: 760, cap: "Roof joint. Beams weld to stubs, the chord bolts in a sleeve"}]},
      {src: "park-walk", w: 2200, h: 1700, wide: "l", cap: "The park walk"}
    ]
  },
  "catasta": {
    facts: ["Wilmore, Charlotte, NC", "Spring 2024", "Team of four"],
    even: true,
    rows: [
      {src: "wilmore", w: 2600, h: 1394, wide: "l", alt: "Catasta’s courtyard in Wilmore"},
      {lead: "In Wilmore, the walk home passes a market, a courtyard and a series of planted galleries. Each landing gives neighbors a place to stop."},
      {heading: "Where two scales meet", text: "Kingston runs past porches and pitched roofs. Across South Tryon, a single building can fill most of a block. The site sits between them."},
      {src: "site", w: 2054, h: 1347, wide: "l", cap: "Wilmore and South End"},
      {heading: "Two street directions", text: "The wings take their directions from Kingston and South Tryon, and leave an opening for the market. Each pair of floors turns from the one below."},
      {set: 3, name: "moves", items: [
        {src: "step-1", w: 676, h: 473, cap: "Four lots on West Kingston Avenue"},
        {src: "step-2", w: 676, h: 473, cap: "Low wings frame a market and court"},
        {src: "step-3", w: 676, h: 473, cap: "Two floors of rooms cross the wings"},
        {src: "step-4", w: 676, h: 474, cap: "The next pair turns away from them"},
        {src: "step-5", w: 676, h: 474, cap: "The last pair turns back again"},
        {src: "step-6", w: 676, h: 474, cap: "Galleries join every landing"}]},
      {src: "courtyard", w: 2200, h: 1700, wide: "l", cap: "The galleries over the court"},
      {src: "landing", w: 2200, h: 1700, wide: "l", cap: "Looking down from the landing"},
      {heading: "The walk home", text: "Take away the rooms and the stairs, landings and open galleries still hold together. Every front door opens onto them."},
      {src: "galleries", w: 2046, h: 863, wide: "l", cap: "Stairs, landings and galleries", alt: "Catasta’s stairs, landings and galleries drawn without the rooms"},
      {heading: "Floors that turn", text: "The market opens to the court. Above it, the wings shift with each pair of floors."},
      {src: "market", w: 2200, h: 1593, wide: "l", cap: "Market and court"},
      {set: 2, name: "two", items: [
        {src: "plan-1", w: 821, h: 743, cap: "Second floor, shared rooms and terraces"},
        {src: "plan-2", w: 821, h: 743, cap: "Third and fourth floors"},
        {src: "plan-3", w: 821, h: 744, cap: "Fifth and sixth floors"},
        {src: "plan-4", w: 821, h: 744, cap: "Seventh and eighth floors"}]},
      {heading: "Four pairs of floors", text: "Lifted apart, each pair shows its own turn."},
      {src: "pairs", w: 1642, h: 1613, wide: "m", alt: "The four pairs of floors lifted apart", labels: [[99.4, 10.8, "Rooms and roof garden", 1], [99.4, 32.3, "Rooms and terraces", 1], [99.4, 53.9, "Rooms", 1], [99.4, 75.4, "Market, studios, gym", 1]]},
      {heading: "Above the market", text: "Each pair of floors turns, so its roof becomes the next terrace."},
      {src: "section-front", w: 2600, h: 1040, wide: "l", cap: "Front section", alt: "Front section through the rooms, galleries and stairs, with the studios at street level"},
      {src: "section-right", w: 2600, h: 1040, wide: "l", cap: "Right section", alt: "Right section, with the stair rising from the market court and the upper floors reaching over it"},
      {heading: "Private and shared", text: "The rooms begin on the third floor. The gym is on the second, and the business studios look toward the court at street level."},
      {src: "detail-room", w: 2200, h: 560, wide: "l", cap: "A room", alt: "Section through a room, with the kitchen, bath and bed in a line"},
      {src: "detail-gym", w: 2200, h: 524, wide: "l", cap: "The gym", alt: "Section through the gym and its lockers"},
      {src: "detail-studios", w: 2200, h: 590, wide: "l", cap: "The business studios", alt: "The business studios, with a shared counter and windows to the court"},
      {heading: "Two front doors", text: "The kitchen sits by the door, the bath in the middle and the bed at the window. Each window angles out from the wall to catch a longer view."},
      {src: "two-rooms", w: 1622, h: 1356, wide: "m", cap: "Two rooms"},
      {src: "front-door", w: 2200, h: 1700, wide: "l", cap: "Outside the front door"},
      {src: "bedroom", w: 2100, h: 1322, wide: "l", cap: "The bed at the window", alt: "Someone walking past the bed toward the door, with plants outside the window"},
      {heading: "The model", text: "In the model, the galleries wrap the turning floors and the stairs join them one landing at a time."},
      {src: "model-whole", w: 1800, h: 1235, wide: "l", alt: "Physical model of Catasta, white floors turning above a wood base"},
      {set: 2, name: "two match", items: [
        {src: "model-galleries", w: 1409, h: 1800, cap: "The galleries", alt: "Close view of the model’s galleries crossing between the wings"},
        {src: "model-stairs", w: 1642, h: 1800, cap: "The stairs", alt: "Close view of the model’s stairs and landings"}]},
      {src: "model-windows", w: 1800, h: 1207, wide: "l", cap: "The angled windows", alt: "Close view of the angled windows above a terrace in the model"}
    ]
  },
  "paramorphic": {
    facts: ["Design-build studio", "Fall 2025", "With Kimberly Truong, Carly Ly-Hang and Ali Chaaraoui", "Design Excellence Award for Aesthetic & Craft Merit"],
    rows: [
      {src: "elevation", w: 2039, h: 928, wide: "full", alt: "Elevation of the exhibit in the schoolyard, with children sitting, standing and playing around it"},
      {lead: "We built a chemistry exhibit at the scale of a child. Timber frames and taut strings form a bench, a display and a canopy."},
      {src: "exhibit", w: 2600, h: 1394, wide: "full", alt: "Children around the chemistry exhibit in a schoolyard"},
      {heading: "Starting from a molecule", text: "The exhibit teaches children about metal-organic frameworks, or MOFs. These crystals repeat one small unit of metal and organic links until it forms a network full of pores. The pores work like a sieve, letting some molecules through and holding others back."},
      {set: 4, name: "four", items: [
        {src: "mof-1", w: 900, h: 900, cap: "A framework, seen as a network"},
        {src: "mof-2", w: 900, h: 900, cap: "One unit"},
        {src: "mof-3", w: 900, h: 900, cap: "Rotated into a ring"},
        {src: "mof-4", w: 900, h: 900, cap: "Pores that sort molecules"}]},
      {src: "mof-to-form", w: 2600, h: 555, wide: "full", alt: "One unit of the framework unfolds and stretches into a joint of studs and string", labels: [[7.4, 108, "Network"], [25.4, 108, "Unit"], [42.6, 108, "Open"], [58.6, 108, "Unfold"], [70.6, 108, "Stretch"], [89.6, 108, "Joint"]]},
      {heading: "From a bend to a string", text: "Our first studies kerfed the wood, cutting slots so that it could bend. We then took the angle of that bend, 110 degrees, and set two straight studs to it. String laced between them draws the curve that the wood used to make."},
      {set: 2, name: "match", items: [
        {src: "kerf", w: 1100, h: 1527, cap: "Kerfed wood, bent", labels: [[47, 41, "110°"], [47, 67, "2 ft"], [4, 77, "1 ft"], [89, 77, "1 ft"]]},
        {src: "paracurva", w: 1100, h: 1074, cap: "Two studs and string", labels: [[43, 41, "110°"], [18, 71, "4 ft"], [76, 71, "4 ft"]]}]},
      {src: "joints", w: 2600, h: 617, wide: "full", phone: {src: "joints-phone", w: 1000, h: 1019}, cap: "Eight ways to join the studs, each beside the curve it makes. The dashed box marks the one we developed."},
      {heading: "Straight lines, curved surfaces", text: "We tested each action on its own before joining them. Rotating one frame changes the angle of every string, and the straight threads trace a curve."},
      {src: "actions", w: 2134, h: 1227, wide: "l", alt: "Studies for sitting, demonstrating, displaying and shading", labels: [[1.6, 55.5, "Sit"], [52.9, 55.5, "Demonstrate"], [1.6, 96.5, "Display"], [35.1, 96.5, "Shade"], [68.1, 96.5, "All together"]]},
      {set: 3, name: "moves", items: [
        {src: "step-1", w: 676, h: 657, cap: "One unit"},
        {src: "step-2", w: 676, h: 657, cap: "Copy and mirror"},
        {src: "step-3", w: 676, h: 657, cap: "Grow and expand"},
        {src: "step-4", w: 676, h: 647, cap: "Rotate"},
        {src: "step-5", w: 676, h: 647, cap: "Thread the strings"},
        {src: "step-6", w: 676, h: 647, cap: "Bench, display and canopy"}]},
      {heading: "Where the chemistry lives", text: "Each part of the frame holds one lesson. Signs clip onto the strings, beads show what a filter catches, and pieces on the posts turn like the units of a MOF."},
      {src: "chemistry", w: 2600, h: 1899, wide: "full", alt: "The exhibit on its base, with close-ups of the signs, the beads, the table and the turning pieces", labels: [[13.3, 6, "Build a MOF"], [76.5, 6, "Catch molecules"], [7.7, 94.8, "Demonstrate"], [73, 94.8, "Rotate the units"]]},
      {heading: "Testing at full scale", text: "We built each study around a person to test seat height, reach and clearance. The last one holds all four actions in a single frame."},
      {src: "full-scale", w: 2200, h: 1700, wide: "l", cap: "Full scale studies"},
      {src: "studies", w: 2134, h: 637, wide: "l", alt: "Four studies, each beside a person", labels: [[1.6, 93.2, "Sit"], [19.6, 93.2, "Demonstrate"], [38.5, 93.2, "Display"], [69.5, 93.2, "Shade"]]},
      {heading: "A set of studs", text: "The pieces are cut and notched ahead, then packed flat. On site, it sets up in about four hours."},
      {src: "studs", w: 1229, h: 868, wide: "m", cap: "Every stud in the frame"},
      {set: 2, name: "two", items: [
        {src: "build-1", w: 552, h: 341, cap: "Notch. Studs lock into each other"},
        {src: "build-2", w: 551, h: 341, cap: "Bolt. One hour"},
        {src: "build-3", w: 551, h: 341, cap: "Paint. Color marks where to sit and stand"},
        {src: "build-4", w: 551, h: 341, cap: "Thread. Over 500 pins, three hours"}]},
      {src: "finished", w: 2200, h: 1700, wide: "l", cap: "The finished exhibit"},
      {heading: "In the schoolyard", text: "Children can gather around a demonstration or watch from the low edge of the structure."},
      {src: "front", w: 2200, h: 1700, wide: "l", cap: "Built at full scale", alt: "The built exhibit from the front, with Evan sitting on the bench"}
    ]
  },
  "water-cherry": {
    facts: ["Original architecture by Kengo Kuma", "Fall 2025", "Japanese Spaces and Concepts"],
    rows: [
      {src: "site", w: 2043, h: 1133, wide: "l", alt: "Water Cherry House and its pond, drawn from above"},
      {lead: "How much of a house can a photograph reveal? I used the rhythm of timber bays to reconstruct Kengo Kuma’s house around a pond."},
      {src: "garden", w: 2200, h: 1700, wide: "l", cap: "Across the garden"},
      {heading: "A house around a pond", text: "The house is broken into small pavilions, and the water runs between them. Cherry trees stand along the edge of the garden."},
      {set: 3, name: "moves", items: [
        {src: "step-1", w: 676, h: 458, cap: "Separate pavilions"},
        {src: "step-2", w: 676, h: 458, cap: "A pond between them"},
        {src: "step-3", w: 676, h: 458, cap: "Covered crossings"},
        {src: "step-4", w: 676, h: 459, cap: "Low roofs and deep eaves"},
        {src: "step-5", w: 676, h: 459, cap: "Glass toward the garden"},
        {src: "step-6", w: 676, h: 459, cap: "A walk around the water"}]},
      {heading: "Measuring the courtyard", text: "I aligned photographs along the pond’s edges to estimate the depth of each terrace. The living room opens to a terrace over the lower roofs."},
      {src: "lower", w: 2031, h: 1236, wide: "l", cap: "Lower level"},
      {src: "upper", w: 1878, h: 1289, wide: "l", cap: "Upper level"},
      {heading: "Covered crossings", text: "Separate pavilions connect along the water’s edge. The main pavilion lifts the living room above the baths. Across the pond, the bedroom stays close to the water."},
      {src: "crossings", w: 2047, h: 1229, wide: "l", cap: "Along the pond"},
      {src: "elevations", w: 2052, h: 1275, wide: "l", cap: "Across the pond, and the main pavilion"},
      {src: "pond", w: 2200, h: 1700, wide: "l", cap: "Beside the pond"},
      {heading: "Layer by layer", text: "I took the main pavilion apart to see how the screens, frame and roof meet. The railings and roof fins are pulled out to the sides."},
      {src: "layers", w: 2200, h: 1480, wide: "l", alt: "The main pavilion taken apart, from steel roof to ground floor", labels: [[79.7, 9.1, "Steel roof"], [79.7, 19.2, "Roof fins"], [79.7, 28.9, "Eaves"], [79.7, 45.1, "Upper floor"], [79.7, 59.7, "Support beams"], [79.7, 70.1, "Lower walls"], [79.7, 84.4, "Ground floor"]]},
      {heading: "Inside a timber bay", text: "The room opens to the veranda through a line of posts and shoji. A wall of timber slats screens the bath from the garden, and storage sits between the two rooms."},
      {src: "bedroom", w: 1915, h: 1302, wide: "l", cap: "The bedroom"},
      {src: "bath-axon", w: 1914, h: 1399, wide: "l", cap: "The bath behind it"},
      {heading: "Looking through timber", text: "The bath frames a single view of the garden. Along the front, the spacing of the timber bays gave me the measure of the house."},
      {src: "timber", w: 2200, h: 1700, wide: "l", alt: "Looking through the timber screen"},
      {src: "bath", w: 2055, h: 900, wide: "l", cap: "The garden from the bath"},
      {src: "front", w: 2045, h: 363, wide: "full", cap: "Garden front"}
    ]
  },
  "mercato-trigario": {
    facts: ["Rome, Italy", "2026", "Redesign of a Spring 2026 studio project", "First scheme with Hilleary Wray and Calla Smith"],
    even: true,
    rows: [
      {src: "opening", w: 2200, h: 1238, wide: "l", cap: "From Ponte Mazzini. Renders finished with Higgsfield", alt: "Brick roofs edged in pale stone rising like waves between two older buildings, seen from the bridge over the Tiber"},
      {lead: "Racehorses once trained by this stretch of the Tiber. Eight brick roofs now rise and fall over market stalls, with gardens between."},
      {heading: "Rome’s racehorses", text: "Chariot horses trained on open ground by the Tiber, called the Trigarium. In 2009 archaeologists found one of the racing stables under this site. The market takes its name from the training ground and its rows from the stables."},
      {src: "map", w: 2400, h: 724, wide: "full", cap: "Ancient places in red, over today’s city", alt: "Map of central Rome along the Tiber, with the Trigarium, the site and the Circus Maximus in red"},
      {heading: "One lot, four times over", text: "Each time left something behind for the market. The plans of the stables and the lost houses are imagined, because no measured plan was available."},
      {set: 2, name: "two match", items: [
        {src: "time-1", w: 900, h: 514, cap: "Age of Augustus. Racing stables stand here", alt: "Drawing of the lot by the river with rows of stable piers and mosaic floors"},
        {src: "time-2", w: 900, h: 514, cap: "1508. Via Giulia is cut through, and houses fill the lot", alt: "Drawing of the lot filled with blocks of houses beside the straight line of Via Giulia"}]},
      {set: 2, name: "two match", items: [
        {src: "time-3", w: 900, h: 514, cap: "1938. Two blocks come down for an avenue that never comes", alt: "Drawing of the lot with the outlines of the lost houses and an arrow for the unbuilt avenue"},
        {src: "time-4", w: 900, h: 514, cap: "2009. A dig finds the stables, and they are covered again", alt: "Drawing of the empty lot with the stable remains uncovered"}]},
      {heading: "Lanes from river to street", text: "A road from the bridge splits the lot. The ground on both sides becomes long lanes that lift into roofs and come back down as gardens."},
      {set: 3, name: "forms", items: [
        {src: "step-1", w: 900, h: 719, cap: "An empty lot slopes from river to street"},
        {src: "step-2", w: 900, h: 719, cap: "One block follows the slope"},
        {src: "step-3", w: 900, h: 719, cap: "A road cuts through from the bridge"},
        {src: "step-4", w: 900, h: 719, cap: "The block becomes eight curving lanes"},
        {src: "step-5", w: 900, h: 719, cap: "The lanes lift into roofs"},
        {src: "step-6", w: 900, h: 719, cap: "Stalls and gardens fill the lanes"}]},
      {src: "axon-4", w: 2400, h: 2432, wide: "tall", cap: "The roofs lift off their stone columns", alt: "Exploded axonometric of the market, with eight curved brick roofs floating above the columns, stalls, gardens, river road and Tiber"},
      {heading: "One open road", text: "The road stays open to the sky, so you can see from the bridge through to Via Giulia. Lanes on both sides hold the stalls. Gardens and green steps fill the ground where the roofs come down."},
      {src: "floor", w: 2600, h: 1676, wide: "l", cap: "Market floor", alt: "Plan of the market floor, with stalls under the covered lanes, gardens between them and the road curving through"},
      {src: "roofs", w: 2600, h: 1676, wide: "l", cap: "Roofs and gardens", alt: "Roof plan with eight curving brick roofs, round skylights and planted steps"},
      {heading: "River to street, in one cut", text: "The ground falls about 12 feet from the river road to Via Giulia, and the market follows it down. This section runs along one lane, then steps into the road to pass through the glass floor. The stables below and their level are imagined, and the river bed, quay and wall sizes are by eye."},
      {src: "long-4", w: 3400, h: 1443, wide: "full", cap: "From the Tiber to Via Giulia, looking upstream toward St Peter’s", alt: "Long section from the quay on the Tiber, across the river road and under a curved brick roof to Via Giulia, with people in red at the stalls and St Peter’s dome in the distance"},
      {src: "above", w: 1800, h: 1800, wide: "l", cap: "From above the river road", alt: "The market seen from above between its neighbors, with the domes and rooftops of Rome behind"},
      {heading: "Under the roofs", text: "The roofs are brick, held up by travertine columns. Round skylights bring daylight down to the stalls, and gardens run alongside the lanes."},
      {set: 2, name: "two match", items: [
        {src: "roof", w: 1800, h: 2404, cap: "Along a market lane", alt: "Flower and book stalls beneath a brick roof with round skylights, with blurred figures walking between stone columns"},
        {src: "road", w: 1800, h: 2404, cap: "On the road, toward Via Giulia", alt: "The travertine road between a tall brick roof and planted steps, with an umbrella pine and a church front behind"}]},
      {src: "doors", w: 1800, h: 1348, wide: "l", cap: "Lockers for the stalls sit inside the green steps", alt: "A wooden stable door in a brick wall beneath the end of a roof, beside a flower stall and planted beds"},
      {src: "section-3", w: 3000, h: 1163, wide: "full", cap: "Looking back to the river, with Trastevere and the Gianicolo behind", alt: "Section perspective through eight lanes of different heights, with people at the stalls, the neighboring buildings on both sides and the rooftops across the river behind"},
      {heading: "Steel inside the stone", text: "The first model would not have stood. The brick is now thinner, and steel rods and cables run inside the stone and squeeze it together. Shallow ground beams keep the digging above the stables. This is a student check, and an engineer would set the final sizes."},
      {set: 2, name: "two match", items: [
        {src: "structure", w: 2000, h: 2443, cap: "Roofs, frame and ground beams", alt: "Exploded axonometric of the structure, with brick roofs above, red steel inside the frame and ground beams below"},
        {src: "joint", w: 1500, h: 2763, cap: "One joint, taken apart", alt: "A column, beam and brick roof pulled apart to show the steel rods running through the stone blocks"}]},
      {heading: "Between the bridge and Via Giulia", text: "The market sits between a former prison, the Carceri Nuove, and the Liceo Virgilio. Its roofs stay lower than both."},
      {src: "street", w: 2200, h: 1238, wide: "l", cap: "Along the river road", alt: "The brick roofs behind a garden wall on the river road, with cars passing in a blur"},
      {src: "giulia", w: 1800, h: 2404, wide: "l", cap: "From Via Giulia", alt: "A stone frame with bronze weights beside the road, with a brick roof on the right and the river beyond"}
    ]
  },
  "the-rise": {
    facts: ["Chimney Rock, NC", "Summer 2026", "UNC Charlotte", "Selected and built"],
    even: true,
    rows: [
      {src: "opening", w: 2120, h: 1061, wide: "l", alt: "A curved wall of rust-colored ribs rising beside a river, with people sitting and walking around it and mountains behind"},
      {lead: "After Hurricane Helene, we traced the ridgeline above Chimney Rock in a line of vertical ribs. They curve around a place to sit together and look out toward the Broad River."},
      {heading: "Mountain, river, trees", text: "The land around the village gives the wall its shape. The ridge sets the height of the ribs, the river sets the curve on the ground and the forest sets their rhythm."},
      {set: 3, name: "plans", items: [
        {src: "mountain", w: 1050, h: 323, cap: "The ridge becomes the top of the wall"},
        {src: "river", w: 1050, h: 323, cap: "The river becomes its path"},
        {src: "forest", w: 1050, h: 323, cap: "The trees become the ribs"}]},
      {heading: "One line, two sides", text: "The wall bends back on itself. The tall curve shelters the people inside, and the ribs step down beside a bench filled with stone."},
      {set: 2, name: "two", items: [
        {src: "model-1", w: 740, h: 600, cap: "Inside the curve", alt: "White model of the wall seen from the open side, with two people standing inside"},
        {src: "model-2", w: 740, h: 620, cap: "Around the outside", alt: "White model of the wall seen from above and outside"}]},
      {src: "site", w: 2120, h: 1193, wide: "l", cap: "Between the village and the river", alt: "Site plan above a section that runs from a storefront to the riverbank, with the memorial at the edge"},
      {heading: "A site that could change", text: "The village was still rebuilding, so the memorial had to work in more than one place. We tested it in different positions along the river."},
      {src: "inside", w: 2200, h: 1238, wide: "l", cap: "Open to the river", alt: "Rendering of people sitting and standing inside the curved wall beside the river"},
      {src: "outside", w: 2200, h: 1238, wide: "l", cap: "The tall curve", alt: "Rendering of the tallest ribs at the bend, with people behind them"},
      {src: "end", w: 2200, h: 1238, wide: "l", cap: "Bench and ribs together", alt: "Rendering from the bend, with the low ribs on one side and the stone bench on the other"},
      {heading: "What it led to", text: "The design was selected and carried on into a longer wall of metal tubing, 34 feet by 16. One bend faces the town and holds an exhibition. The other faces the mountains and holds a place to gather."},
      {src: "proposal", w: 2400, h: 1484, wide: "l", cap: "The July 2026 proposal to the village", alt: "Axonometric of a winding wall of thin metal tubes around two seating areas"},
      {src: "plan", w: 2400, h: 1295, wide: "l", cap: "From above", alt: "The winding wall seen from directly above, with benches on both sides"},
      {src: "perspective", w: 2400, h: 812, wide: "l", cap: "Along the exhibition side", alt: "Eye-level view of the tubes rising and falling around people on benches"},
      {src: "elevation", w: 2400, h: 590, wide: "l", cap: "The wall rises to 8.5 feet", alt: "Elevation of the wall with its heights marked: 8, 8.5, 7 and 8 feet"},
      {heading: "In the village", text: "The memorial stands by the Rocky Broad River in Chimney Rock Village. It was unveiled on September 27, 2026, two years after the storm."},
      {src: "built-1", w: 1639, h: 922, wide: "l", cap: "On the Riverwalk. Photos: Lake Lure and the Blue Ridge Foothills", alt: "Two people sitting on a metal bench inside the built memorial, a curved wall of thin metal tubes with wooded mountains behind"},
      {set: 2, name: "two match", items: [
        {src: "built-2", w: 1638, h: 2048, cap: "The wall rises and falls like the ridge behind it", alt: "Two people standing in front of the built wall, whose top follows the line of the mountain behind"},
        {src: "built-3", w: 1638, h: 2048, cap: "The panel names the team", alt: "Close view of the information panel on a stand of metal tubes, with the wall behind it"}]}
    ]
  },
  "garden-veils": {
    facts: ["Spirit Square, Charlotte, NC", "Summer and fall 2026", "With Professor Thomas Schmidt and Ali Chaaraoui", "Installation planned for 2027"],
    even: true,
    rows: [
      {src: "four-1", w: 2200, h: 1237, wide: "l", alt: "Tall clusters of curving steel pipes with colored panels in front of the brick theater at Spirit Square, with two people nearby, one with a bicycle"},
      {lead: "Metal pipes lean and part like a veil. One script sets how high each pipe rises, how far it leans and how it bends."},
      {src: "axon", w: 2367, h: 1834, wide: "l", cap: "Along the garden walk", alt: "Axonometric drawing of the pipe clusters, with people walking between them"},
      {heading: "One script, every cluster", text: "A cluster starts as points on a curve. The script grows a pipe from each point, then shifts the tops and bends the middle."},
      {set: 5, name: "five", items: [
        {src: "step-1", w: 400, h: 740, cap: "Points along a curve"},
        {src: "step-2", w: 400, h: 740, cap: "Each rises to its own height"},
        {src: "step-3", w: 400, h: 740, cap: "The tops shift, so the pipes lean"},
        {src: "step-4", w: 400, h: 740, cap: "The pipes bend as they rise"},
        {src: "step-5", w: 400, h: 740, cap: "Colored panels fit between them"}]},
      {heading: "Room to pass between", text: "The walk runs between the McGlohon Theater and the plain side wall of Duckworth’s. Clusters stand apart along it, so people can walk among the pipes."},
      {src: "opening", w: 2200, h: 1237, wide: "l", cap: "In front of the theater", alt: "The clusters in a row in front of the brick theater, with people walking past"},
      {src: "above", w: 2200, h: 1237, wide: "l", cap: "From above", alt: "The clusters seen from above, casting striped shadows across the brick paving"},
      {src: "side", w: 2200, h: 1237, wide: "l", cap: "Against the plain wall", alt: "Four groups of curving pipes with colored panels in front of a pale wall"},
      {src: "front", w: 2200, h: 1237, wide: "l", cap: "From the street", alt: "The clusters at the center of the walk, framed by two street trees"},
      {heading: "How it changed", text: "The pipes began as two long screens. They drew together into a tall pair, then opened into clusters. The latest version has four."},
      {set: 2, name: "two match", items: [
        {src: "walls", w: 2200, h: 1464, cap: "Two screens", alt: "Two long curved screens of pipes on either side of the walk"},
        {src: "duo", w: 2200, h: 1237, cap: "A tall pair", alt: "Two tall rounded shapes made of pipes, with people around them"}]},
      {src: "four-2", w: 2200, h: 1237, wide: "l", cap: "Four clusters, October 2026", alt: "Four slender clusters of pipes spaced along the pale wall"}
    ]
  },
  "schwarz-diamond": {
    facts: ["Computational Practice", "Spring 2025", "With Kim Truong, Ali Chaaraoui and Danielle Heckler"],
    even: true,
    rows: [
      {src: "opening", w: 2200, h: 1375, wide: "l", alt: "A lavender wall of repeated curved cells rising to a point in a brick piazza at dusk, lit along its base"},
      {lead: "The Schwarz diamond is a curved surface that repeats without end. We scripted one piece of it, multiplied it into walls, then worked out how to build it from flat strips."},
      {src: "cell", w: 1920, h: 1080, wide: "l", cap: "Openings in every cell", alt: "Close view along a pink wall, with the sky showing through a round opening"},
      {heading: "From surface to strips", text: "Two cells make the piece we set out to build. A mesh divides the surface, and neighboring faces join into strips that can lie flat."},
      {set: 3, name: "moves", items: [
        {src: "star-1", w: 1056, h: 996, cap: "Two cells, one surface"},
        {src: "star-2", w: 1056, h: 996, cap: "Divided into a mesh"},
        {src: "star-3", w: 1056, h: 996, cap: "Joined into strips"}]},
      {src: "apart", w: 2544, h: 1590, wide: "l", cap: "The strips pulled apart. Diagrams by Ali Chaaraoui", alt: "Four groups of colored strips pulled away from a line drawing of the two cells"},
      {heading: "One strip at a time", text: "Every strip has a number that gives its place in the surface. Round tabs along the edges carry the holes that fasten it to its neighbors."},
      {set: 2, name: "two match", items: [
        {src: "place", w: 1824, h: 1500, cap: "Finding strip 17", alt: "Line drawing of the two cells with strips 17, 19 and 20 colored blue"},
        {src: "strip", w: 2154, h: 1650, cap: "Strip 17, flat and with its tabs", alt: "Strip 17 as a flat blue shape, and below it the outline with round tabs and holes"}]},
      {heading: "The script", text: "Kim Truong and I wrote the scripts. This one unrolls the strips, numbers them, adds the tabs and holes, and fits everything onto sheets for cutting."},
      {src: "script", w: 2800, h: 853, wide: "l", cap: "Grasshopper script", alt: "Grasshopper script, with the steps for tabs, holes and sheets grouped in lilac"},
      {src: "sheets", w: 2600, h: 989, wide: "l", cap: "40 strips on 17 sheets, each 24 by 18 inches", alt: "Seventeen cut sheets with numbered strips laid out on them"},
      {heading: "From a cell to a wall", text: "Repeated, the cells stack into walls that bend, step down and open into a gate. I rendered them in a piazza at dusk, with light along the base."},
      {src: "gate", w: 2200, h: 1375, wide: "l", cap: "The gate", alt: "Two walls of cells meeting at an opening, pink on one side and violet on the other"},
      {src: "inside", w: 1440, h: 900, wide: "l", cap: "Inside the walls", alt: "A pink wall stepping down behind black counters, with the gate at the right"},
      {src: "between", w: 1920, h: 1080, wide: "l", cap: "Between two walls", alt: "A passage between two tall lavender walls"},
      {src: "night", w: 2200, h: 1375, wide: "l", cap: "From above, after dark", alt: "Two enclosures glowing at the base in the dark piazza"},
      {src: "wall", w: 2200, h: 1375, wide: "l", cap: "Along the wall", alt: "Close view along the lavender wall toward a brick tower"}
      // The photos of the built model go here, last on the page.
    ]
  }
};
