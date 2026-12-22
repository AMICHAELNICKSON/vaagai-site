/**
 * The studio's services. This one list feeds both the "Our services" cards
 * and the "Place an order" form, so edit it here and both update.
 *
 *  id            short unique name, no spaces
 *  name          shown on the card and sent in the WhatsApp message
 *  items         what is included (also the choices in the order form)
 *  ask           the question above the choices in the order form
 *  placeholder   hint inside the "Tell us more" box for this service
 *  icon          small line drawing (SVG paths) for the card
 */
export const SERVICES = [
  {
    id: "invitation",
    name: "Invitation Design",
    items: ["Wedding & Engagement", "Birthday & Housewarming", "Digital Invitations"],
    ask: "What is it for?",
    placeholder: "Names on the card, venue, language, colours, number of cards",
    icon: '<rect x="6" y="11" width="36" height="27" rx="3"/><path d="M6 14l18 14 18-14"/><path d="M24 4v5M20 6.5l4-3 4 3"/>',
  },
  {
    id: "stationery",
    name: "Customised Stationery",
    items: ["Save-the-Date Cards", "Menu & Thank-you Cards", "Gift Tags & Packaging", "Personalised Stickers"],
    ask: "Which piece do you need?",
    placeholder: "What it is for, quantity, size, deadline",
    icon: '<path d="M15 7h18a2 2 0 0 1 2 2v31a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"/><circle cx="24" cy="13" r="2.2"/><path d="M18 24h12M18 30h12M20 36h8"/><path d="M24 4v6"/>',
  },
  {
    id: "branding",
    name: "Branding & Identity",
    items: ["Logo Design", "Brand Identity", "Business Cards", "Logo Stickers", "Packaging Design"],
    ask: "What are we creating?",
    placeholder: "Business name, what you sell, colours you like",
    icon: '<path d="M24 4l10 17-10 23-10-23z"/><path d="M24 4v17"/><circle cx="24" cy="25" r="2.4"/><path d="M14 21h20"/>',
  },
  {
    id: "decor",
    name: "Event Décor & Signage",
    items: ["Welcome Boards", "Event Signage", "Celebration Graphics"],
    ask: "Which one do you need?",
    placeholder: "Event, venue, sizes, number of boards, date",
    icon: '<path d="M10 44V20a14 14 0 0 1 28 0v24"/><path d="M16 44V22a8 8 0 0 1 16 0v22"/><path d="M20 28h8M20 33h8M10 44h28"/>',
  },
];
