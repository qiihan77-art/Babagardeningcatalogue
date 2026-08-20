# Baba Gardening — Catalogue 2026 (PWA)

An installable, offline-capable product catalogue built from the Baba Gardening Supply 2026 print catalogue.

## What's inside
- **Tile-grid browsing** — every product shown as a photo tile with its name, grouped by catalogue section (matches the reference app pattern: photo + name, tap for detail)
- **Filter chips** — All / Pots & Planters / Plant Care / Potting Mix & Soil / Garden Tools / Iron Stands / Baba Leisure Seeds
- **Product detail sheet** — tap any tile for a full-screen photo, spec table or SKU list, colours, and a link back to the original catalogue page
- **Search** — by product name, series, or art number (e.g. "MJ-500", "Dr. Neem") — searches within the active filter
- **Saved items** — tap the star on any tile; saved locally, works offline
- **Full-page flipbook viewer** — all 28 original catalogue pages, swipeable, tap to zoom
- **Installable** — Add to Home Screen on iOS/Android, works offline after first load
- **226 individually cropped product photos**, extracted directly from the print catalogue pages

## How to deploy it
This needs to be served over **HTTPS** for install prompts and the offline service worker to work (opening `index.html` directly as a local file won't enable those features). Easiest options:

1. **Netlify Drop** — go to https://app.netlify.com/drop and drag this whole folder in. You'll get a live HTTPS link instantly.
2. **GitHub Pages** — push this folder to a repo, enable Pages in repo settings.
3. **Vercel** — `vercel deploy` from inside this folder (needs Vercel CLI/account).
4. Any static host (Cloudflare Pages, Firebase Hosting, your own server) works too — it's plain HTML/CSS/JS, no build step required.

Once it's live on HTTPS:
- Open the link on a phone
- Safari (iOS): Share → Add to Home Screen
- Chrome (Android): you'll see an "Install" banner automatically (or Menu → Install app)

## Updating product data
All product info lives in `data.js` as a plain JS object (`CATALOGUE`). Edit series, art numbers, prices, or add new categories there — the app renders directly from it, no build step needed. Product photos are matched automatically by page number + position (`assets/products/page{NN}-{index}.jpg`), so if you reorder items within a group, re-crop the corresponding images to match.

## File structure
```
index.html          — app shell
styles.css           — all styling
app.js               — tile grid, filters, search, detail sheet, favourites, page viewer, PWA logic
data.js              — product database (edit this to update products)
manifest.json         — PWA manifest (name, icons, colors)
sw.js                — service worker (offline caching)
icons/               — app icons
assets/pages/        — full-resolution catalogue page images (28 pages)
assets/thumbs/       — small thumbnails (used for offline precache)
assets/products/     — 226 individually cropped product photos
```
