/**
 * Entry point. Each module owns one part of the page; this file starts them in order.
 * Settings live in config.js, designs in data/catalog.js.
 */
import { initContactLinks } from "./icons.js";
import { renderDoors } from "./doors.js";
import { renderMarquee } from "./marquee.js";
import { initEffects, initDust } from "./effects.js";
import { initHero } from "./hero.js";
import { initCollection } from "./collection.js";
import { initModal } from "./modal.js";
import { initServices } from "./services.js";
import { initOrder } from "./order.js";
import { initScroll } from "./scroll.js";

initContactLinks();
renderDoors();
renderMarquee();
initEffects();
initDust();
initHero();
initCollection();
initModal();
initServices();
initOrder();
initScroll();
