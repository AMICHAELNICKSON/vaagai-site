import { CONFIG, waUrl } from "./config.js";
import { canHover, reduceMotion } from "./utils.js";

/**
 * Services section. The cards themselves are plain HTML in index.html.
 * This module points each "Ask about this" link at WhatsApp with the service name
 * filled in, and makes the gold glow follow the pointer.
 */
export function initServices() {
  document.querySelectorAll(".svc").forEach((card) => {
    const link = card.querySelector("[data-svc]");
    if (link) link.href = waUrl("Hi " + CONFIG.studioName + ", I would like to know about your " + card.dataset.service + " service.");

    if (reduceMotion || !canHover) return;
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 100).toFixed(0) + "%");
      card.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 100).toFixed(0) + "%");
    });
    card.addEventListener("pointerleave", () => { card.style.setProperty("--mx", "50%"); card.style.setProperty("--my", "0%"); });
  });
}
