"use strict";
// These projects are indexed independently of the portfolio book and model gallery.
const computationReplacements={
  catasta:{slug:"the-rise",title:"The Rise",book:"extra-book.html?work=the-rise",link:"extra-work.html#the-rise",linkText:"Extra Work"},
  "water-cherry":{slug:"designed-friction",title:"Designed Friction",book:"studies.html#designed-friction",link:"studies.html",linkText:"Studies"}
};
const computationWorks=projects.map(p=>computationReplacements[p.slug]||p);
// The second line and starting parameter belong to the plate, not the project title.
const studyTitles={
  "sana-nova":["Filtering","daylight","29% open area"],
  "wave-station":["Weaving","the roof","32 × 8 grid"],
  "velare":["Parting","the veil","Attractor points"],
  "the-rise":["Tracing","a ridge","64 tubes"],
  paramorphic:["Curves in","tension","48% string density"],
  "designed-friction":["Framing","a view","One vanishing point"]
};
function roomView(room,subject,parts){
  return {room,subject,parts,kind:"rooms",front:[-22,21],view:[-34,24],controls:[["View across",-75,75,0,"%"],["Eye height",-60,60,0,"%"],["Room depth",45,175,100,"%"],["Lens",55,155,100,"%"]],
    phases:["Opening the room","Separating the planes","Bringing in color"]};
}
const frictionViews={
  lobby:roomView("lobby","Lobby · Sight",[
    ["Ceiling cut","An opening overhead gives a second glimpse of the space beyond the first frame."],
    ["Edge of view","The side returns narrow the field of view. Rotate the room to see where the openings stop lining up."],
    ["Sight","Look through the orange frames. Their edges meet at one eye position and slip apart as you move."],
    ["Threshold","The cut in the floor repeats the opening above it, bringing the line of sight down to the ground."]
  ]),
  classroom:roomView("classroom","Classroom · Procession",[
    ["Overhead plane","The edge of the ceiling steps aside as the route opens into the room."],
    ["Wall cuts","Gaps in the wall give a partial view of the space ahead."],
    ["Procession","Trace the four orange intervals toward the opening. Each change in width gives the walk a different rhythm."],
    ["Floor edge","The detached floor pieces carry the direction of the approach beyond the room."]
  ]),
  office:roomView("office","Office · Posture",[
    ["Upper edge","The stepped ceiling introduces the change in level that continues down the wall."],
    ["Wall offsets","The shifted returns frame a different part of the room from each height."],
    ["Posture","Three orange ledges meet the body at different heights. Which one invites a pause, a lean or a seat?"],
    ["Ground plane","The floor gives each ledge a common reference. Its fragments repeat the shifts in the wall."]
  ]),
  sightlines:{
    subject:"Body and sightlines",front:[-9,19],view:[31,25],crop:[.88,.055],kind:"room",
    controls:[["Position",0,100,22,"%"],["Eye level",95,185,157," cm"],["Direction",-38,38,0,"°"],["Field of view",15,95,67,"°"]],
    phases:["Gridding the room","Placing the body","Testing what comes into view"],
    parts:[
      ["Offset openings","An opening in one plane conceals part of the next. The room comes into view in stages."],
      ["Sightlines","Each ray stops at the first wall it meets. Shift your position to line up the openings."],
      ["Eye level","Lower the eye point. A ledge that sat below the view can now interrupt it."],
      ["Room grid","Each point along the route offers a different view. Where does the room invite a pause or a change of direction?"]
    ]
  }
};
const assemblies={
  "sana-nova":{
    subject:"Perforated screen",front:[44,19],view:[60,17],crop:[.88,.19],kind:"screen",
    controls:[["Open area",10,60,29,"%"],["Panel columns",6,18,11,""],["Sun angle",-56,56,0,"°"],["Altitude",8,70,30,"°"]],
    phases:["Façade study","Lifting the screen","Panel detail"],
    parts:[
      ["Perforation","At a given spacing, larger holes admit more light. Move the sun to trace its path through the panel."],
      ["Panel joints","The pattern stops short of each panel edge, leaving a solid margin at the joint."],
      ["Screen profile","The screen steps up with the two wings and opens at the greenhouse, where glass turns the corner."],
      ["Garden level","A glazed bridge joins the two wings above the garden. Slender columns keep the path below open."]
    ]
  },
  "wave-station":{
    subject:"Graph Mapper and diagrid",front:[-134,27],view:[-115,21],crop:[.9,-.22],kind:"station",
    controls:[["Graph height",0,140,100,"%"],["Crest position",12,88,50,"%"],["Rows",12,52,32,""],["Bays",4,16,8,""]],
    phases:["Station axon","Mapping the section heights","Weaving the diamond grid"],
    parts:[
      ["Graph Mapper","Read the curve from end to end. Each point sets the rise at a corresponding section of the hall."],
      ["Section curves","The width follows the edges of the station. The graph lifts the sections between those edges."],
      ["Diamond grid","Two sets of diagonals cross the same surface. Their intersections move with the roof profile."],
      ["Public crossing","The concourse bridges the tracks. Above it, the roof rolls down toward the leaning supports."]
    ]
  },
  velare:{
    subject:"Façade folds",front:[180,0],view:[146,19],tower:true,step:.78,
    parts:[
      ["Façade fins","The fins gather like a curtain, opening wider where the entrance meets the street."],
      ["Glazed enclosure","A second layer of glass keeps the lobby visible through the folds of the screen."],
      ["Floor plates","Recesses in the stacked slabs make room for balconies facing the theatre district."],
      ["Core and circulation","Stairs wind through the public floors beside a continuous core that rises through the tower."]
    ]
  },
  "the-rise":{
    subject:"Chimney Rock memorial",front:[-24,17],view:[-42,24],crop:[.85,0],kind:"ridge",
    controls:[["Tubes",20,100,64,""],["Spacing",-80,80,0,"%"],["Bend",-100,100,0,"°"],["Crest height",50,165,100,"%"]],
    phases:["Tracing the river edge","Dividing the curve","Bending the tubes"],
    parts:[
      ["Ridge line","A sequence of heights carries the mountain profile across the memorial."],
      ["Tube direction","At each point, the curve sets the direction of the bend. Reverse it to open the space around the seat."],
      ["Division points","Grasshopper divides a curve into points. Vary the spacing to gather tubes at the ends or near the center."],
      ["The Rise","Our team’s Hurricane Helene memorial was selected, built, delivered to Chimney Rock and displayed in the village."]
    ]
  },
  paramorphic:{
    subject:"Timber and tension",front:[-22,20],view:[6,25],crop:[.84,.18],kind:"timber",
    controls:[["String density",8,100,48,"%"],["Twist",-75,75,0,"°"],["Top width",55,145,100,"%"],["String sag",0,40,0,"%"]],
    phases:["Timber and string","Separating the frames","Tracing the connections"],
    parts:[
      ["Rotating members","Each timber turns a little farther than the last. Together they wrap the frame around the seat."],
      ["Tensioned string","Each strand joins two members. Turn the upper frame or let the strands sag to change the surface between them."],
      ["Seat and shade","The spacing opens above a place to sit. The same family of members rises to carry the shade."],
      ["Demonstration","A second frame turns toward the group, bringing the display and demonstration surface together."]
    ]
  },
  "designed-friction":frictionViews.lobby
};
for(const [slug,spec] of Object.entries(assemblies))spec.palette=studyPalette[slug];
for(const spec of Object.values(frictionViews))spec.palette=studyPalette["designed-friction"];
