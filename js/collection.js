import { $, el, tiltOnPointer } from "./utils.js";
import { createCard } from "./card.js";
import { OCC, FMT, FMTN, CAT } from "./data/catalog.js";
import { state } from "./state.js";
import { openModal } from "./modal.js";

const filters = { occ: "all", fmt: "all" };

function addChips(host, list, key, extraClass) {
  list.forEach(([value, label]) => {
    const chip = el("button", "chip " + extraClass, label);
    chip.type = "button";
    chip.setAttribute("aria-pressed", value === filters[key] ? "true" : "false");
    chip.addEventListener("click", () => {
      filters[key] = value;
      Array.from(host.children).forEach((c) => c.setAttribute("aria-pressed", c === chip ? "true" : "false"));
      renderGrid();
    });
    host.appendChild(chip);
  });
}

function renderGrid() {
  const grid = $("grid");
  grid.textContent = "";
  state.shown = CAT.filter((d) => (filters.occ === "all" || d.occ === filters.occ) && (filters.fmt === "all" || d.fmt === filters.fmt));

  state.shown.forEach((design, index) => {
    const item = el("button", "item");
    item.type = "button";
    item.style.setProperty("--k", index);
    item.setAttribute("aria-label", "View " + design.name);

    const tilt = el("div", "tl");
    const card = createCard(design);
    tilt.appendChild(card);
    item.appendChild(tilt);
    item.appendChild(el("div", "cap", "<b>" + design.name + "</b><span>" + FMTN[design.fmt] + "</span>"));
    item.appendChild(el("div", "cta", "View design →"));

    item.addEventListener("click", () => openModal(design, card));
    tiltOnPointer(item, tilt, card.firstChild);
    grid.appendChild(item);
  });

  $("count").textContent = state.shown.length
    ? "Showing " + state.shown.length + " sample design" + (state.shown.length > 1 ? "s" : "") + "."
    : "No samples here yet. Tell us what you imagine and we will design it.";
}

export function initCollection() {
  addChips($("fOcc"), OCC, "occ", "");
  addChips($("fFmt"), FMT, "fmt", "fm");
  renderGrid();
}
