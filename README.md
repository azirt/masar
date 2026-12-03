# MASAR Landing Page

A responsive, bilingual (EN/AR) site for **مَسار | MASAR** — a youth-led community tech initiative in Maoussa, Mascara, Algeria.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Landing page: hero, pillars, impact, ecosystem, programs, FAQ, contact |
| `privacy.html` | Standalone bilingual privacy policy |
| `styles.css` | Design system, layout, RTL rules and responsive breakpoints |
| `script.js` | Language switching, mobile menu, active navigation, conditional form, Formspree submission, scroll reveals |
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
- **`siteUrl`** — the public URL, used in deployment notes. Also update the canonical/OG URLs in `index.html` and `privacy.html`, the `sitemap.xml` locations and `robots.txt`.
- **`whatsappNumber`** — country code + number, digits only (for example `213551234567`). The floating WhatsApp button stays hidden until a valid number (8+ digits) is set.
- **`whatsappMessage`** — prefilled message per language.
- **`social`** — official Instagram, Facebook, LinkedIn and X URLs. Links without a URL are hidden automatically.

> **Launch warning:** the committed `config.js` still contains placeholder contact details (`213000000000` and `masar.maoussa` handles) and `masar.example` is used as the domain. Replace all of them before publishing.

Replace the placeholder domain `https://masar.example/` everywhere before going live:

```text
index.html, privacy.html, sitemap.xml, robots.txt, config.js
```

## Contact form

The form supports four paths with conditional fields:

- **Course** → course and age group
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

The EN/AR toggle persists the choice in `localStorage` and switches `dir` between `ltr` and `rtl`. All visible strings live in the two dictionaries in `script.js`; the privacy page uses `data-en` / `data-ar` attributes.

## Editing content

- **Programs/events** — edit dates, titles, places and times in the `#events` section of `index.html` and the matching `events.*` keys in `script.js`. “Register” buttons preselect the relevant form path.
- **FAQ** — answers are edited in both language dictionaries (`faq.*` keys), mirroring the markup in `index.html`.
- **Social channels** — edit `config.js`; empty URLs hide the corresponding icon.
