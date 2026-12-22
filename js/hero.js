import { $, reduceMotion } from "./utils.js";
import { gopuram } from "./motifs.js";
import { burst } from "./effects.js";

export function initHero() {
  // Faint temple tower behind the headline.
  $("gopbg").innerHTML = gopuram()
    .replace("<svg ", '<svg style="display:block;width:100%;height:auto" ')
    .replace(/class="a"/g, 'fill="#F4CF73"')
    .replace(/class="c"/g, 'fill="#4B1A20"');

  // The invitation opens once the curtain has lifted. Click it to close or open again.
  const book = $("hbook");
  setTimeout(() => book.classList.add("open"), reduceMotion ? 0 : 3300);
  book.addEventListener("click", () => {
    book.classList.toggle("open");
    if (book.classList.contains("open")) {
      const r = book.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 30);
    }
  });

  // Tilt the book with the pointer.
  if (reduceMotion) return;
  const stage = $("stage1"), tilt = $("tilt1");
  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    tilt.style.setProperty("--ry", (((e.clientX - r.left) / r.width - 0.5) * 22).toFixed(1) + "deg");
    tilt.style.setProperty("--rx", ((0.5 - (e.clientY - r.top) / r.height) * 16).toFixed(1) + "deg");
  });
  stage.addEventListener("pointerleave", () => { tilt.style.setProperty("--ry", "0deg"); tilt.style.setProperty("--rx", "0deg"); });
}
