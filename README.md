# Mahmoud Mardini — Personal Website

Personal portfolio for **Mahmoud Mardini**, an embedded hardware and AI cloud engineer in Essen, NRW. The site is built as a **War Room** — a field-briefing dossier for embedded systems, edge infrastructure, cloud and AI — while presenting the real CV: 5+ years across automotive electronics, embedded Linux, AWS cloud infrastructure, edge computing and production agent systems.

Live: <https://cv.mardini-ing.workers.dev/>

## Highlights

- **War Room concept:** an editorial field briefing with a two-column hero, a quiet `IKIGAI / REASON TO BUILD` field marker, a resource bar, a five-age tech tree with an interactive detail panel, selected deployments and a flight-log service record.
- **Recruiter fast lane:** the downloadable **2-page CV PDF** is the primary hero action, followed by a direct briefing CTA; contact and Calendly are reachable from the same page.
- **Day and night themes:** warm paper by day, dark field paper by night. The theme follows the system preference on first visit, can be toggled, and is remembered in `localStorage` (`mm-theme`).
- **Trilingual UI:** English, German and Arabic with a full RTL layout, Arabic typography and mirrored compositions. The language is remembered in `localStorage` (`mm-lang`).
- **No build step:** plain HTML, CSS and JavaScript. Fonts are loaded from Google Fonts; there are no runtime dependencies.
- **Honest timeline:** 2019 → 2026 career map, current Applied AI age, real roles at IBB Ludwigsburg, Davinci Engineering @ Hoerbiger Elektronik, Volvo/Flex and the self-hosted edge-cloud lab.
- **Local assets:** favicon, downloadable CV and a 1200×630 Open Graph image in the same visual language.
- **Responsive:** stacked hero and field marker on tablets, condensed header on phones, horizontally scrollable tech tree with an edge fade, single-column records and full-width actions.

## Project structure

```text
.
├── index.html                 # War Room one-pager, metadata, inline head bootstrap
├── cv.html                    # Clean recruiter CV view (noindex)
├── assets/
│   ├── css/home.css           # Design system, day/night themes, layout, motion, RTL
│   ├── js/home.js             # i18n runtime, tech tree, theme, scroll spy
│   ├── mahmoud-mardini-cv.pdf # Downloadable 2-page A4 CV
│   ├── favicon.svg            # MM monogram favicon
│   └── og-image.png           # 1200×630 social preview image
├── wrangler.jsonc             # Cloudflare Workers static-assets config
└── README.md
```

## Local preview

Serve the folder with any static HTTP server. For example:

```powershell
python -m http.server 8080
```

Then open <http://localhost:8080>.

Overrides are available through the query string:

- Themes: <http://localhost:8080/?theme=day> or <http://localhost:8080/?theme=night> (`light` / `dark` are accepted as aliases)
- Languages: <http://localhost:8080/?lang=en>, `?lang=de`, `?lang=ar`
- Combined: <http://localhost:8080/?lang=de&theme=day>

Precedence is query parameter → saved preference → system theme (day fallback) → browser language (`en` fallback).

## Editing content

- **Copy and translations:** text is marked with `data-i18n` or `data-i18n-content` attributes in `index.html`. Add or update the matching keys in all three dictionaries in `assets/js/home.js`.
- **Theme tokens:** day tokens live in `:root`; night overrides under `html[data-theme="night"]` at the top of `assets/css/home.css`. The initial theme is applied inline in `<head>` to avoid a flash.
- **Tech tree:** each `.age` card carries `data-age` and `.chip` tags. The detail panel copy lives in the `AGES` array in `assets/js/home.js`; keep the three languages in sync.
- **Social image:** `assets/og-image.png` must stay at 1200×630 to match the Open Graph metadata.
- **CV:** `cv.html` is the print-ready source; regenerate `assets/mahmoud-mardini-cv.pdf` from it with Chrome print-to-PDF (A4) whenever the CV changes.
- **Asset cache busting:** after changing `home.css` or `home.js`, bump the `?v=` query on those files in `index.html` so Cloudflare's edge cache serves the new build.

## Deployment

The repository is configured for Cloudflare Workers static assets via `wrangler.jsonc`. With Wrangler installed and authenticated:

```powershell
npx wrangler deploy
```

The repository is also connected to Cloudflare through its Git integration: a push to `main` triggers a production deploy automatically.

Because there is no build step, the repository root is served as-is. Any other static host (Cloudflare Pages, GitHub Pages, Netlify, etc.) works the same way.
