/**
 * Studio settings. This is the only file you need to edit to connect the site
 * to the studio's WhatsApp and Instagram.
 */
export const CONFIG = {
  // WhatsApp number with country code, digits only. Example: "919876543210".
  // Leave empty to let WhatsApp show its own contact picker.
  whatsapp: "",

  // Instagram username without the @. Example: "vaagai_art_studio".
  // Leave empty to open instagram.com instead.
  instagram: "",

  studioName: "Vaagai The Art Studio",
};

/** Link that opens WhatsApp with an optional ready-made message. */
export function waUrl(text) {
  return "https://wa.me/" + CONFIG.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
}

/** Link that opens an Instagram chat with the studio. */
export function igUrl() {
  return CONFIG.instagram ? "https://ig.me/m/" + CONFIG.instagram : "https://www.instagram.com/";
}
