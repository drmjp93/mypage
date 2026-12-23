# mypage — project notes

Static site (GitHub Pages, CNAME drmjp93.in). No build step.

## Structure
- `assets/theme.css` — shared design system ("Clinical Editorial"): tokens, homepage, telemedicine & pay page styles, Hindi/Gujarati tuning, print, reduced-motion.
- `assets/qr-fallback.js` + `assets/qrcode.min.js` (qrcode-generator 1.4.4, MIT) — if `qr.jpg` fails to load, the UPI QR is drawn in the browser with the selected amount; library loads only on failure.
- `assets/motion.js` — visual-only motion layer (reveal, split headings, scroll progress, timeline fill, parallax, magnetic buttons). No business logic.
- Pages (EN at root, `hi/`, `gu/`): `index.html`, `telemedicine.html`, `pay.html`. Each page keeps its own functional inline JS (stats counter from `stats.json`, accordions, UPI/QR, Google Form, LDL iframe, visitor counter).
- Fonts (Google Fonts): DM Serif Display, Plus Jakarta Sans, Geist Mono; + Noto Serif Devanagari/Hind (hi), Noto Serif Gujarati/Hind Vadodara (gu).
- `notused-*.html`, `xindex.html` — old/unused; not linked (hi/gu xindex removed Dec 2026).
- `notused-index-pre-revamp-bk.html` — local backup only, excluded via `.gitignore`.

## Decisions (Dec 2026)
- One shared stylesheet for all 9 pages; page-specific body classes `sub page-tele` / `sub page-pay`.
- All element IDs used by scripts were kept unchanged.
- Gujarati homepage: Specialties section added (translated from Hindi) — needs owner review.

## Open items
- iPhone pay page shows only WhatsApp Pay (kept by choice).
- Amount box accepts any amount (kept by choice).
- Hospital logo images referenced in Experience don't exist (hidden via onerror).
