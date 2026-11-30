# Clymer Web Design

Static marketing site for Clymer Web Design (Wilmington, NC). Plain HTML, CSS and JavaScript, no build step. Deployed on Netlify.

## Pages

| File | What it is |
| --- | --- |
| `index.html` + `landing.css` + `landing.js` | Homepage: hero typewriter, marquee, about, selected work, process, contact |
| `contact.html` + `contact.css` | Contact details, message form (FormSubmit), FAQ |
| `quote.html` + `quote.css` + `quote.js` | Quote builder with guided and chat flows; sends requests through FormSubmit |
| `styles.css` | Shared tokens, header, footer, buttons and form fields |
| `site.js` | Live Wilmington clock in the header |

## Design system

- Colors: paper `#ECEAE4`, ink `#0E0E0E`, accent `#E8481C`, plus `--stone`, `--body`, `--dim`, `--light`, `--panel` in `styles.css`.
- Type: Anton (display, uppercase), Inter (body), JetBrains Mono (labels), all from Google Fonts.
- Each page wraps its content in `.page`, an inline-size container, so display type scales with `cqw` units.
- The CWD badge (`assets/cwd-icon-navy.png`) is shown in ink using `filter: brightness(0)`; the white logo is used on dark panels.

## Local preview

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

`docs/` holds the original PRD and logo source for reference. Nothing links to them.
