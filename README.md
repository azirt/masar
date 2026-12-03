# MASAR Landing Page

A responsive, bilingual (EN/AR) site for **مَسار | MASAR** — a youth-led community tech initiative in Maoussa, Mascara, Algeria.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Landing page: hero, pillars, audiences, FAQ, contact |
| `privacy.html` | Standalone bilingual privacy policy |
| `styles.css` | Design system, layout, RTL rules and responsive breakpoints |
| `script.js` | Language switching, discovery rail/side drawer, active navigation, conditional form, Formspree submission, scroll reveals |
| `privacy.js` | Language toggle for the privacy page |
| `config.js` | Contact form endpoint, site URL, WhatsApp and social links |
| `fonts.css` | Self-hosted `@font-face` declarations |
| `assets/fonts/` | Readex Pro + IBM Plex Sans Arabic woff2 subsets (SIL OFL) |
| `assets/masar-logo-white.svg` | White wordmark |
| `assets/favicon.svg` | Scalable favicon |
| `assets/apple-touch-icon.png` | 180×180 touch icon |
| `assets/og-image.png` | 1200×630 social sharing image |
| `site.webmanifest` | PWA metadata and icons |
| `sitemap.xml` | Sitemap for search engines |
| `robots.txt` | Crawler rules + sitemap reference |

## Run

Open `index.html` directly in a browser, or serve the folder locally:

```bash
npx serve .
```

The site has no build step and no runtime dependencies.

## Configure before launch

Edit `config.js`:

- **`formEndpoint`** — create a free form at [Formspree](https://formspree.io), copy the endpoint (for example `https://formspree.io/f/abcdwxyz`) and paste it here. Until this is set, the form shows a friendly “not connected” notice instead of pretending to send.
- **`siteUrl`** — the public URL. It is currently set to the GitHub Pages address `https://azirt.github.io/masar/`; the canonical/OG URLs in `index.html` and `privacy.html`, the `sitemap.xml` locations and `robots.txt` use the same address. Change all of them together if a custom domain is added.
- **`whatsappNumber`** — country code + number, digits only (for example `213551234567`). The floating WhatsApp button stays hidden until a valid number (8+ digits) is set.
- **`whatsappMessage`** — prefilled message per language.
- **`social`** — official Instagram, Facebook, LinkedIn and X URLs. Links without a URL are hidden automatically.

> **Launch warning:** the Formspree endpoint is still empty, so the form shows an honest “not connected” notice instead of pretending to send. The WhatsApp button and social icons are also hidden until official values are added.

## Deploy (GitHub Pages)

This repository already points at `https://azirt.github.io/masar/`. To publish:

1. Push `main` to `origin`.
2. In the repository, open **Settings → Pages** and set **Source** to **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Wait for the Pages build, then open `https://azirt.github.io/masar/`.

`.nojekyll` is included so GitHub Pages serves the static files directly. If you later add a custom domain, update the URL in the five places listed under `siteUrl` above and add a `CNAME` file.

## Contact form

The form supports three paths with conditional fields:

- **Initiative** → idea title and target audience
- **Team** → skills and availability
- **Partnership** → organization and partnership type

Hidden path fields are disabled, so they are never validated or submitted. On submit the form posts to Formspree via `fetch`, with `_subject`, `_replyto`, `_language`, `_page` metadata and a honeypot field. Success, loading and error states are translated. Configure `formEndpoint` to enable sending.

## Fonts

Fonts are self-hosted — the site makes no request to Google Fonts. `fonts.css` declares the Arabic and Latin subsets with `font-display: swap`; the two most-used files are preloaded in `index.html`. Both families are licensed under the SIL Open Font License.

## SEO and social

- Canonical URLs, Open Graph and Twitter Card metadata, with language-aware title/description/OG updates in `script.js`.
- `NGO` JSON-LD structured data in `index.html`.
- `favicon.svg`, `apple-touch-icon.png`, `site.webmanifest`, `sitemap.xml` and `robots.txt`.
- Social preview image: `assets/og-image.png` (1200×630). `assets/social-source.html` is the unlinked, `noindex` source layout used to regenerate it.

## Privacy

`privacy.html` explains what the contact form collects, why, how long it is kept, who processes it and how to exercise data rights. It is linked from the form note, the FAQ and the footer, and is included in the sitemap.

## Language

The EN/AR toggle persists the choice in `localStorage` and switches `dir` between `ltr` and `rtl`. A first-time visitor sees Arabic automatically when their browser language is Arabic; an early inline script applies the saved language before paint. All visible strings live in the two dictionaries in `script.js`; the privacy page uses `data-en` / `data-ar` attributes.

## Discovery navigation

On large screens a slim fixed rail on the side of the page links to each section and highlights the current one. Below 920px the header menu opens a full-height side drawer with an overlay, focus trapping, Escape-to-close and scroll lock.

## Editing content

- **FAQ** — answers are edited in both language dictionaries (`faq.*` keys), mirroring the markup in `index.html`.
- **Social channels** — edit `config.js`; empty URLs hide the corresponding icon.
