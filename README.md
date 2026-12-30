# Aiman — Social Media Content Design Portfolio

Live site: **https://aimansocial.github.io/portfolio/**

Vanilla HTML, CSS, and JavaScript portfolio for **Aiman**, a beginner freelance Instagram and Facebook content designer based in Bangladesh, open to starter projects for fashion and beauty brands.

## Structure

- `index.html` — Semantic 10-section page with Open Graph, Twitter Card, and JSON-LD structured data
- `styles.css` — Lilac (`#DAA9E1`) and charcoal (`#171111`) Swiss editorial styling, responsive at 360px, 390px, and 1366px
- `data.js` — Single source of truth for all designs, concept projects, 7-day calendar, caption lab, workflow, starter packages, tools, about copy, and FAQs
- `app.js` — Gallery filtering, tap-to-enlarge uncropped lightbox, mobile menu, and future multi-slide carousel support
- `webhook.js` — Contact form submission via Activepieces webhook with honeypot spam check and direct email fallback (`aimansmmanager@gmail.com`)
- `src/assets/work/` — WebP portfolio designs (never cropped)
- `src/assets/brand/` — Header logo (`aiman-logo.webp`) and Open Graph preview (`og-preview.jpg`)
- `favicon.png`, `apple-touch-icon.png` — Browser and mobile icons from the `Aiman.` logo

## Updating Content Later

- **Add inner slides to a carousel:** Upload the extra `.webp` files into `src/assets/work/` and add their paths to that item's `slides: [...]` array in `data.js`. The lightbox automatically enables Previous/Next controls when more than one slide is listed.
- **Label an AI-generated image:** Set `aiGenerated: true` on any work item in `data.js` to display an `AI-generated image` badge on the card and in the lightbox.
- **Add new designs:** Convert the image to `.webp`, drop it into `src/assets/work/`, and add an entry in `data.js`. Any empty filter category hides automatically.
