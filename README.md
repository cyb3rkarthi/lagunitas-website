<div align="center">

# Lagunitas IPA — Scroll-Animated Landing Page

**A responsive, scroll-driven product landing page for Lagunitas India Pale Ale powered by GSAP ScrollTrigger and Locomotive Scroll.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GSAP](https://img.shields.io/badge/GSAP_3.11-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](https://greensock.com/gsap/)
[![Locomotive Scroll](https://img.shields.io/badge/Locomotive_Scroll-000000?style=for-the-badge)](https://locomotivemtl.github.io/locomotive-scroll/)
[![Vercel](https://img.shields.io/badge/Vercel-Ready-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

![Lagunitas Landing Page Banner](./docs/screenshots/desktop-hero.png)

**[Live Demo (Deploy on Vercel)](https://your-project-name.vercel.app)**

</div>

---

## Features

- **Pinned Bottle Scroll Journey:** An introductory hero reveal followed by a scroll-scrubbed GSAP `ScrollTrigger` animation that rotates, scales, and guides the Lagunitas IPA bottle from the hero section down into the Year Round availability showcase.
- **Smooth Desktop Scrolling:** Uses Locomotive Scroll synced with GSAP `ScrollTrigger.scrollerProxy` on desktop/laptop viewports (`>= 769px`).
- **Responsive Mobile Layout (`320px` – `768px`):** Uses `gsap.matchMedia()` and responsive CSS media queries so the bottle glides through a dedicated side corridor without overlapping readable text and docks cleanly into the availability grid on mobile screens.
- **Six Story Sections:**
  1. **Hero (`#page1`)** — Textured display typography, dog seal stamp, and centered IPA bottle.
  2. **Product Specs (`#page2`)** — India Pale Ale overview paired with the ABV (`6.2%`) and IBU (`51.1`) spec card.
  3. **MouthFeels & Style (`#page3`)** — Brewmaster video preview card and tasting style notes.
  4. **Flavor Notes (`#page4`)** — Textured paint-splat callouts (`tropical`, `pink`, `caramel-malt`) and mason jar graphic.
  5. **Year Round Availability (`#page5`)** — Five packaging formats (`On Top`, `22 oz Bottles`, `21 oz Bottles`, `33 oz Bottles`).
  6. **Recipes (`#page6`)** — Program banner and recipe callout section.

---

## Screenshots

### Desktop (`1440×900`)

| Hero | Details & MouthFeels | Availability & Recipes |
| :---: | :---: | :---: |
| ![Desktop Hero](./docs/screenshots/desktop-hero.png) | ![Desktop Details](./docs/screenshots/desktop-details.png) | ![Desktop Availability](./docs/screenshots/desktop-availability.png) |

### Mobile (`390×844`)

| Mobile Hero | Mobile Specs & Side-Lane Bottle | Mobile Docked Bottle |
| :---: | :---: | :---: |
| ![Mobile Hero](./docs/screenshots/mobile-hero.png) | ![Mobile Specs](./docs/screenshots/mobile-details.png) | ![Mobile Availability](./docs/screenshots/mobile-availability.png) |

---

## Folder Structure

```text
Lagunitas-Website/
├── index.html                  # Main entry point
├── css/
│   └── style.css               # Desktop styles and mobile media queries (<= 768px)
├── js/
│   └── script.js               # GSAP ScrollTrigger + Locomotive Scroll via gsap.matchMedia()
├── assets/
│   └── img/                    # Product bottle, logos, paint splats, textures, and banners
├── docs/
│   └── screenshots/            # Desktop and mobile screenshots
├── .env.example                # Environment variable note (none required)
├── .gitignore                  # Git ignore rules
├── vercel.json                 # Vercel static deployment & asset cache headers
└── README.md                   # Project documentation
```

---

## Local Setup

No package installation or build step is required. An internet connection is needed for CDN libraries (`GSAP`, `ScrollTrigger`, `Locomotive Scroll`, `RemixIcon`, and `Google Fonts`).

1. **Clone the repository:**
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```

2. **Start a local static server** (using Python or Node):
   ```bash
   python -m http.server 3000
   ```
   *(Or with Node.js: `npx serve -l 3000 .`)*

3. **Open in your browser:**
   - Desktop: `http://localhost:3000`
   - Mobile (same Wi-Fi): `http://<your-local-ip>:3000`

### Environment Variables

See [`.env.example`](./.env.example). This is a pure static front-end site and requires **no API keys, database credentials, or `.env` configuration**.

---

## Author

**Cyb3rkarthi**
- Project Title: `Langunitas | Cyb3rkarthi`
