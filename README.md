# MASAR Landing Page

A responsive, bilingual (EN/AR) landing page for **مَسار | MASAR** — a youth-led community tech initiative in Maoussa, Mascara, Algeria.

## Files

- `index.html` — page structure and all required sections
- `styles.css` — design system, layout, RTL rules and responsive breakpoints
- `script.js` — language switching, mobile menu, active navigation, form handling and scroll reveals
- `assets/masar-logo-white.svg` — white wordmark extracted from the supplied `masar l.svg`
- `robots.txt` — ready for deployment

## Run

Open `index.html` directly in a browser, or serve the folder locally:

```bash
npx serve .
```

## Notes before launch

- **Social links** in the footer are placeholders (`#`). Replace them with the official MASAR profiles.
- **Contact form** is front-end only: it validates input and shows a confirmation state. Connect it to an email service, CRM or form endpoint before going live.
- **Fonts** load from Google Fonts (`Readex Pro` + `IBM Plex Sans Arabic`) with system fallbacks. Self-host them if the site must work fully offline.
- **Language toggle** persists the visitor's choice in `localStorage` and switches `dir` between `ltr` and `rtl`.
