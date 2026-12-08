# Rare Society · Luxury Resale Concierge (student project)

A demo website for **Rare Society**, a luxury resale and consignment concierge based in Kuwait.
Built with plain **HTML, CSS and JavaScript** (no frameworks, no build step).

> **University project / demo only.** All listings are fictional, prices are illustrative, and there is
> no real checkout: no orders are placed and no payments are taken. Brand names are used as text to
> describe items; no affiliation with any brand is implied. Product photos come from Unsplash (Unsplash License).

## Pages
| Page | What it shows |
| --- | --- |
| `index.html` | Hero, how it works (submit, evaluate, list, buy, seller paid), categories, featured pieces, commission example |
| `shop.html` | Full catalogue with category chips, brand filter, search, sort, quick view, add to bag |
| `sell.html` | Consignment benefits, live commission estimator, evaluation request form with photo previews |
| `about.html` | Story, the Rare Society standard, buyers vs sellers |
| `contact.html` | Concierge details and contact form |

## Features
- Shopping bag drawer stored in `localStorage` (persists across pages and tabs); each piece is one of a kind
- Demo checkout that shows a reservation summary and clearly states no payment was taken
- Scroll reveal animations, parallax hero, animated counters, marquee, smooth hover states
- Dark mode toggle (remembered), compare up to 3 pieces side by side, GCC currency switcher
- Responsive down to small phones, keyboard friendly (Esc closes drawers and dialogs), reduced-motion support

## Files
```
css/style.css        all styling (colour tokens at the top)
js/products.js       catalogue (prices in KWD), photo IDs and currency rates
js/main.js           header, cart, shop filters, forms, animations
assets/logo/         logo files used by the site
logo/svg, logo/png   clean logo exports: black, white, ivory, gold; full lockup and monogram
```

## Run locally
Open `index.html` in a browser, or serve the folder: `python3 -m http.server`.

## Editing products
Add or change items in `js/products.js`. Each item has `brand`, `name`, `category`
(`handbags`, `watches`, `jewellery`, `accessories`), `price` in KWD, `condition`, `year`,
and `img`, the Unsplash photo ID (the part after `photo-` in an images.unsplash.com URL).
