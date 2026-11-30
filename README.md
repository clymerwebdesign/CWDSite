# Clymer Web Design

Static marketing site for Clymer Web Design (Wilmington, NC). Plain HTML, CSS and JavaScript, no build step. Deployed on Netlify.

## Pages

| File | What it is |
| --- | --- |
| `index.html` + `landing.css` + `landing.js` | Homepage: hero typewriter, about + stats, work preview, contact |
| `work.html` + `work.css` | Full project list with screenshots (`assets/work/`) |
| `process.html` + `process.css` | How it works: four steps and what's included |
| `contact.html` + `contact.css` | Contact details, message form (FormSubmit), FAQ |
| `quote.html` + `quote.css` + `quote.js` | Guided-step quote builder; sends requests through FormSubmit |
| `styles.css` | Shared tokens, header, footer, buttons and form fields |

## Design system

- Colors: paper `#ECEAE4`, ink `#0E0E0E`, accent `#E8481C`, plus `--stone`, `--body`, `--dim`, `--light`, `--panel` in `styles.css`.
- Type: Anton (display, uppercase), Inter (body), JetBrains Mono (labels), all from Google Fonts.
- Each page wraps its content in `.page`, an inline-size container, so display type scales with `cqw` units.
- Header logo is `assets/cwd-mark-ink.png`: just the CWD letters in ink on a transparent background (`cwd-mark-paper.png` is the light version for dark backgrounds).
- Project screenshots in `assets/work/` are 1440×900 captures of each site's homepage, shown in a browser frame at 16:10 so the whole first screen is visible.

## Local preview

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

`docs/` holds the original PRD and logo source for reference. Nothing links to them.
