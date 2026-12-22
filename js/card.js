import { el } from "./utils.js";
import { MOTIFS } from "./motifs.js";
import { TITLE } from "./data/catalog.js";

/** Build one sample invitation card from a catalog entry. */
export function createCard(design) {
  const d = design;
  const names = d.names.length > 1
    ? d.names[0] + "<small>" + (d.mid || "&") + "</small>" + d.names[1]
    : d.names[0] + (d.mid ? "<small>" + d.mid + "</small>" : "");

  const wrap = el("div", "invwrap");
  wrap.innerHTML =
    '<div class="inv" data-fr="' + (d.fr || "plain") + '" data-pat="' + d.pat + '" style="--bg:' + d.bg + ";--fg:" + d.fg + ";--ac:" + d.ac + '">' +
      '<div class="pat"></div>' +
      '<div class="mo">' + MOTIFS[d.motif]() + "</div>" +
      '<div class="ti">' + TITLE[d.occ] + "</div>" +
      '<div class="na">' + names + "</div>" +
      '<div class="de">' + d.date + "<span>" + d.venue + "</span></div>" +
      '<div class="gl"></div>' +
    "</div>";
  return wrap;
}
