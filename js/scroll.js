import { $, clamp01, reduceMotion, canHover } from "./utils.js";

/** Scroll progress thread, hero parallax, and the invitation that unfolds as you scroll. */
function initScrollEffects() {
  const bar = $("bar"), hero = $("hero"), stick = $("stick"), section = $("how"), book = $("ubook");
  const steps = document.querySelectorAll(".stp");
  let ticking = false;

  function update() {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? clamp01(scrollY / max) : 0) + ")";
    hero.style.setProperty("--sy", Math.min(scrollY, 1200));

    const r = section.getBoundingClientRect();
    const p = clamp01(-r.top / Math.max(1, r.height - innerHeight)); // 0 to 1 across the tall section
    stick.style.setProperty("--p", p.toFixed(4));
    book.style.setProperty("--p", clamp01((p - 0.06) / 0.4).toFixed(4)); // doors open during the first part
    book.style.setProperty("--q", clamp01((p - 0.62) / 0.22).toFixed(4)); // then the last page fades in
    const active = Math.min(3, Math.floor(p * 4));
    steps.forEach((s, i) => s.classList.toggle("on", i <= active));
    ticking = false;
  }

  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();
}

/** Browsers without CSS scroll-driven animation get a simple fade-in instead. */
function initRevealFallback() {
  const supported = window.CSS && CSS.supports && CSS.supports("animation-timeline: view()");
  if (supported || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("io");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".rv").forEach((n) => observer.observe(n));
}

/** Buttons with [data-magnet] lean slightly toward the pointer. */
function initMagnets() {
  if (reduceMotion || !canHover) return;
  document.querySelectorAll("[data-magnet]").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.2).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + "px)";
    });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });
}

export function initScroll() {
  initScrollEffects();
  initRevealFallback();
  initMagnets();
}
