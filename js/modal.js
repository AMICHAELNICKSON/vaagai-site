import { $, reduceMotion, tiltOnPointer } from "./utils.js";
import { createCard } from "./card.js";
import { FMTN, CAT } from "./data/catalog.js";
import { state } from "./state.js";
import { burst } from "./effects.js";
import { selectDesign } from "./order.js";

let lastFocus = null;

function fill(design) {
  state.current = design;
  const holder = $("mbig");
  holder.textContent = "";
  const card = createCard(design);
  holder.appendChild(card);
  tiltOnPointer(holder, card, card.firstChild);
  $("mta").textContent = design.ta;
  $("mname").textContent = design.name;
  $("mdesc").textContent = design.desc + " Format: " + FMTN[design.fmt] + ".";
}

/** Open the quick view. `sourceEl` is the grid card it zooms out of. */
export function openModal(design, sourceEl) {
  const modal = $("modal");
  lastFocus = document.activeElement;
  fill(design);
  modal.classList.add("on");
  document.body.style.overflow = "hidden";

  if (!reduceMotion) {
    const card = $("mbig").firstChild;
    const to = card.getBoundingClientRect();
    if (sourceEl) {
      const from = sourceEl.getBoundingClientRect();
      card.animate(
        [
          { transform: "translate(" + (from.left - to.left) + "px," + (from.top - to.top) + "px) scale(" + from.width / to.width + ")", transformOrigin: "0 0" },
          { transform: "none", transformOrigin: "0 0" },
        ],
        { duration: 700, easing: "cubic-bezier(.2,.8,.2,1)" }
      );
    }
    modal.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    setTimeout(() => { const r = $("mbig").getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 46); }, 380);
  }
  $("mx").focus();
}

function closeModal() {
  $("modal").classList.remove("on");
  document.body.style.overflow = "";
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

function step(direction) {
  const list = state.shown.length ? state.shown : CAT;
  const next = list[(list.indexOf(state.current) + direction + list.length) % list.length];
  fill(next);
  $("mbig").firstChild.animate(
    [{ opacity: 0, transform: "translateX(" + direction * 40 + "px) rotate(" + direction * 3 + "deg)" }, { opacity: 1, transform: "none" }],
    { duration: 450, easing: "cubic-bezier(.2,.8,.2,1)" }
  );
}

export function initModal() {
  const modal = $("modal");
  $("mx").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  $("mnext").addEventListener("click", () => step(1));
  $("mord").addEventListener("click", () => {
    selectDesign(state.current.id);
    closeModal();
    $("order").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  });
  addEventListener("keydown", (e) => {
    if (!modal.classList.contains("on")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });
}
