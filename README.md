# Mahmoud Mardini — Personal Website

Personal portfolio for **Mahmoud Mardini**, a systems engineer in Essen, NRW — from bare-metal firmware and embedded Linux to edge clouds and applied AI. The site is built as **BLUEPRINT**: a technical spec-sheet layout with warm tan paper, cobalt hairlines, bold editorial typography and a duotone Edge AI hero visual.

Live: <https://cv.mardini-ing.workers.dev/>

## Highlights

- **Hero title block:** an oversized typographic name (Space Grotesk in ink, no trailing period) layered over the duotone Edge AI circuit-brain visual, with the processor clearly visible beside/behind the name. On load the two name lines rise in with a subtle staggered fade (disabled under reduced motion). Next to it, a scannable **What I know** panel lists Embedded (C/C++ · STM32 · Zephyr · SPI/I²C/USB), Hardware (KiCad · Altium · LTspice · EMC · A-SPICE), Linux (Yocto · kernel · drivers · systemd), Cloud (AWS · Kubernetes · Terraform · GitLab CI) and Edge & AI (OpenWrt · Docker · PyTorch · RAG · n8n). Fast actions: 2-page CV PDF, Calendly call and email.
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
├── systems/                       # Mardini Systems — German freelance site (/systems/)
│   ├── index.html                 # Services, pricing, references, process, about, contact
│   ├── impressum.html             # Impressum (add full street address + VAT ID before launch)
│   ├── datenschutz.html           # Privacy policy (self-hosted fonts, no tracking)
│   ├── css/style.css              # Shared styles + self-hosted @font-face
│   └── assets/                    # Fonts, OG image, favicon, hero visual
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
- **Theme tokens:** day tokens live in `:root`, night overrides under `html[data-theme="night"]` at the top of `assets/css/home.css`. The inline script in `<head>` applies the theme and language before first paint to avoid flashes; meta theme colors are `#E1CEB4` (day) and `#15110D` (night, warm graphite).
- **Hero visual + name:** the `.hero-bg` layer sits behind `.hero-name-wrap` and swaps `hero-edge-ai-day.webp` / `hero-edge-ai-night.webp` by theme; its insets, `background-size` and `background-position` tune how much of the processor shows beside/behind the name (mirrored for RTL and retuned on mobile). The name is plain `<h1 id="hero-title">` text with `first_name` / `last_name` dictionary keys and `.line` spans for the staggered `hero-line` entrance animation (disabled under `prefers-reduced-motion` and in print).
- **Anchors:** `#work`, `#experience`, `#about`, `#contact`; skip link targets `#top` (`<main id="top" tabindex="-1">`).
- **Social image:** `assets/og-image.png` must stay at 1200×630 to match the Open Graph metadata.
- **CV:** `assets/mahmoud-mardini-cv.pdf` is the 2-page German CV. When it changes, update `hero_fineprint` in all three dictionaries and the static fallback in `index.html`. `cv.html` stays as a noindex English HTML CV view.
- **Cache busting:** after changing `home.css`, `home.js`, `og-image.png` or the favicon, bump the `?v=` query in `index.html` (CSS/JS links and the `og:image` / `twitter:image` URLs) so Cloudflare's edge serves the new build.

## Mardini Systems — freelance site

The German B2B site for **Mardini Systems** (Embedded Linux & Hardware Design) lives under `/systems/` on the same domain: <https://cv.mardini-ing.workers.dev/systems/>. It is linked from the main navigation as **Freelance**, and its own header has a **← Portfolio** link back to the personal site (footer link remains). It is self-contained (own CSS, self-hosted fonts, hero image, favicon, OG image) with no external requests, no cookies and no tracking.

- **Sections:** Hero, Leistungen (Embedded Linux / Hardware Design), Preise (Design Review 750 €, Bring-up Sprint (1 Woche) ab 2.900 €, Betreuung 3.600 €/Monat für 8 Tage statt 4.800 € = 25 % Paketrabatt; Kombi-Rabatt Review + Sprint ab 3.400 € statt 3.650 €; 5 % Vorauszahlungsrabatt auf Review/Sprint; Stundensatz 75 €, Tagessatz 600 €; die ersten 3 Erstgespräche kostenlos), Referenzen, Ablauf, Über mich, Kontakt.
- **Theme:** day/night toggle in the header (`systems/js/theme.js`), sharing the `mm-theme` key and `?theme=day|night` override with the portfolio; night uses the warm espresso palette (`#15110D`) with light cobalt accents.
- **Legal:** `systems/impressum.html` and `systems/datenschutz.html`. Before promoting the site, replace the bracketed placeholders in both pages with the full street address, postal code and VAT ID (if applicable), and adjust the “zzgl. 19 % MwSt.” note if small-business VAT rules apply.
- **Preise:** all prices are stored directly in `systems/index.html` (section `#preise`); update them there.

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
