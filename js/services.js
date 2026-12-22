import { $, reduceMotion, canHover } from "./utils.js";
import { CONFIG, waUrl } from "./config.js";
import { SERVICES } from "./data/services.js";

const esc = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>';

function cardHTML(service, index) {
  return (
    '<article class="svc rv" data-service="' + esc(service.name) + '">' +
      '<div class="top"><svg class="ico" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + service.icon + "</svg>" +
      '<span class="no" aria-hidden="true">0' + (index + 1) + "</span></div>" +
      "<h3>" + esc(service.name) + "</h3>" +
      "<ul>" + service.items.map((item) => "<li>" + esc(item) + "</li>").join("") + "</ul>" +
      '<a class="more" data-svc href="#" target="_blank" rel="noopener">Ask about this ' + ARROW + "</a>" +
    "</article>"
  );
}

/** Build the service cards from data/services.js, link each to WhatsApp, and add the pointer glow. */
export function initServices() {
  $("svcGrid").innerHTML = SERVICES.map(cardHTML).join("");

  document.querySelectorAll(".svc").forEach((card) => {
    card.querySelector("[data-svc]").href = waUrl("Hi " + CONFIG.studioName + ", I would like to know about your " + card.dataset.service + " service.");

    if (reduceMotion || !canHover) return;
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 100).toFixed(0) + "%");
      card.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 100).toFixed(0) + "%");
    });
    card.addEventListener("pointerleave", () => { card.style.setProperty("--mx", "50%"); card.style.setProperty("--my", "0%"); });
  });
}
