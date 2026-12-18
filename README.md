<div align="center">

<a id="top"></a>

# THE WOK — Chinese Kitchen by the Sea

**A tactile, editorial, zero-build coastal dining web experience built with native HTML5, CSS design tokens, and 16 ES modules.**

[![Live Demo](https://img.shields.io/badge/LIVE%20DEMO-the--wok--experience.vercel.app-B3123C?style=for-the-badge&logo=vercel&logoColor=white)](https://the-wok-experience.vercel.app/)
[![HTML5](https://img.shields.io/badge/HTML5-Semantic%20%2B%20JSON--LD-8A0C2D?style=for-the-badge&logo=html5&logoColor=white)](#architecture)
[![ES Modules](https://img.shields.io/badge/JavaScript-16%20ES%20Modules-F7B500?style=for-the-badge&logo=javascript&logoColor=1A1412)](#architecture)
[![Zero Build](https://img.shields.io/badge/Build-Zero%20Dependencies-237A48?style=for-the-badge)](#quick-start)
[![Verified QA](https://img.shields.io/badge/Playwright-94%20Imgs%20%C2%B7%200%20Errors-E8491D?style=for-the-badge)](#mobile-booking)
[![License: MIT](https://img.shields.io/badge/License-MIT-43180A?style=for-the-badge)](LICENSE)

[Features](#features) · [Showcase](#showcase) · [Mobile & Booking](#mobile-booking) · [Architecture](#architecture) · [Quick Start](#quick-start) · [Content & Webhook](#content-webhook) · [Deploy](#deploy) · [Credits & License](#credits)

<br />

<a href="https://the-wok-experience.vercel.app/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/hero-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/hero-light.png" />
    <img src="docs/assets/hero-dark.png" alt="THE WOK — Rotating Stoneware Hero, Dish Spotlight, Set Your Table & Mobile Preview" width="100%" />
  </picture>
</a>

<br />

*8 rotating coastal dishes on stoneware · Ingredient provenance sprites · Interactive pre-order builder with live INR tickets · 7-chapter 3D Menu Book · 400°C Fire vs. Bamboo Steam split wipe · Asia/Kolkata booking pass.*

</div>

---

> [!NOTE]
> **Origin & Design Craft** — Visually inspired by [alagappan567/restaurant-premium](https://github.com/alagappan567/restaurant-premium) and reimagined as a zero-dependency vanilla codebase driven from one central data module ([`js/data.js`](js/data.js)), complete with progressive media upgrades, central `rAF` scheduling, accessibility (`inert`, ARIA controls, reduced motion), and multi-host edge security headers.

---

<a id="features"></a>
## Experience Chambers & Signature Capabilities

| Chamber | Interactive Experience | Module / Styling |
| :--- | :--- | :--- |
| **00 · Coastal Opening** | Crimson intro reveal (`thewok_intro_seen`), pill navigation bar, accessible mobile drawer (`inert`), and pausable fixed ticker strip (`#bottom-ticker-track`). | [`js/main.js`](js/main.js) · [`css/layout.css`](css/layout.css) |
| **01 · Rotating Stoneware Hero** | 8 signature dishes arranged on a rotary dial supporting click selection, pointer drag, and keyboard controls, opening an ingredient-exploding **Dish Spotlight Modal**. | [`js/hero.js`](js/hero.js) · [`css/hero.css`](css/hero.css) |
| **02 · Set Your Own Table** | Category-filtered dish builder that plates items directly onto an interactive stoneware table, persists dish IDs & quantities in `localStorage` (`thewok_table_order_v1`), and carries a live `INR` pre-order ticket into reservations. | [`js/table-builder.js`](js/table-builder.js) · [`css/table-builder.css`](css/table-builder.css) |
| **03 · The Kitchen Line & Sets** | Hardware-friendly lazy video station (`wok-line.mp4` / `540p` adaptive stream) paired with 4 curated dining sets (`combo-dimsum`, `combo-duck`, `combo-wok`, `combo-group`). | [`js/kitchen.js`](js/kitchen.js) · [`js/offers.js`](js/offers.js) |
| **04 · Expanding Photo Strips** | 9 coastal culinary strips (`strip-*.webp`) driven cleanly via cached layout geometry and flex expansion. | [`js/dining.js`](js/dining.js) · [`css/dining.css`](css/dining.css) |
| **05 · Mixology Reel & Wave** | Sticky horizontal cocktail showcase (`01–08` drinks) synced to scroll progress with an animated SVG wave marquee ribbon. | [`js/cocktails.js`](js/cocktails.js) · [`css/cocktails.css`](css/cocktails.css) |
| **06 · 3D Menu Book & Index** | Tactile 7-chapter flipping menu book backed by a keyboard-accessible plain-text chapter view fed directly from `WOK_DATA`. | [`js/menu-book.js`](js/menu-book.js) · [`css/menu-book.css`](css/menu-book.css) |
| **07 · Fire (400°C) vs. Steam** | Accessible ARIA comparison wipe slider comparing high-flame wok hei stations (`fire-station`) against slow bamboo steaming (`steam-station`). | [`js/fire-steam.js`](js/fire-steam.js) · [`css/fire-steam.css`](css/fire-steam.css) |
| **08 · Bar Nights & 3D Venue** | Weekly coastal bar night flyers (`#bar-nights`) plus an illustrative 5-zone deck selector modal (`#venue-modal`) that syncs seat choices straight into booking. | [`js/bar-nights.js`](js/bar-nights.js) · [`js/venue-explorer.js`](js/venue-explorer.js) |
| **09 · Timezone Booking & Pass** | Timezone-aware (`Asia/Kolkata`) date/closure evaluator, guest counter, pre-order carry-over (`₹4,075` live ticket example), live Table Pass card, and Demo Preview disclosure. | [`js/booking.js`](js/booking.js) · [`js/booking-service.js`](js/booking-service.js) |

---

<a id="showcase"></a>
## Interactive Showcase

### Culinary Chambers 01–04 · Spotlight, Table Pre-Order, Kitchen Sets & Strips

Explore zoomed stoneware dishes (`480px` → `1024px` WebP progression) paired with loose ingredient provenance sprites, plate dishes into a live `INR` pre-order ticket, and inspect expanding kitchen galleries.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/showcase-dining-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/showcase-dining-light.png" />
  <img src="docs/assets/showcase-dining-dark.png" alt="Dish Spotlight, Set Your Own Table, Kitchen Line Sets & Expanding Photo Strips" width="100%" />
</picture>

<br />

### Culinary Chambers 05–08 · Mixology Reel, 3D Menu Book, Fire & Steam Wipe & 3D Venue

Scroll-linked coastal cocktail cards with SVG wave ribbon, an interactive 7-chapter 3D Menu Book, an accessible Fire (`400°C`) vs. Steam comparison slider, and an illustrative 5-zone seating modal wired directly to the reservation form.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/showcase-experiences-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/showcase-experiences-light.png" />
  <img src="docs/assets/showcase-experiences-dark.png" alt="Coastal Cocktails Reel, 3D Menu Book, Fire vs. Steam Slider & 3D Venue Explorer" width="100%" />
</picture>

---

<a id="mobile-booking"></a>
## Reservations, Pre-Order Handoff & Mobile Experience

Plated dishes from **Set Your Own Table** synchronize automatically into the **Book a Table** ticket and live **Table Pass** summary—no duplicated pricing or state drift—while the responsive layout adapts cleanly across `1440px` desktop and `390px` touch screens.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/showcase-booking-mobile-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/showcase-booking-mobile-light.png" />
  <img src="docs/assets/showcase-booking-mobile-dark.png" alt="Book a Table Live Pass Desktop View & 390x844 Mobile Screens" width="100%" />
</picture>

### Verified Runtime Telemetry

Audited locally in headless Chromium across full page scroll and mobile responsive viewports against the static build:

| Audit Check | Desktop (`1440×900`) | Mobile (`390×844`) | Observed Status |
| :--- | :---: | :---: | :--- |
| **Rendered `<img>` Elements** | `94` loaded | Responsive swap | `0` broken images (`brokenImgs: []`) |
| **Horizontal Overflow** | `0px` | `0px` | Zero unintended horizontal scrollbars |
| **Console & Page Exceptions** | `0` errors | `0` errors | Clean runtime initialization |
| **Local Asset & Module Requests** | `0` failed | `0` failed | All CSS, ES modules, fonts & media `200 OK` |

---

<a id="architecture"></a>
## Architecture & Zero-Build Engine

Every dish name, `INR` price, allergen badge, combo price, cocktail note, weekly bar schedule, zone capacity, closure date, and `Restaurant` JSON-LD metadata object (`#restaurant-jsonld`) originates from [`js/data.js`](js/data.js).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/architecture-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/architecture-light.png" />
  <img src="docs/assets/architecture-dark.png" alt="Single Source of Truth WOK_DATA, Central rAF Scheduler & Multi-Host Edge Architecture" width="100%" />
</picture>

### Performance & Engineering Primitives

- **Critical-First Module & Style Split**: `index.html` preloads `main.js`, `data.js`, `utils.js`, `state.js`, and `hero.js` alongside critical styles (`base.css`, `layout.css`, `hero.css`); 10 section CSS sheets and 10 below-the-fold ES modules hydrate asynchronously via `Promise.all` inside `js/main.js`.
- **Single `rAF` Loop + Cached Bounds**: A central frame `Scheduler` in [`js/utils.js`](js/utils.js) paired with `ResizeObserver` `trackRect` caching eliminates scroll-jank layout thrashing and pauses work automatically when sections leave the viewport or `prefers-reduced-motion` is enabled.
- **Network-Aware Adaptive Media**: Kitchen video loops automatically select `540p` streams on constrained mobile screens or when `navigator.connection.saveData` is enabled; dish plates render crisp `480px` WebPs immediately and upgrade on-demand to `1024px` plates in the spotlight modal.
- **Design System Tokens**: Warm coastal editorial palette in [`css/base.css`](css/base.css) combining `--crimson` (`#B3123C`), `--crimson-deep` (`#8A0C2D`), `--wine` (`#5E071D`), `--yellow` (`#F7B500`), `--cream` (`#F3E6CF`), `--ink` (`#1A1412`), and `--orange` (`#E8491D`) paired with **Anton** display typography and **Archivo** expanded body copy.

<details>
<summary><strong>Explore Complete Repository Structure (16 ES Modules · 13 Stylesheets · Edge Configs)</strong></summary>

```text
the-wok-experience/
├── index.html                  # Semantic single-page experience, modulepreloads, JSON-LD (#restaurant-jsonld)
├── 404.html                    # Custom crimson-themed fallback error page
├── manifest.webmanifest        # Web app manifest & icons metadata
├── robots.txt                  # Search engine crawl directives
├── sitemap.xml                 # Canonical site URL map
├── vercel.json                 # Vercel cleanUrls, security headers & cache TTLs
├── _headers                    # Cloudflare Pages / Netlify security & revalidation headers
├── .nojekyll                   # Bypasses Jekyll processing on GitHub Pages
├── .github/workflows/
│   └── deploy.yml              # GitHub Actions workflow deploying main to GitHub Pages
├── css/                        # 13 modular stylesheets (3 critical + 10 deferred sections)
│   ├── base.css                # Design tokens, typography, color palette
│   ├── layout.css              # Crimson pill nav, mobile drawer, intro curtain, bottom ticker
│   ├── hero.css                # Rotating stoneware table, dish spotlight modal & sprite layer
│   ├── table-builder.css       # Interactive pre-order builder & INR live ticket
│   ├── kitchen.css             # Kitchen station video framing & overlays
│   ├── dining.css              # Expanding coastal photo strips
│   ├── cocktails.css           # Sticky cocktail scroll reel & wave marquee
│   ├── offers.css              # Curated feast combo cards
│   ├── menu-book.css           # 3D flipping Menu Book & plain-text chapter fallback
│   ├── fire-steam.css          # Fire vs. Steam ARIA comparison split slider
│   ├── bar-nights.css          # Weekly bar schedule, flyers & 3D venue zone explorer
│   ├── booking.css             # Reservation form, date/slot grid & Table Pass ticket
│   └── footer.css              # Editorial footer & social/legal directory
├── js/                         # 16 native ES modules (zero bundler or runtime deps)
│   ├── main.js                 # Bootstrapping orchestrator, intro curtain, JSON-LD & deferred module loader
│   ├── data.js                 # Single source of truth (WOK_DATA) for menu, hours, venue & webhook
│   ├── state.js                # AppState & non-sensitive localStorage cart (thewok_table_order_v1)
│   ├── utils.js                # Central rAF Scheduler, ResizeObserver trackRect, adaptive media helpers
│   ├── hero.js                 # Rotary dish table dial, drag/arrow interaction & sprite spotlight modal
│   ├── table-builder.js        # Set Your Own Table pre-order controls & ticket calculator
│   ├── kitchen.js              # Adaptive lazy kitchen video station playback
│   ├── dining.js               # Expanding coastal photo strip controller
│   ├── cocktails.js            # Sticky mixology reel & SVG wave animation
│   ├── offers.js               # Curated signature combo cards
│   ├── menu-book.js            # 3D Menu Book page physics & chapter synchronization
│   ├── fire-steam.js           # Accessible Fire vs. Steam split wipe slider
│   ├── bar-nights.js           # Weekly bar event cards
│   ├── venue-explorer.js       # 5-zone venue selector modal feeding into booking state
│   ├── booking.js              # Asia/Kolkata hours/closure evaluator & live Table Pass form
│   └── booking-service.js      # Webhook POST client (10s AbortController) + Demo Preview Mode
├── assets/
│   ├── dishes/                 # 30 WebP plates & loose ingredient sprites (480px/1024px + prop-*)
│   ├── icons/                  # favicon.svg, favicon-32x32.png, apple-touch-icon.png
│   ├── img/                    # Cocktail cards, combos, night flyers, strips, zones, linen & OG image
│   └── video/                  # Dual-resolution kitchen loops (fire-station, steam-station, wok-line)
└── docs/assets/                # Dark & light README showcase banners and architecture diagrams
```

</details>

---

<a id="quick-start"></a>
## Quick Start

Because native browser ES modules (`<script type="module">`) enforce CORS rules on `file://` URLs, serve the repository over a local HTTP server:

```bash
git clone https://github.com/kausikhussain/the-wok-experience.git
cd the-wok-experience

# Option A: Python (built-in)
python -m http.server 8000

# Option B: Node.js static server
npx serve .
```

Then visit **[`http://localhost:8000`](http://localhost:8000)**. Zero `npm install`, bundler, or build pipeline required.

---

<a id="content-webhook"></a>
## Content Editing, Privacy & Booking Webhook

### 1. Editing Dishes, Prices, Combos & Hours

Open [`js/data.js`](js/data.js) (`export const WOK_DATA`) to update content in one place. Changing any dish price, description, weekday schedule, or closure date automatically updates:

- The **Rotating Hero** dial & **Ingredient Sprite Spotlight Modal**
- **Set Your Own Table** & its live `INR` pre-order ticket
- **Curated Kitchen Combos** & the **7-Chapter 3D Menu Book**
- **Book a Table** `Asia/Kolkata` date/slot availability
- Search-engine `Restaurant` JSON-LD (the `#restaurant-jsonld` block in [`index.html`](index.html)) injected by [`js/main.js`](js/main.js)

### 2. Booking Webhook Contract & Demo Preview Mode

By default, `WOK_DATA.bookingConfig.endpointUrl` is unset (`null`), so [`js/booking-service.js`](js/booking-service.js) runs transparently in **Demo Reservation Mode** (`DEMO-PREVIEW`), displaying a visible banner and confirming no live table was booked or SMS sent. Visitor names, phone numbers, and notes are **never stored in `localStorage`** (`thewok_table_order_v1` stores dish IDs and quantities only).

To connect your own serverless booking handler or POS API, set `endpointUrl` in `js/data.js`:

```js
bookingConfig: {
  endpointUrl: 'https://api.example.com/reservations',
}
```

When configured, `submitReservation(payload)` sends a `POST` (`Content-Type: application/json`) with a 10-second `AbortController` timeout and expects:

```json
{
  "accepted": true,
  "referenceId": "WOK-84920",
  "message": "Your table request has been received by our reservations desk."
}
```

---

<a id="deploy"></a>
## Multi-Host Deployment & Pre-Launch Checklist

This repository ships ready-to-deploy configuration files for three edge hosts with security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`) and fingerprint-safe cache revalidation windows:

| Platform | Repository Configuration | Notes |
| :--- | :--- | :--- |
| **Vercel** | [`vercel.json`](vercel.json) | Enables `cleanUrls: true`, `trailingSlash: false`, security headers, `max-age=0, must-revalidate` on HTML, `max-age=86400, stale-while-revalidate=604800` on `/assets/*`, and `max-age=3600, must-revalidate` on `/css/*` & `/js/*`. |
| **GitHub Pages** | [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) + [`.nojekyll`](.nojekyll) | Automatically uploads the full static root artifact on every push to `main` (and manual `workflow_dispatch`), alongside custom [`404.html`](404.html). |
| **Cloudflare Pages / Netlify** | [`_headers`](_headers) | Mirrors the exact security headers and short revalidation caching rules for static CDN edge nodes. |

### Pre-Launch Production Checklist (For Venue Owners)

- [ ] Configure `WOK_DATA.bookingConfig.endpointUrl` and set `demoMode: false` in [`js/data.js`](js/data.js) for your production booking webhook or backend endpoint.
- [ ] Replace sample venue strings in `WOK_DATA.restaurant` (`phone`, `email`, `address`, `directionsLabel`, `socialLabel`, `openingHours`, `specialClosures`, and `isSampleVenueInfo`) before publishing.
- [ ] Update the canonical `<link rel="canonical">`, Open Graph `og:url` / `og:image`, and `<loc>` entries across [`index.html`](index.html) and [`sitemap.xml`](sitemap.xml) to your production domain.
- [ ] Replace sample venue, cocktail, night-event, and kitchen loop media in `assets/img/` and `assets/video/` with original restaurant-owned photography before commercial launch.

---

<a id="credits"></a>
## Assets, Attributions & License

- **Code & Studio Plates License**: Source code (`index.html`, `css/*.css`, `js/*.js`) and studio dish flat-lays (`assets/dishes/`, `assets/img/linen.webp`) are licensed under the **MIT License** — see [`LICENSE`](LICENSE).
- **Photography & Kitchen Loop Credits**: Venue, cocktail, night-event, strip photography, and kitchen loops use curated Wikimedia Commons assets under **CC BY**, **CC BY-SA**, **CC0**, and **Public domain** licenses. Full photographer and source tables are documented in [`ASSETS-LICENSE.md`](ASSETS-LICENSE.md).
- **Design Inspiration**: Visually inspired by [alagappan567/restaurant-premium](https://github.com/alagappan567/restaurant-premium).

---

<div align="center">

Crafted with culinary obsessiveness by **[Sk Kausik Hussain](https://github.com/kausikhussain)** · [Live Experience](https://the-wok-experience.vercel.app/) · [Back to Top](#top)

</div>
