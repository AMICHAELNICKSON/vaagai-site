/** Small helpers shared by every module. */

export const reduceMotion = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
export const canHover = !!(window.matchMedia && matchMedia("(hover: hover)").matches);

/** Shortcut for document.getElementById. */
export const $ = (id) => document.getElementById(id);

/** Create an element with a class name and optional inner HTML. */
export function el(tag, className, html) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html != null) node.innerHTML = html;
  return node;
}

/** Keep a number between 0 and 1. */
export const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Tilt an element in 3D while the pointer moves over `host`.
 * `target` gets the rotation, `glareHost` gets --gx / --gy for the shine.
 */
export function tiltOnPointer(host, target, glareHost) {
  if (reduceMotion) return;
  host.addEventListener("pointermove", (e) => {
    const r = host.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    target.style.transform =
      "perspective(900px) rotateY(" + ((px - 0.5) * 18).toFixed(1) + "deg) rotateX(" + ((0.5 - py) * 14).toFixed(1) + "deg) translateZ(0)";
    glareHost.style.setProperty("--gx", (px * 100).toFixed(0) + "%");
    glareHost.style.setProperty("--gy", (py * 100).toFixed(0) + "%");
  });
  host.addEventListener("pointerleave", () => { target.style.transform = ""; });
}
