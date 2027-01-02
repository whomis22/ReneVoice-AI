# Newspaper draft

Draft homepage in a broadsheet style, inspired by thefold.news. Original code. Not live.

- `index.html`: the whole page in one file. Open it in a browser.
- `src/`: the parts. Prices and text are in `data.js` and `body.html`, press and fold in `press.js`, pictures in `halftone.js`, scrolling in `main.js`.
- Rebuild: `python3 styles/newspaper/src/build.py`

Before going live: set `draft:false` in `data.js`, remove the `noindex` tag in `build.py`, and make this the root `index.html`.

Fonts are open licence (SIL OFL): Instrument Serif, Newsreader, Hanken Grotesk. Smooth scrolling is Lenis (MIT).
