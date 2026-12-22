import { $, el, reduceMotion } from "./utils.js";
import { CONFIG, waUrl, igUrl } from "./config.js";
import { OCC, FMTN, CAT } from "./data/catalog.js";
import { SERVICES } from "./data/services.js";
import { burst } from "./effects.js";

// What the person has chosen so far. `type` is an index into the service's items.
const order = { service: SERVICES[0], type: 0, design: "custom" };
let typingTimer = 0;
let currentMessage = "";

const value = (id) => $(id).value.trim();
const occLabel = (key) => OCC.find((o) => o[0] === key)[1];
const isInvitation = () => order.service.id === "invitation";

/** The text that gets sent to WhatsApp or copied for Instagram. */
function buildMessage() {
  const lines = ["Hi " + CONFIG.studioName + ",", "", "I would like to order: " + order.service.name, "Type: " + order.service.items[order.type]];
  const design = CAT.find((d) => d.id === order.design);
  if (isInvitation() && design) lines.push("Design: " + design.name + " (" + occLabel(design.occ) + ", " + FMTN[design.fmt] + ")");
  if (value("o-date")) {
    const [y, m, d] = value("o-date").split("-").map(Number);
    const date = new Date(y, m - 1, d);
    if (!isNaN(date)) lines.push("Date: " + date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
  }
  if (value("o-note")) lines.push("Details: " + value("o-note"));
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

/** Redraw the choices for the selected service and keep every control in step. */
function render() {
  Array.from($("oSvc").children).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.id === order.service.id)));

  $("oAsk").textContent = order.service.ask;
  const types = $("oType");
  types.textContent = "";
  order.service.items.forEach((label, i) => {
    const chip = el("button", "chip fm", label);
    chip.type = "button";
    chip.setAttribute("aria-pressed", String(i === order.type));
    chip.addEventListener("click", () => { order.type = i; render(); refresh(false); });
    types.appendChild(chip);
  });

  $("designField").hidden = !isInvitation();
  $("o-design").value = order.design;
  $("o-note").placeholder = order.service.placeholder;
}

/** Pick a design from the collection. Used by the quick view's "Order this design" button. */
export function selectDesign(id) {
  const design = CAT.find((d) => d.id === id);
  order.service = SERVICES[0];
  order.design = design ? id : "custom";
  if (design) order.type = design.fmt === "print" ? (design.occ === "birthday" || design.occ === "housewarming" ? 1 : 0) : 2;
  render();
  refresh(true);
}

export function initOrder() {
  SERVICES.forEach((service, i) => {
    const tile = el("button", "pick", "<i>0" + (i + 1) + "</i><span></span>");
    tile.lastChild.textContent = service.name;
    tile.type = "button";
    tile.dataset.id = service.id;
    tile.addEventListener("click", () => { order.service = service; order.type = 0; render(); refresh(false); });
    $("oSvc").appendChild(tile);
  });

  const select = $("o-design");
  select.appendChild(Object.assign(el("option"), { value: "custom", textContent: "Not decided yet, help me choose" }));
  CAT.forEach((d) => {
    select.appendChild(Object.assign(el("option"), { value: d.id, textContent: d.name + " (" + occLabel(d.occ) + ", " + FMTN[d.fmt] + ")" }));
  });
  select.addEventListener("change", () => { order.design = select.value; refresh(true); });
  ["o-name", "o-date", "o-note"].forEach((id) => $(id).addEventListener("input", () => refresh(false)));

  // Instagram cannot pre-fill a message, so copy it and open the chat.
  $("sendIg").href = igUrl();
  $("sendIg").addEventListener("click", () => {
    const note = $("sendNote");
    const fallback = "Open Instagram and type your details, or select the message on the phone to copy it.";
    note.textContent = "Message copied. Paste it into the Instagram chat and press send.";
    try { navigator.clipboard.writeText(currentMessage).catch(() => { note.textContent = fallback; }); } catch (e) { note.textContent = fallback; }
  });
  $("sendWa").addEventListener("click", function () { const r = this.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 30); });

  render();
  refresh(true);
}
