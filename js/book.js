import { $ } from "./utils.js";
import { gopuram } from "./motifs.js";

/** Markup for the invitation "book": front cover, inside left page, inside right page. */
function bookHTML() {
  return (
    '<div class="cover">' +
      '<div class="face front"><div class="lt">' + gopuram() + '</div><div class="logo"></div><div class="stripe"></div></div>' +
      '<div class="face back"><div class="pg"><div class="pgc"><div class="t">உ</div>' + gopuram() +
        '<div class="tx">With the blessings of the Almighty,<br>we invite you to our wedding</div></div></div></div>' +
    "</div>" +
    '<div class="base"><div class="pg"><div class="pgc">' +
      '<div class="t">Wedding invitation</div>' +
      '<div class="nm">Karthik<small>weds</small>Meenakshi</div>' +
      '<div class="dt">14 February 2027</div>' +
      '<div class="tx">Sri Vinayagar Mandapam<br>அன்புடன் அழைக்கிறோம்</div>' +
    "</div></div></div>"
  );
}

/** Fill the hero book (#hbook) and the scroll-driven book (#ubook). */
export function renderBooks() {
  $("hbook").innerHTML = bookHTML();
  $("ubook").innerHTML = bookHTML();
}
