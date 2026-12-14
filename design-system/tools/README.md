# tools

Generator for the design system. Edit the sources here, then run `python3 tools/build.py` from anywhere; it rewrites `tokens.json`, `tokens.css`, `components/`, `assets/icons/` and `index.html` one level up.

- `tokens.py` — colours, type, spacing, radius, shadow, size tokens.
- `base.css` — every component class (prefix `am-`), compiled into `components/bundle.css` after a zero-specificity token fallback.
- `bundle_tpl.js` — `window.Amorous` (`icon()`, `hydrate()`), compiled into `components/bundle.js` with the icon paths.
- `icons.py` — the 28 line icons (24px, 1.75 stroke).
- `previews.py` — preview markup and README for each component.
- `cover.html` — the cover card of the published design-system page.
- `wordmark.py` — outlines the wordmark and app icon from Plus Jakarta Sans ExtraBold (needs `pip install fonttools` and the font TTF; see the path at the top). Writes into the folder passed as the first argument.
