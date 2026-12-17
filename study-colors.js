"use strict";
// Hues from the architectural drawings, lifted just enough to read on charcoal.
// Each plate, 3D study, variable, diagram and callout draws from this same pair.
const studyPalette={
  "sana-nova":      {accent:"#a6c881", light:"#d7e8b8"},
  "wave-station":   {accent:"#54b88e", light:"#abe1c0"},
  velare:           {accent:"#dc5379", light:"#f3a9b9"},
  "the-rise":       {accent:"#c8b48a", light:"#eee2c5"},
  paramorphic:      {accent:"#50c8df", light:"#a7ece9"},
  "designed-friction":{accent:"#b083ef", light:"#e2c8fc"}
};
function setStudyColor(node,project) {
  const {accent,light}=studyPalette[project.slug];
  node.style.setProperty("--accent",accent);
  node.style.setProperty("--gleam",light);
}
function paletteRGB(hex){
  return hex.slice(1).match(/../g).map(channel=>parseInt(channel,16));
}
