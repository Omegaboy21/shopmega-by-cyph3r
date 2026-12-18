# Shopmega

A responsive e-commerce front end built with vanilla HTML, CSS and JavaScript (no frameworks, no build step).

## Features
- Product catalogue (53 items) with category filters, live search, sorting and quick-view modal
- Cart drawer (add, change quantity, remove, clear) and wishlist, both saved in `localStorage`
- Checkout with validation, delivery and payment rules (Lagos-only options), promo code `SHOPMEGA10`, order confirmation and order history
- Contact forms (WhatsApp and email), newsletter signup, stored locally
- Fully responsive (phone, tablet, desktop), keyboard accessible, reduced-motion friendly

## Run it
Open `index.html` in a browser, or serve the folder: `python3 -m http.server`.

## Structure
- `css/styles.css` – the single shared stylesheet
- `js/products.js` – product data · `storage.js` – safe localStorage · `state.js` – cart/wishlist/orders
- `js/ui.js` – cards, drawers, modal, toasts · `layout.js` – shared header/footer · `pages.js` – per-page logic
- `assets/img` – optimised images

This is a demo: no real payments are processed and no data leaves the browser.