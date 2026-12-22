import { $, reduceMotion, canHover } from "./utils.js";

const dpr = Math.min(window.devicePixelRatio || 1, 2);
const COLORS = ["#F4CF73", "#D9A441", "#D81B60", "#F2A900", "#FFF6D8", "#1E7B4A"];

/* ---------- Petal bursts and sparkle trail (full-page canvas #fx) ---------- */

const fx = $("fx");
const fc = fx.getContext("2d");
let bits = [];
let running = false;

function sizeFx() {
  fx.width = innerWidth * dpr;
  fx.height = innerHeight * dpr;
  fc.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawPetal(c, s) {
  c.beginPath();
  c.moveTo(0, -s);
  c.bezierCurveTo(s * 0.9, -s * 0.4, s * 0.7, s * 0.7, 0, s);
  c.bezierCurveTo(-s * 0.7, s * 0.7, -s * 0.9, -s * 0.4, 0, -s);
  c.fill();
}

function loop() {
  fc.clearRect(0, 0, innerWidth, innerHeight);
  bits = bits.filter((b) => b.life > 0);
  bits.forEach((b) => {
    b.vy += b.gravity; b.vx *= 0.985; b.x += b.vx; b.y += b.vy; b.rot += b.spin;
    b.life -= b.kind === "dot" ? 0.03 : 0.011;
    fc.save();
    fc.translate(b.x, b.y); fc.rotate(b.rot);
    fc.globalAlpha = Math.max(0, b.life); fc.fillStyle = b.color;
    if (b.kind === "dot") { fc.beginPath(); fc.arc(0, 0, b.size, 0, 6.283); fc.fill(); }
    else if (b.kind === "bit") fc.fillRect(-b.size / 2, -b.size / 4, b.size, b.size / 2);
    else drawPetal(fc, b.size);
    fc.restore();
  });
  if (bits.length) requestAnimationFrame(loop);
  else { running = false; fc.clearRect(0, 0, innerWidth, innerHeight); }
}

function wake() { if (!running) { running = true; requestAnimationFrame(loop); } }

/** Throw `count` petals and gold flecks outwards from a screen position. */
export function burst(x, y, count) {
  if (reduceMotion) return;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * 6.283, speed = 3 + Math.random() * 9;
    bits.push({
      x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 4,
      rot: Math.random() * 6, spin: (Math.random() - 0.5) * 0.3, size: 5 + Math.random() * 8,
      color: COLORS[(Math.random() * COLORS.length) | 0], life: 1, gravity: 0.28, kind: Math.random() < 0.3 ? "bit" : "petal",
    });
  }
  wake();
}

function sparkle(x, y) {
  bits.push({
    x, y, vx: (Math.random() - 0.5) * 1.2, vy: Math.random() * 1.2 + 0.3, rot: 0, spin: 0,
    size: 1.5 + Math.random() * 2.5, color: COLORS[(Math.random() * 3) | 0], life: 0.9, gravity: 0.02, kind: "dot",
  });
  wake();
}

export function initEffects() {
  sizeFx();
  addEventListener("resize", sizeFx);
  if (!reduceMotion && canHover) {
    let last = 0;
    addEventListener("pointermove", (e) => {
      const now = performance.now();
      if (now - last > 42) { last = now; sparkle(e.clientX, e.clientY); }
    });
  }
}

/* ---------- Gold dust floating in the hero (canvas #dust) ---------- */

export function initDust() {
  const hero = $("hero"), canvas = $("dust"), ctx = canvas.getContext("2d");
  let W = 0, H = 0, dust = [], active = true;
  const pointer = { x: -999, y: -999 };

  function size() {
    const r = hero.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.max(30, Math.min(90, Math.round(W / 14)));
    dust = [];
    for (let i = 0; i < n; i++) {
      dust.push({ x: Math.random() * W, y: Math.random() * H, s: 0.8 + Math.random() * 2.6, vy: 0.15 + Math.random() * 0.6,
        phase: Math.random() * 6.28, freq: 0.4 + Math.random(), alpha: 0.3 + Math.random() * 0.6 });
    }
  }

  function frame(t) {
    if (!active) return;
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    for (const p of dust) {
      p.y -= p.vy;
      p.x += Math.sin(t * 0.001 * p.freq + p.phase) * 0.45;
      const dx = p.x - pointer.x, dy = p.y - pointer.y, d2 = dx * dx + dy * dy;
      if (d2 < 12000) { const d = Math.sqrt(d2) || 1; p.x += (dx / d) * 2.4; p.y += (dy / d) * 1.4; }
      if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
      const flicker = 0.55 + 0.45 * Math.sin(t * 0.004 + p.phase);
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.s * 5);
      g.addColorStop(0, "rgba(244,207,115," + p.alpha * flicker + ")");
      g.addColorStop(1, "rgba(244,207,115,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.s * 5, 0, 6.283); ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
    requestAnimationFrame(frame);
  }

  size();
  if ("ResizeObserver" in window) new ResizeObserver(size).observe(hero); else addEventListener("resize", size);

  if (reduceMotion) { frame(0); active = false; return; }
  requestAnimationFrame(frame);
  // Pause the animation while the hero is off screen.
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      const visible = entries[0].isIntersecting;
      if (visible && !active) { active = true; requestAnimationFrame(frame); } else if (!visible) active = false;
    }).observe(hero);
  }
  hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; });
  hero.addEventListener("pointerleave", () => { pointer.x = pointer.y = -999; });
}
