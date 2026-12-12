# Valeryia Biarezneva — Portfolio

Static portfolio site (HTML + CSS, no build step), migrated from Framer and deployed on Vercel.

## Pages

| URL           | File             | Content                                   |
|---------------|------------------|-------------------------------------------|
| `/`           | `index.html`     | About + list of works                     |
| `/progect_1`  | `progect_1.html` | SKINORA — AI skin care app                |
| `/progect_2`  | `progect_2.html` | MedCare — medical care app                |
| `/progect_3`  | `progect_3.html` | Lumex — dermatology superbill digitization |

URLs are kept identical to the old Framer site, so existing links keep working.

## Structure

- `assets/style.css` — all styles (Poppins from Google Fonts)
- `assets/main.js` — before/after slider and light/dark phone toggle
- `vercel.json` — clean URLs (`/progect_1` instead of `/progect_1.html`)

## Editing

Edit the text directly in the `.html` files and push to `main` — Vercel redeploys automatically.

## Images

Images are currently loaded from Framer's CDN (`framerusercontent.com`).
They can be copied into an `images/` folder in this repo later so the site no longer depends on Framer.
