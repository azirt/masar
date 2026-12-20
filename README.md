# MASAR — Youth Community Initiative

Bilingual (English / Arabic) static website for **مَسار | MASAR**, a youth community initiative in Maoussa, Mascara, Algeria.

> **Small Beginnings. Wider Impact.**

Live site: <https://masar-dz.vercel.app/>

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Home: hero, about MASAR, our initiatives, areas of work, FAQ preview, contact prompt |
| `about.html` | About MASAR: vision, mission, philosophy and values |
| `what-we-do.html` | The four areas of work in detail |
| `initiatives.html` | Initiatives and projects; only confirmed, real initiatives are listed (currently in a wait state until documented) |
| `get-involved.html` | Ways to take part: volunteer, suggest an initiative, collaborate, support, share skills |
| `contact.html` | Contact form with path-specific fields and FAQ |
| `faq.html` | Frequently asked questions |
| `privacy.html` | Privacy policy |
| `terms.html` | Terms of use |
| `404.html` | Bilingual not-found page |
| `links.html` | Official links page (Arabic, standalone) |



## Shared files

| File | Purpose |
| --- | --- |
| `styles.css` | Design system, layout, RTL rules and responsive breakpoints |
| `script.js` | Language dictionaries (EN/AR), language switching, navigation, mobile drawer, reveals, FAQ accordion, contact form and Formspree submission |
| `config.js` | Contact form endpoint, site URL, email, WhatsApp and social links |
| `privacy.js` | Bilingual rendering for the privacy page |
| `404.js` | Bilingual rendering and path handling for the not-found page |
| `fonts.css` | Self-hosted `@font-face` declarations |
| `assets/fonts/` | Readex Pro + IBM Plex Sans Arabic woff2 subsets (SIL OFL) |
| `assets/masar-logo-white.svg` / `-blue.svg` / `-ink.svg` / `.svg` | Wordmark variants and tile lockup |
| `assets/favicon.svg`, `assets/apple-touch-icon.png` | Icons |
| `assets/og-image.png` | 1200×630 social sharing image |
| `assets/social-source.html` | Local `noindex` source layout used to regenerate the social image (excluded from deploy via `.vercelignore`) |
| `assets/vendor/morphicons/` | Locally vendored `morphicons/dom` v2.0.2 (MIT) used to morph the mobile menu icon (☰ ↔ ✕); see its `LICENSE` |
| `site.webmanifest` | PWA metadata and icons |
| `sitemap.xml`, `robots.txt`, `.nojekyll` | Search engine support and legacy GitHub Pages flag |
| `vercel.json` | Vercel response headers: CSP and security headers, asset caching |

## Run

Open `index.html` directly in a browser, or serve the folder locally:

```bash
npx serve .
```

The site has no build step and no runtime dependencies.

## Configure

Edit `config.js`:

- **`formEndpoint`** — Formspree endpoint (`maejwoze` is configured). If empty, the form shows a friendly "not connected" notice instead of pretending to send.
- **`siteUrl`** — currently `https://masar-dz.vercel.app/`. Keep canonical/OG URLs, `sitemap.xml` and `robots.txt` in sync if the domain changes.
- **`email`** — public contact email shown on the site.
- **`whatsappNumber`** and **`whatsappMessage`** — the WhatsApp button stays hidden until a valid number (8+ digits) is set.
- **`social`** — Instagram, Facebook and TikTok URLs; empty values hide the icon.

## Contact form

The form supports six paths — volunteer, initiative, collaborate, support, skills and general question:

- **Initiative** → idea title and target audience
- **Volunteer / Skills** → skills and availability
- **Collaborate / Support** → organization (optional) and type of collaboration or support
- **General** → message only

Hidden path fields are disabled, so they are never validated or submitted. On submit the form posts to Formspree via `fetch` with `_subject`, `_replyto`, `_language`, `_page` metadata and a honeypot field. Success, loading and error states are translated.

## Language and accessibility

- The EN/AR toggle on the home page persists in `localStorage` and switches `dir` between `ltr` and `rtl`. First-time visitors get Arabic when their browser language is Arabic; an inline script applies the saved language before paint.
- `?lang=ar` / `?lang=en` opens a page directly in that language and remembers it.
- All visible strings live in the two dictionaries in `script.js` via `data-i18n` (the privacy page uses `data-en` / `data-ar`).
- The mobile header menu opens a side drawer with overlay, focus trapping, Escape-to-close and scroll lock; its icon morphs between menu and close.
- `prefers-reduced-motion` disables transitions, scroll reveals and icon morph animation.

## Deploy (Vercel)

The official site is served from `https://masar-dz.vercel.app/`:

1. Push `main` to `origin`; Vercel serves the repository root as a static site.
2. `vercel.json` adds the security headers (CSP, `nosniff`, frame and referrer policies) and a 7-day cache for `/assets/*`.
3. `.vercelignore` keeps local-only files such as `assets/social-source.html` out of the deployment.

Canonical URLs, Open Graph, `sitemap.xml`, `robots.txt` and `config.js` all use this Vercel domain. `.nojekyll` is kept only for the legacy GitHub Pages mirror, which is not canonical. If a custom domain is added, update the URL in `config.js`, the canonical/OG tags, `sitemap.xml` and `robots.txt`.

## Fonts

Fonts are self-hosted — no request is made to Google Fonts. `fonts.css` declares the Arabic and Latin subsets with `font-display: swap`; the main files are preloaded in the main pages. Both families are licensed under the SIL Open Font License.

## SEO and social

- Canonical URLs, Open Graph and Twitter Card metadata, with language-aware title/description/OG updates in `script.js`.
- `hreflang` alternates (`en`, `ar`, `x-default`) and `?lang=` links for sharing.
- `NGO` JSON-LD structured data in `index.html`.
- `favicon.svg`, `apple-touch-icon.png`, `site.webmanifest`, `sitemap.xml` and `robots.txt`.
- `404.html` sends `noindex, follow`.

## Privacy

`privacy.html` explains what the contact form collects, why, how long it is kept, who processes it and how to exercise data rights. It is linked from the form, FAQ and footer, and included in the sitemap.

## Editing content

- **Most page copy** — edit the matching `en` / `ar` keys in `script.js`, mirroring the markup in each page.
- **Privacy page** — uses `data-en` / `data-ar` attributes directly in `privacy.html`.
- **Initiatives** — only add confirmed, real initiatives; do not invent projects, dates or partners.
- **Navigation / footer** — shared markup is duplicated across pages; update all pages together.

## Credits

- **morphicons** v2.0.2 (MIT) — © Guillermo, vendored in `assets/vendor/morphicons/`.
- **Readex Pro** and **IBM Plex Sans Arabic** — SIL Open Font License.
