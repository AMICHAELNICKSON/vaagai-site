import { $, reduceMotion } from "./utils.js";
import { gopuram } from "./motifs.js";
import { burst } from "./effects.js";

export function initHero() {
  // Faint temple tower behind the headline.
  $("gopbg").innerHTML = gopuram()
    .replace("<svg ", '<svg style="display:block;width:100%;height:auto" ')
    .replace(/class="a"/g, 'fill="#F4CF73"')
    .replace(/class="c"/g, 'fill="#4B1A20"');

  // The doors open once the curtain has lifted. Click, tap or press Enter to close or open again.
  const card = $("hbook");
  const hint = $("doorhint");
  const setOpen = (open) => {
    card.classList.toggle("open", open);
    card.setAttribute("aria-expanded", String(open));
    hint.textContent = "A Vaagai invitation · tap to " + (open ? "close" : "open");
  };
  setTimeout(() => setOpen(true), reduceMotion ? 0 : 3300);
  const toggle = () => {
    setOpen(!card.classList.contains("open"));
    if (card.classList.contains("open")) {
      const r = card.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 30);
    }
  };
  card.addEventListener("click", toggle);
  card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });

  // Tilt the invitation with the pointer.
  if (reduceMotion) return;
  const stage = $("stage1"), tilt = $("tilt1");
  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    tilt.style.setProperty("--ry", (((e.clientX - r.left) / r.width - 0.5) * 22).toFixed(1) + "deg");
    tilt.style.setProperty("--rx", ((0.5 - (e.clientY - r.top) / r.height) * 16).toFixed(1) + "deg");
  });
  stage.addEventListener("pointerleave", () => { tilt.style.setProperty("--ry", "0deg"); tilt.style.setProperty("--rx", "0deg"); });
}
