# Mahmoud Mardini — Personal Website

Personal portfolio for **Mahmoud Mardini**, a systems engineer in Essen, NRW — from bare-metal firmware and embedded Linux to edge clouds and production AI agents. The site is built as **Signal Path**: a strength console, three outcome-first strength cards, the full toolkit and a compact CV-order timeline.

Live: <https://cv.mardini-ing.workers.dev/>

## Highlights

- **Hero strength console:** five channels (Hardware, Firmware, Embedded Linux, Cloud, Edge & applied AI), each with signal bars, a capability line, tools and a proof tag. Every row jumps to the matching strength card; footer stats read 5+ years, 07 roles, EN·DE·AR.
- **Path:** three outcome-first strength cards with proof links to the matching case study and role, the full toolkit (6 groups, 45 tools & methods) and a compact four-chapter timeline (2021–2026, 7 roles) in CV order.
- **Work:** three case studies — Volvo XC90 overhead module, embedded Linux on industrial hardware, self-hosted edge cloud & agent lab — each with a diagram and key facts.
- **Experience:** all seven roles newest first with anchors (`#role-1` … `#role-7`), education and languages; each role links back to its timeline chapter (`#act-1` … `#act-4`).
- **Recruiter fast lane:** the downloadable **2-page CV PDF** (German) is the primary hero action, followed by booking a call and email.
- **Day and night themes:** warm paper by day, dark field paper by night. The theme follows the system preference on first visit, can be toggled, and is remembered in `localStorage` (`mm-theme`).
- **Trilingual UI:** English, German and Arabic with full RTL layout, Arabic typography and mirrored compositions. The language is remembered in `localStorage` (`mm-lang`).
- **No build step:** plain HTML, CSS and JavaScript. Fonts are loaded from Google Fonts; there are no runtime dependencies.
- **Responsive:** 320 → 1440 px, single-column cards on phones, native `<dialog>` mobile menu, no horizontal overflow.

## Project structure

```text
.
├── index.html                 # Signal Path one-pager, metadata, inline head bootstrap
├── cv.html                    # Clean recruiter CV view (noindex, English HTML)
├── assets/
│   ├── css/home.css           # Design system, day/night themes, layout, motion, RTL
│   ├── js/home.js             # i18n runtime, theme/language switching, mobile menu, scroll spy
│   ├── mahmoud-mardini-cv.pdf # Downloadable 2-page CV (German)
│   ├── favicon.svg            # MM monogram favicon
│   └── og-image.png           # 1200×630 social preview image
├── wrangler.jsonc             # Cloudflare Workers static-assets config
├── .assetsignore              # Repo internals + mockups kept out of the deployed assets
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

- **Copy and translations:** text is marked with `data-i18n`, `data-i18n-content` or `data-i18n-aria` attributes in `index.html`. Add or update the matching keys in all three dictionaries in `assets/js/home.js`.
- **Theme tokens:** day tokens live in `:root`; night overrides under `html[data-theme="night"]` at the top of `assets/css/home.css`. The initial theme and `theme-color` meta are applied inline in `<head>` to avoid a flash.
- **Anchors:** cards `#strength-1..3`, case studies `#case-1..3`, timeline chapters `#act-1..4` and roles `#role-1..7`. Header offset is handled globally by `scroll-padding-top`.
- **Social image:** `assets/og-image.png` must stay at 1200×630 to match the Open Graph metadata.
- **CV:** `assets/mahmoud-mardini-cv.pdf` is the 2-page German CV. When it changes, update `cv_note` in all three dictionaries in `assets/js/home.js` and the static fallback in `index.html`. `cv.html` stays as a noindex English HTML CV view.
- **Asset cache busting:** after changing `home.css`, `home.js`, the favicon or `og-image.png`, bump the `?v=` query on those files in `index.html` (and the `og:image` / `twitter:image` URLs) so Cloudflare's edge cache serves the new build.

## Deployment

The repository is configured for Cloudflare Workers static assets via `wrangler.jsonc`. With Wrangler installed and authenticated:

```powershell
npx wrangler deploy
```

The repository is also connected to Cloudflare through its Git integration: a push to `main` triggers a production deploy automatically.

Because there is no build step, the repository root is served as-is; `mockups/` is both gitignored and listed in `.assetsignore` so it is never deployed.
