# Sonal Antony — portfolio & career journal

Static site (no build step). Works on GitHub Pages as-is.

## Edit content
All content lives in `js/content/`:

| File | What it controls |
|---|---|
| `site.js` | Hero headline/intro, About, Contact links |
| `journey.js` | Career timeline milestones |
| `projects.js` | Projects (each gets a page at `#/work/<slug>`) |
| `journal.js` | Field notes (each gets a page at `#/archive/<slug>`) |

Add an object to an array and it appears automatically. Each file's header comment documents the fields.
Put images in `assets/` and reference them as `assets/name.jpg`. Remove `sample: true` from an entry once it's real.

Entries marked "Sample", the `20XX` years, and the placeholder email/LinkedIn links are placeholders to replace.

## Preview locally
ES modules need http, not file://:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Structure
- `index.html` — shell, header, footer, metadata
- `css/style.css` — design tokens + all styles
- `js/components.js` — reusable view components
- `js/main.js` — hash router, nav, reveals, filters
