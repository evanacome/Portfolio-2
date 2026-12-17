// A number keeps two consecutive printed pages. Explicit pairs mix original
// renders with the new plates, leaving the other books' page numbers intact.
const chapters = {
  "velare": [
    [4, "The curtain comes to the street", "The façade draws back to reveal the life of the Carolina Theatre."],
    [["velare-context", "velare-concept"], "The view from North Tryon", "Along North Tryon Street, the theatre curtain becomes a façade and the floors behind it become stages."],
    [["velare-folds", 9], "A change of roles", "The fins part around the restaurant. From the sidewalk, diners appear on stage. From a table, the street becomes the show."],
    [6, "Two scales of the façade", "From across the street, the individual fins read as one continuous fold."],
    [["velare-site", "velare-lobby"], "From the corner to the lobby", "At Sixth and Tryon, the curved lobby wraps the edge of the historic auditorium."],
    [[
      {label:"Mezzanine and upper lobby", plans:["velare-mezzanine","velare-upper"]},
      {label:"Gallery and balcony", plans:["velare-gallery","velare-balcony"]}
    ], "Climbing beside the theatre", "The stair follows the open edge of the mezzanine to the upper lobby. Above it, the balcony looks back into the gallery."],
    [["velare-lobby-section", "velare-gallery-section"], "Across the stair", "Two cuts through the stair show where the landings open onto the lobby and gallery."],
    [["velare-section", "velare-frame"], "The tower in section", "Above the theatre, repeating floor plates rest on steel beams and corrugated decking."],
    [16, "Holding the folds", "The façade meets the roof, the glazing and the structural frame."]
  ],
  "sana-nova": [
    [18, "A garden beneath the labs", "A public path leads from the sidewalk under the research floors."],
    [20, "A place in the city", "The street grid and the highway trace two different edges of the site."],
    [22, "Around the atrium", "The stairs bring visitors and researchers together at the center of the building."],
    [24, "Growing in section", "Stacked planting beds turn the south wall into a multistory garden."],
    [26, "Following the slope", "As the ground falls away, the underside of the building becomes a canopy."]
  ],
  "wave-station": [
    [["limen-intro", 29], "A station and a park", "For a passenger arriving in Charlotte, the park offers a first glimpse of Uptown. For a neighbor, it can be the destination."],
    [["limen-context", "limen-concept"], "From Third Ward to Uptown", "The hall widens across the tracks. Two crests in the roof trace the rhythm of arrival and departure."],
    [30, "Arrival by rail", "The roof dips above the tracks as trains enter the station."],
    [[32, "limen-roof"], "Under the canopy", "At the entrance, the columns lean into the curve of the roof. Seen from above, that curve makes room for the park."],
    [["limen-park", 33], "The park walk", "Paths pass the stage, food trucks and lawns before meeting the covered walk along the station."],
    [[
      {label:"Ticketing and dining", plans:["limen-ticketing","limen-dining"]},
      {label:"Concourse and terrace", plans:["limen-concourse","limen-terrace"]}
    ], "Four levels of the station", "From the ticketing hall, the route climbs past the dining level and crosses the tracks beneath a planted terrace."],
    [36, "Through the train hall", "A single section traces the roof from one side of the hall to the other."]
  ],
  "catasta": [
    [38, "A shared address", "Private rooms and neighborhood services meet around a courtyard in Wilmore."],
    [40, "Across the courtyard", "Balconies on successive floors keep neighbors in sight."],
    [42, "Who goes where", "The circulation diagram separates routes to the rooms, shops and shared spaces."],
    [44, "Life at street level", "The axonometric locates the smaller spaces shown in the interior views."],
    [46, "A stack of rooms", "The plans show how private rooms repeat around the open center."]
  ],
  "paramorphic": [
    [48, "Chemistry at full scale", "A temporary exhibit invites children to build and test connections."],
    [50, "Testing the form", "Full-scale mockups test where to sit, demonstrate, display and find shade."],
    [52, "From rule to structure", "A repeated unit becomes a frame of timber and tensioned string."],
    [54, "The exhibit in use", "The final views bring the four activities together outdoors."]
  ],
  "water-cherry": [
    [56, "Reconstructing Water Cherry House", "A study of Kengo Kuma’s house begins with photographs and a digital model."],
    [58, "Reading the site", "Plans and a section locate the rooms in relation to the water."],
    [60, "Across the pond", "The cutaway reveals how the courtyard frames the view between rooms."],
    [62, "Filtering light", "Timber screens change the light and the view from each bath."],
    [64, "Taking the house apart", "Separating the roof, walls and floors reveals the structure behind the garden façade."]
  ]
};

function spreadLeaves(work, pair) {
  const ids = Array.isArray(pair) ? pair : [pair, pair + 1];
  const find = id => drawings[work.slug].find(sheet => sheet.file === id);
  return ids.map((id, side) => {
    if (id.plans) {
      const plans = id.plans.map(file => {
        const {label} = find(file);
        return {src: "drawings/" + file + ".webp", label};
      });
      return {src: plans[0].src, label: id.label, plate: true, plans, side, planProject: work.slug, portraitRatio: .74};
    }
    const plate = find(id);
    if (plate) return {src: "drawings/" + id + ".webp", label: plate.label, plate: true};
    return {src: "pages/" + String(id).padStart(2, "0") + ".webp"};
  });
}
