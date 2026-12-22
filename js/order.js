import { $, el, reduceMotion } from "./utils.js";
import { CONFIG, waUrl, igUrl } from "./config.js";
import { OCC, FMT, FMTN, CAT } from "./data/catalog.js";
import { burst } from "./effects.js";

const order = { occ: "wedding", fmt: "print", design: "gopura" };
let typingTimer = 0;
let currentMessage = "";

const value = (id) => $(id).value.trim();
const occLabel = (key) => OCC.find((o) => o[0] === key)[1];

function addChips(host, list, key, extraClass, onPick) {
  list.forEach(([val, label]) => {
    const chip = el("button", "chip " + extraClass, label);
    chip.type = "button";
    chip.setAttribute("data-v", val);
    chip.setAttribute("aria-pressed", order[key] === val ? "true" : "false");
    chip.addEventListener("click", () => { order[key] = val; onPick(); });
    host.appendChild(chip);
  });
}

function syncChips() {
  [["oOcc", "occ"], ["oFmt", "fmt"]].forEach(([id, key]) => {
    Array.from($(id).children).forEach((c) => c.setAttribute("aria-pressed", c.getAttribute("data-v") === order[key] ? "true" : "false"));
  });
}

/** The text that gets sent to WhatsApp or copied for Instagram. */
function buildMessage() {
  const design = CAT.find((d) => d.id === order.design);
  const lines = ["Hi " + CONFIG.studioName + ",", "", "I would like to order an invitation.", ""];
  lines.push("Occasion: " + occLabel(order.occ), "Format: " + FMTN[order.fmt], "Design: " + (design ? design.name : "Custom, I will explain my idea"));
  if (value("o-names")) lines.push("Names: " + value("o-names"));
  if (value("o-date")) {
    const [y, m, d] = value("o-date").split("-").map(Number);
    const date = new Date(y, m - 1, d);
    if (!isNaN(date)) lines.push("Date: " + date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
  }
  if (value("o-venue")) lines.push("Venue: " + value("o-venue"));
  lines.push("Language: " + $("o-lang").value);
  if (value("o-note")) lines.push("Note: " + value("o-note"));
  lines.push("", "Please share the price and the next steps.");
  if (value("o-name")) lines.push("- " + value("o-name"));
  return lines.join("\n");
}

function paintMessage() {
  currentMessage = buildMessage();
  const bubble = $("bub");
  bubble.textContent = currentMessage;
  bubble.appendChild(el("span", "tk", "now ✓✓"));
  $("sendWa").href = waUrl(currentMessage);
  $("typing").classList.remove("on");
}

/** Update the phone preview. A short "typing" pause makes it feel alive. */
function refresh(immediately) {
  if (immediately || reduceMotion) { paintMessage(); return; }
  $("typing").classList.add("on");
  clearTimeout(typingTimer);
  typingTimer = setTimeout(paintMessage, 520);
}

/** Choose a design everywhere (chips, dropdown, message). */
export function selectDesign(id) {
  const design = CAT.find((d) => d.id === id);
  order.design = id;
  if (design) { order.occ = design.occ; order.fmt = design.fmt; }
  $("o-design").value = id;
  syncChips();
  refresh(true);
}

function pickDesignForChips() {
  const match = CAT.find((d) => d.occ === order.occ && d.fmt === order.fmt) || CAT.find((d) => d.occ === order.occ);
  order.design = match ? match.id : "custom";
  $("o-design").value = order.design;
  syncChips();
  refresh(false);
}

export function initOrder() {
  const select = $("o-design");
  CAT.forEach((d) => {
    const option = el("option");
    option.value = d.id;
    option.textContent = d.name + " (" + occLabel(d.occ) + ", " + FMTN[d.fmt] + ")";
    select.appendChild(option);
  });
  const custom = el("option");
  custom.value = "custom";
  custom.textContent = "Custom design, I will explain my idea";
  select.appendChild(custom);

  addChips($("oOcc"), OCC.slice(1), "occ", "", pickDesignForChips);
  addChips($("oFmt"), FMT.slice(1), "fmt", "fm", pickDesignForChips);
  select.addEventListener("change", () => selectDesign(select.value));
  ["o-name", "o-lang", "o-names", "o-date", "o-venue", "o-note"].forEach((id) => $(id).addEventListener("input", () => refresh(false)));

  // Instagram cannot pre-fill a message, so copy it and open the chat.
  $("sendIg").href = igUrl();
  $("sendIg").addEventListener("click", () => {
    const note = $("sendNote");
    const fallback = "Open Instagram and type your details, or select the message on the phone to copy it.";
    note.textContent = "Message copied. Paste it into the Instagram chat and press send.";
    try { navigator.clipboard.writeText(currentMessage).catch(() => { note.textContent = fallback; }); } catch (e) { note.textContent = fallback; }
  });
  $("sendWa").addEventListener("click", function () { const r = this.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 30); });

  selectDesign("gopura");
}
