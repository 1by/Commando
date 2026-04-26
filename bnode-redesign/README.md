# bnode-redesign

A concept mockup of a refreshed homepage for [bnode.com](https://bnode.com).
Not affiliated with Bnode SA/NV — built as a design exercise.

## What's here

- `index.html` — single-page mockup (hero, what-we-do, business units, impact, investors, careers, footer)
- `assets/css/styles.css` — design tokens, layout, dark-mode support
- `assets/js/main.js` — small progressive-enhancement script (sticky-header state, mobile nav)

## Goals of the redesign

- **Clarity**: lead with one sentence about what the company does, not a carousel
- **Performance**: zero frameworks, system-font stack, single CSS file (~7 KB)
- **Accessibility**: skip link, semantic landmarks, focus styles, reduced-motion + dark-mode media queries
- **Scannability**: clear three-up sections for "what we do" and the three business units
- **Trust signals**: at-a-glance network stats and concrete impact numbers near the top

## Run it

Just open `index.html` in a browser, or:

```sh
python3 -m http.server 8000
```

then visit http://localhost:8000.
