# amorous.tv

Mobile-first PWA: an endless feed of short AI-generated videos with kink tags, AI characters to follow and chat with, and a paywall or unskippable ad after a number of swipes.

- `design-system/` — tokens, components, icons and logo. Open `design-system/index.html` for the live gallery.

All characters and media are AI-generated, fictional adults (18+), and labelled as AI in the UI.

## The app (mobile PWA)

Open `index.html` through any static server (`python3 -m http.server`) and use a phone or a phone-sized browser window. No build step: plain HTML, CSS and ES modules on top of `design-system/`.

- `index.html`, `css/app.css`, `js/app.js` — screens and logic. `js/data.js` — demo characters, tags, onboarding options, limits (`FREE_SWIPES`, `FREE_MESSAGES`, `AD_SECONDS`). `js/scene.js` — animated cat/dog placeholder "videos".
- `js/config.js` + `content/README.md` — real videos: upload to R2 `amourous/media/`, the Worker lists them at `/list` (fallback `content/manifest.json`).
- `wrangler.jsonc`, `worker/index.js`, `.assetsignore` — Cloudflare Workers deploy: serves the app at `/`, the design system at `/design/`, and optionally `/list` + `/v/` from an R2 binding.
- `pulse/` — prototype of an endless vertical flow with a metronome, one plain HTML file. Served at pulse.amorous.tv and `/pulse/`.
- `manifest.webmanifest`, `sw.js`, `icons/` — installable PWA (Add to Home Screen).
- `.github/workflows/pages.yml` — deploys `main` to GitHub Pages: the app at `/`, the design system gallery at `/design/`. `CNAME` = amorous.tv.

Flow: 18+ gate → welcome → name → "Do you have a specific fantasy?" → (Yes: write it) / (No: categories → what you'd like to do → how hard) → looking for matches → notifications → 3 matches (Skip / Connect) → feed.

Feed: swipe left/right for the next video, swipe up for chat and comments, double-tap to like, tap to pause, autoplay and auto-advance, kink tags you can follow, follow characters, gifts for coins. After `FREE_SWIPES` videos: Premium paywall or an unskippable ad. Recommendations are local: tag scores from onboarding, watch time, likes and follows.

Payments, ads and notifications are demo only. State is kept in `localStorage` (Profile → Reset demo clears it).
