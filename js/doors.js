import { $ } from "./utils.js";
import { FEATURED } from "./data/featured.js";

/**
 * Markup for the double-door invitation: the inside pages sit at the back,
 * two doors (left and right halves of the cover) hinge on the outer edges.
 */
function doorsHTML(decorative) {
  const F = FEATURED;
  const img = (src, alt) => '<img src="' + src + '" alt="' + (decorative ? "" : alt) + '" draggable="false" decoding="async">';
  return (
    '<div class="inside">' + img(F.inside, "Invitation inside: event details") + '<span class="p3">' + img(F.blessing, "Invitation last page: we await your blessings and presence") + "</span></div>" +
    '<div class="door l"><div class="f">' + img(F.cover, F.alt) + '</div><div class="b"></div></div>' +
    '<div class="door r"><div class="f">' + img(F.cover, "") + '</div><div class="b"></div></div>'
  );
}

/** Fill the hero invitation (#hbook) and the scroll-driven one (#ubook). */
export function renderDoors() {
  document.querySelectorAll(".dd").forEach((dd) => {
    dd.style.setProperty("--split", FEATURED.split);
    dd.innerHTML = doorsHTML(dd.dataset.decorative === "true");
  });
}
