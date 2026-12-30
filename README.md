# Aiman | Portfolio

Live site: [https://aimansocial.github.io/portfolio/](https://aimansocial.github.io/portfolio/)

Static editorial portfolio for Aiman, an organic Instagram and Facebook social media manager working with fashion, beauty, and lifestyle brands.

## Sections

- **Index (`#home`)**: Hero overview, organic portfolio metrics, filterable campaign showcase (Mosaic, Grid, and Strip views), approach, and services.
- **Work (`#work`)**: Full brand ledger across active retainers and archive accounts with live hover previews and sorting.
- **Formats (`#formats`)**: Repeatable Reels, Carousel, Story, and Facebook format gallery with lightbox inspection and hook blueprints.
- **Case Studies (`#case/<slug>`)**: Detailed campaign breakdowns with editorial layouts, copy specimens, colour swatches, and organic outcomes.
- **About (`#about`)**: Studio overview, operating principles, interactive monogram grid, and milestones.
- **Contact (`#contact`)**: Interactive retainer brief form with currency switcher, timezone desk clocks, and FAQ.
- **Owner Studio (`#edit`)**: Local content and media editor.

## Project Structure

```text
.
├── index.html          # Main entry point and modal/navigation shell
├── styles.css          # Swiss editorial styles and responsive layout rules
├── data.js             # Portfolio copy, case studies, formats, and FAQ data
├── app.js              # Hash router, FLIP layout animations, lightbox, and views
├── plates.js           # Procedural canvas art direction plates
├── media_override.js   # Local image override layer for campaign plates
├── editor.js           # Private Owner Studio editor
├── webhook.js          # Contact brief submission hook
└── src/assets/images/  # Campaign and studio photography
```

## Local Preview

Because the site is built with vanilla HTML, CSS, and JavaScript, you can preview it locally with any static file server:

```bash
# Python
python3 -m http.server 8000

# or Node
npx serve .
```

Then open `http://localhost:8000` in your browser.

## Deployment

Deployed via GitHub Pages directly from the `main` branch.

## License

Released under the [MIT License](LICENSE).
