# The Wok – Chinese Kitchen by the Sea

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-B3123C?style=for-the-badge)](https://the-wok-experience.vercel.app/)

**FIRE. FLAVOUR. THE SEA.**  
A zero-framework, zero-build-step interactive restaurant website built with semantic HTML5, modern CSS3, and modular vanilla JavaScript ES modules.

**Live demo (Vercel):** [https://the-wok-experience.vercel.app/](https://the-wok-experience.vercel.app/)

---

## Quick Start

Because the site uses native ES modules (`<script type="module">`), serve the directory over a static HTTP server:

```bash
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser.  
*(Any static server — `npx serve .`, Nginx, Caddy, Cloudflare Pages, or Vercel — works with zero build configuration.)*

---

## Deployment

### Vercel (Primary — Connected to Git `main`)
Linked to Vercel project `the-wok-experience` with zero build step and [vercel.json](vercel.json) (`cleanUrls`, security headers, and revalidating cache TTLs for non-fingerprinted assets). Every push to `main` deploys automatically to **https://the-wok-experience.vercel.app/**.

### GitHub Pages (Automated Workflow Ready)
Pushes to `main` (or manual runs of `.github/workflows/deploy.yml`) deploy directly using `actions/configure-pages`, `actions/upload-pages-artifact` (root path `.`), and `actions/deploy-pages`. `.nojekyll` is present at the root so static files pass through untouched.

### Cloudflare Pages (Optional Host)
`_headers` is pre-configured with security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`) and revalidating cache TTLs suitable for non-fingerprinted static assets:
- **Cloudflare Dashboard → Workers & Pages → Create → Connect to Git**
- Select `kausikhussain/the-wok-experience`
- **Framework preset:** `None` · **Build command:** *(leave empty)* · **Build output directory:** `/`

---

## Architecture

- **`index.html`** — Semantic HTML5 document, single consolidated Google Fonts request (`Anton` + `Archivo` normal/expanded), Open Graph tags, JSON-LD `Restaurant` schema, and accessible ARIA landmarks.
- **`js/data.js`** — **Single Source of Truth** (`export const WOK_DATA`). Every dish, ingredient prop, allergen tag, price (`₹`), opening hour, special closure, cocktail, curated kitchen set, offer preview, menu chapter, bar night, and seat zone lives here.
- **`js/state.js`** — Centralized reactive state (`AppState`) with non-sensitive `localStorage` persistence (`thewok_table_order_v1`) for table pre-orders. Customer personal details are never persisted locally.
- **`js/utils.js`** — Shared utilities: single central `requestAnimationFrame` scheduler (`Scheduler`), `ResizeObserver`-backed cached geometry (`trackRect` / `measureRects`), timezone-aware opening hours evaluator (`Asia/Kolkata` with overnight & holiday support), lazy `<video>` hydrator (`540p` mobile/data-saver swap), and two-stage `480px -> 1024px` dish image upgrade.
- **`js/booking-service.js`** — Configurable reservation service adapter supporting a live `POST` endpoint (`WOK_DATA.bookingConfig.endpointUrl`) or explicit **Demo Preview Mode** when no backend is connected.
- **`js/*.js`** — Dedicated ES modules per experience: `hero.js`, `table-builder.js`, `kitchen.js`, `dining.js`, `cocktails.js`, `offers.js`, `menu-book.js`, `fire-steam.js`, `bar-nights.js`, `venue-explorer.js`, `booking.js`, `main.js`.
- **`css/*.css`** — Tokenized design system (`base.css`) and modular stylesheets per section.

---

## Editing Content & Prices

1. Open `js/data.js`.
2. Edit any dish inside `dishes` (e.g., update `price: 895` on `kungpao`). That change automatically propagates to:
   - Hero Rotating Table
   - Set Your Own Table & live ticket
   - 3D Menu Book & accessible text menu
   - Curated kitchen set component totals
   - Booking pre-order banner & ticket summary

---

## Connecting a Live Reservation Backend

1. Open `js/data.js` and set `bookingConfig.endpointUrl` to your backend endpoint (never place API keys or secrets in frontend files).
2. The endpoint should accept a JSON `POST` payload and return `{ "accepted": true, "referenceId": "...", "message": "..." }`.
3. Update `restaurant.address`, `restaurant.phone`, `restaurant.email`, `restaurant.socialLabel`, and `restaurant.directionsLabel` in `js/data.js` with verified venue details before launch.

---

## Asset Manifest & Licensing Notes

- **Food Flat-Lays & Props (`assets/dishes/`, `assets/img/linen.webp`)**: Custom studio overhead photography generated in one unified stoneware lighting set, alpha-matted into `480px` and `1024px` WebP files + 14 individual ingredient sprites.
- **Venue, Cocktail, Kitchen & Coastal Photos (`assets/img/`)**: Curated photography sourced from Wikimedia Commons under open Creative Commons / public-domain compatible files, color-graded and exported at display resolutions (`webp` + `-sm.webp` `srcset` variants). Replace with original restaurant photography prior to commercial launch.
- **Kitchen Videos (`assets/video/`)**: Three 3-second seamless H.264 MP4 clips (`wok-line`, `fire-station`, `steam-station`) with matching `-540p.mp4` mobile variants and `.webp` posters, rendered from the kitchen/steamer base imagery.

---

## Pre-Launch Owner Checklist

- [ ] Supply verified street address, Google Maps coordinates, phone number, email, and official social handles in `js/data.js`.
- [ ] Replace Wikimedia Commons placeholder venue/cocktail photos with original venue photography if desired.
- [ ] Configure `bookingConfig.endpointUrl` to connect a real reservation backend or POS integration.
- [ ] Verify promotional copy in `offers` against active restaurant terms and dates.

---

## Credits & License

- **Author:** Sk Kausik Hussain
- **Creative Concept Inspiration:** Inspired by the public design showcase/prompt breakdown repository `alagappan567/restaurant-premium` (`https://github.com/alagappan567/restaurant-premium`). All HTML, CSS, JavaScript, and food flat-lay assets in this repository were built independently; the unlicensed third-party reference directory is excluded via `.gitignore`.
- **Code License:** [MIT License](LICENSE) © 2026 Sk Kausik Hussain.
- **Photography & Video Attribution:** Venue, cocktail, and kitchen photography in `assets/img/` and derived clips in `assets/video/` retain their respective Wikimedia Commons licenses (`CC BY`, `CC BY-SA`, `CC0`, `Public domain`). See [ASSETS-LICENSE.md](ASSETS-LICENSE.md) for complete photographer attributions and ShareAlike notices.
