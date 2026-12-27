# Mahmoud Mardini — Personal Website

Personal portfolio for **Mahmoud Mardini**, a systems engineer in Essen, NRW — from bare-metal firmware and embedded Linux to edge clouds and applied AI. The site is built as **BLUEPRINT**: a technical spec-sheet layout with warm tan paper, cobalt hairlines, typographic precision, an animated OLED dot-matrix wordmark and a duotone Edge AI hero visual.

Live: <https://cv.mardini-ing.workers.dev/>

## Highlights

- **Hero title block:** the name is a custom **LED dot-matrix wordmark on a transparent OLED-style glass panel** — a hairline tinted panel (no black slab) whose glowing pixel LEDs spell MAHMOUD MARDINI. On load the columns sweep on left-to-right with a short flicker, then settle into a slow glow breathe (disabled under reduced motion). The duotone Edge AI circuit-brain visual and processor sit behind/beside the panel. Next to it, a scannable **What I know** panel lists Embedded (C/C++ · STM32 · Zephyr · SPI/I²C/USB), Hardware (KiCad · Altium · LTspice · EMC · A-SPICE), Linux (Yocto · kernel · drivers · systemd), Cloud (AWS · Kubernetes · Terraform · GitLab CI) and Edge & AI (OpenWrt · Docker · PyTorch · RAG · n8n). Fast actions: 2-page CV PDF, Calendly call and email.
- **Work:** three text-led project rows without cards, figures or filler reference codes — Volvo XC90 overhead module, embedded Linux on industrial hardware, self-hosted edge cloud & agent lab.
- **Experience:** compact three-row table (newest first) plus earlier hardware and embedded roles at Mercedes-Benz VAN, Odelo, Volvo XC90 and JDM Innovation. The full history, education and languages live in the CV.
- **About:** short pull quote, two-paragraph working philosophy and a compact focus / core-stack list.
- **Contact:** full-width cobalt band with large email link, 20-minute call booking, CV download, live Essen clock, availability, base and languages.
- **Day / night themes:** warm tan paper by day (default), graphite by night. The choice is saved in `localStorage` (`mm-theme`).
- **Trilingual:** English, German and Arabic with full RTL layout and Arabic typography (`IBM Plex Sans Arabic`). The PCB wordmark stays Latin as the name mark in every language; its screen-reader label (`full_name`) is localised. Saved in `localStorage` (`mm-lang`).
- **No build step:** plain HTML, CSS and JavaScript. Fonts come from Google Fonts; there are no runtime dependencies.
- **Accessible and responsive:** 320 → 1440 px, no horizontal overflow, visible focus states, skip link, reduced-motion support, WCAG AA contrast.

## Project structure

```text
.
├── index.html                     # BLUEPRINT one-pager, metadata, inline head bootstrap
├── cv.html                        # Clean recruiter CV view (noindex, English HTML)
├── assets/
│   ├── css/home.css               # Tokens, themes, layout, RTL, motion
│   ├── js/home.js                 # i18n dictionaries + language/theme/clock/reveals runtime
│   ├── hero-edge-ai-day.webp      # Duotone Edge AI visual — day
│   ├── hero-edge-ai-night.webp    # Duotone Edge AI visual — night
│   ├── mahmoud-mardini-cv.pdf     # Downloadable 2-page CV (German)
│   ├── favicon.svg                # MM monogram favicon
│   └── og-image.png               # 1200×630 social preview image
├── wrangler.jsonc                 # Cloudflare Workers static-assets config
├── .assetsignore                  # Repo internals + mockups kept out of deployed assets
└── README.md
```

## Local preview

Serve the repository root with any static HTTP server:

```powershell
python -m http.server 8080
```

Then open <http://localhost:8080>.

Query-string overrides:

- Theme: `?theme=day` or `?theme=night` (`light` / `dark` are accepted as aliases)
- Language: `?lang=en`, `?lang=de`, `?lang=ar`
- Combined: `?lang=ar&theme=night`

Precedence: query parameter → saved preference → default theme `day` / browser language (`en` fallback).

## Editing content

- **Copy and translations:** text is marked with `data-i18n`, `data-i18n-html`, `data-i18n-aria`, `data-i18n-title` or `data-i18n-content` attributes in `index.html`. Update the matching keys in all three dictionaries in `assets/js/home.js`.
- **Theme tokens:** day tokens live in `:root`, night overrides under `html[data-theme="night"]` at the top of `assets/css/home.css`. The inline script in `<head>` applies the theme and language before first paint to avoid flashes; meta theme colors are `#E1CEB4` (day) and `#0E1116` (night).
- **Hero visual + wordmark:** the `.hero-bg` layer sits behind `.hero-name-wrap` and swaps `hero-edge-ai-day.webp` / `hero-edge-ai-night.webp` by theme; its `background-size` / `background-position` tune how much of the processor shows beside/behind the glass panel (mirrored for RTL, with breakpoint tweaks). The wordmark is an inline SVG inside `<h1 id="hero-title">`: a hairline `.oled-panel`, a 41×16 dot-matrix grid with unlit pads from the `#led-grid` pattern, and lit LEDs as `.led-col` / `.led` circles in the theme cobalt. Glow uses `--led-glow`; the `led-on` / `led-breathe` animations are disabled under `prefers-reduced-motion` and hidden in print. The screen-reader name comes from `full_name` in the dictionaries.
- **Anchors:** `#work`, `#experience`, `#about`, `#contact`; skip link targets `#top` (`<main id="top" tabindex="-1">`).
- **Social image:** `assets/og-image.png` must stay at 1200×630 to match the Open Graph metadata.
- **CV:** `assets/mahmoud-mardini-cv.pdf` is the 2-page German CV. When it changes, update `hero_fineprint` in all three dictionaries and the static fallback in `index.html`. `cv.html` stays as a noindex English HTML CV view.
- **Cache busting:** after changing `home.css`, `home.js`, `og-image.png` or the favicon, bump the `?v=` query in `index.html` (CSS/JS links and the `og:image` / `twitter:image` URLs) so Cloudflare's edge serves the new build.

## Credits

- **Hero visual:** “Artificial Neural Network with Chip” by **mikemacmarketing** (Flickr), licensed [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), via Wikimedia Commons. The attribution is shown in the site footer. If the image is replaced, update the footer credit (`footer_credit` in `assets/js/home.js`).
- **Fonts:** Space Grotesk, IBM Plex Sans, IBM Plex Mono and IBM Plex Sans Arabic, served via Google Fonts (SIL Open Font License).

## Deployment

The repository is configured for Cloudflare Workers static assets via `wrangler.jsonc`. With Wrangler installed and authenticated:

```powershell
npx wrangler deploy
```

The repository is also connected to Cloudflare through its Git integration: a push to `main` triggers a production deploy automatically.

Because there is no build step, the repository root is served as-is; `mockups/` is both gitignored and listed in `.assetsignore` so it is never deployed.
