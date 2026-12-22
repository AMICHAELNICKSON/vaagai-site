/**
 * The invitation shown in the hero and in the scroll-driven "how it works" section.
 * It opens like a double door: the cover splits down the middle, then the inside pages appear.
 *
 * To feature a different invitation, replace the three images in assets/invitation/
 * (same file names, same A4 portrait shape) or point these paths at new files.
 */
export const FEATURED = {
  cover: "assets/invitation/cover.jpg",       // closed doors: the front of the card
  inside: "assets/invitation/inside.jpg",     // first page you see when the doors open
  blessing: "assets/invitation/blessing.jpg", // last page, shown as you keep scrolling
  alt: "Invitation cover: Sankara Lingam weds Haritha, 18 February 2027",

  // Where the cover splits, as a fraction of its width (0.5 = exact middle).
  // 0.4747 matches this design: the cream panel ends there and the photograph begins.
  split: 0.4747,
};
