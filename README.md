# Vaagai The Art Studio website

A static website with no build step. Plain HTML, CSS and JavaScript (ES modules).

## Run it on your computer

The site uses JavaScript modules and an image mask, so browsers need it served over `http`.
Double-clicking `index.html` will not work. Use any one of these inside this folder:

```
npx serve .
python3 -m http.server 8000
```

or open the folder in VS Code and use the Live Server extension.

## Folder structure

```
vaagai-site/
├── index.html              Page structure and text
├── assets/
│   ├── logo-mask.png       Logo as a mask, so it can be coloured with CSS
│   └── invitation/         Her invitation pages: cover.jpg, inside.jpg, blessing.jpg
├── css/                    One file per part of the page
│   ├── tokens.css          Colours and fonts (start here to restyle)
│   ├── base.css            Reset, typography, shared section spacing
│   ├── components.css      Gold text, logo, progress bar, saree divider
│   ├── buttons.css         All buttons
│   ├── preloader.css       Curtain intro
│   ├── header.css          Top bar and navigation
│   ├── hero.css            First screen
│   ├── doors.css           The double-door invitation
│   ├── invitation-card.css Sample invitation cards
│   ├── marquee.css         Scrolling occasion strip
│   ├── collection.css      Filters and grid of designs
│   ├── modal.css           Quick view popup
│   ├── services.css        Our services cards
│   ├── unfold.css          Scroll-driven "how it works" section
│   ├── order.css           Order form and phone preview
│   ├── footer.css          Closing section, footer, floating buttons
│   └── utilities.css       Scroll reveal and reduced-motion rules
└── js/
    ├── main.js             Starts every module in order
    ├── config.js           WhatsApp number and Instagram username  <-- edit this
    ├── data/catalog.js     The sample designs                      <-- edit this
    ├── data/services.js    The four services                       <-- edit this
    ├── data/featured.js    The double-door invitation images       <-- edit this
    ├── motifs.js           SVG drawings used on cards
    ├── card.js             Builds one invitation card
    ├── doors.js            Builds the double-door invitation
    ├── services.js         Service cards: WhatsApp links and glow
    ├── marquee.js          Scrolling strip
    ├── hero.js             Hero behaviour
    ├── effects.js          Petal bursts, sparkle trail, gold dust
    ├── collection.js       Filters and grid
    ├── modal.js            Quick view popup
    ├── order.js            Order form, message, WhatsApp and Instagram
    ├── scroll.js           Progress thread, unfold section, reveal fallback
    ├── icons.js            WhatsApp and Instagram icons and links
    ├── state.js            Small shared state
    └── utils.js            Helpers
```

## Common edits

**Connect WhatsApp and Instagram** (`js/config.js`)
```js
whatsapp: "919876543210",      // country code + number, digits only
instagram: "vaagai_art_studio" // username without @
```

**Add or change a design** (`js/data/catalog.js`)
Copy one entry in the `CAT` list and change its fields. The comment at the top of
the file explains each field. To use a real photo instead of a drawn card, add an
`image` field and render it in `js/card.js`.

**Change the double-door invitation** (`assets/invitation/` and `js/data/featured.js`)
Replace `cover.jpg`, `inside.jpg` and `blessing.jpg` with another invitation (A4 portrait, about 800px wide).
If the cover does not split exactly in the middle, change `split` in `featured.js`.

**Change the services** (`js/data/services.js`)
Each service has a name and a list of items. This one file feeds both the "Our services" cards and the order form.

**Change colours or fonts** (`css/tokens.css`, and the Google Fonts link in `index.html`)

**Change text** (`index.html`). Section headings, step descriptions and the footer are plain HTML.

**Add a new drawing for cards** (`js/motifs.js`). Write a function and add it to `MOTIFS`.

## Publish it

Upload the whole folder, not only `index.html`.

- Netlify Drop: drag the folder onto app.netlify.com/drop
- Cloudflare Pages: create a project and upload the folder
- GitHub Pages: push the folder to a repo and turn on Pages

## Conventions

- One CSS file per page section, one JS module per behaviour.
- Colours and fonts come from variables in `css/tokens.css`, not hard-coded values.
- Sizes inside invitation cards use `cqw` units so a card scales to any width.
- Animations respect `prefers-reduced-motion`.
