# Three homepage styles

Three animated versions of the ReneVoice AI homepage to choose from. Each is a single HTML file that works on its own.

| File | Style |
|---|---|
| `studio.html` | Dark and cinematic. Big type, a 3D stack of example sites that flattens as you scroll, a pinned sideways showcase, and a quote that lights up word by word. |
| `bright.html` | Bright and playful. A browser that "builds" a new example site every few seconds, animated service tiles, and a laptop/phone switcher for the examples. |
| `calm.html` | Calm and premium. Serif headings, a hero preview that widens to full screen, a draggable before/after slider and stacking example cards. |

The shared content (prices, services, FAQ, form, CONFIG) lives in `src/core.js`. Edit `src/*.html` or `src/core.js`, then run `python3 styles/build.py` to rebuild the three pages. The example sites load from `../portfolio/`.

Once a style is picked, it becomes the main `index.html`.
