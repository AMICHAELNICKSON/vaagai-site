import { $ } from "./utils.js";

// [Tamil, English] pairs shown in the scrolling strip.
const OCCASIONS = [
  ["திருமணம்", "Wedding"],
  ["நிச்சயதார்த்தம்", "Engagement"],
  ["வளைகாப்பு", "Valaikappu"],
  ["புதுமனை புகுவிழா", "Housewarming"],
  ["பிறந்தநாள்", "Birthday"],
];

export function renderMarquee() {
  let html = "";
  for (let round = 0; round < 2; round++) {
    OCCASIONS.forEach(([ta, en]) => { html += "<span>" + en + " <em>" + ta + "</em></span>"; });
  }
  // Doubled so the loop (translateX -50%) is seamless.
  $("track").innerHTML = html + html;
}
