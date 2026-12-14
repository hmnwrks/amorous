# amorous.tv

Design system for **amorous.tv**, a mobile PWA: an endless feed of short AI-generated videos with bright kink tags, AI characters you can follow and chat with, and a paywall or unskippable ad after a number of swipes.

**Look in one line:** black, minimal, big and loud — one hot-pink accent, a handful of neon sticker colours for tags, bold type, pill shapes, thin icons.

## Product rules the UI must follow

- **Everything AI is labelled.** Every AI character, video, photo and chat shows the `AIBadge`. Never hide or crop it.
- **Adults only, fictional only.** Characters are fictional adults (18+, the age is shown next to the name). No likeness of real people. No roles, tags or art that suggest minors (no "schoolgirl", "teen", school uniforms).
- **No misleading copy.** Never "real partners", "verified", "verification". The match greeting is an "AI video", not a verification.
- **No Share button** anywhere.
- UI language: English.
- Placeholder media during design: generated cats and dogs (`am-ph--cat`, `--dog`, `--cat2`, `--dog2`), never photos of people.

## Logo

The logo is a hot-pink **mask** mark plus a serif wordmark **amorous.tv** in off-white with a pink dot (Logos asset group: wordmark in light, black and pink versions, the mask alone, and the app icon — pink mask on black). Write the brand as "amorous.tv" in lowercase, or "Amorous" at the start of a sentence. See the Logo card.

## Voice

Short, warm, a little playful. Verb-first buttons in sentence case ("Find matches", "Turn on", "Watch an ad to keep scrolling"). Titles are questions or promises ("What makes you curious?", "Set your fantasy for today"). No ALL CAPS sentences — uppercase is only for micro badges (AI, NEW, TOP, AD).

## Colour

- `bg` #000 is the canvas for every screen; content floats on it. Surfaces step up `surface-1` → `surface-2` → `surface-3`.
- `pink` #FF1F7A is the one brand accent (Pure-style hot pink): primary buttons, active tab, like, unread counts, progress, focus. One primary pink button per screen.
- White label on pink only at 17px+ bold (`button` style; 3.7:1, large text). Anything smaller on pink, and all text on the other accents, is black (`on-accent`).
- Tag accents `violet`, `lime`, `cyan`, `orange`, `yellow` (+ `pink`) are for **kink tags and badges only**, never for big surfaces. A tag keeps one colour everywhere.
- Meaning: `lime` = NEW / success, `yellow` = TOP / coins / ads, `orange` = HOT, `cyan` = the AI spark, `online` = presence, `danger` = errors.
- Over video use `glass` (black 55%) + `glass-line` + backdrop blur for pills and buttons; a bottom gradient shade under any text.
- Hot gradient `pink → orange` marks a *selected* choice card. No other gradients except the intensity slider track.

## Type

One family: **Plus Jakarta Sans** (Google Fonts, 400–800). Big and bold: screen titles 28px/800, onboarding questions 34–44px/800, body 15–17px/500. Weights: 800 for titles, buttons, names, tags; 700 for labels; 500 for text.

## Space, shape, depth

- 4px grid: `space-1` 4 … `space-12` 48. Screen side margin `space-4` (16px).
- Shapes: pills for every button, chip, tag and badge (`radius-pill`); cards `radius-md` 16; big cards `radius-lg` 24; sheets and the tab bar `radius-xl` 32.
- Tap targets ≥ 44px (`size-tap`). Primary buttons 56px.
- Depth is light: `shadow-card` for floating bars, `shadow-sheet` for sheets, `shadow-glow` (pink) only on the primary button and the centre tab button.

## Iconography

Thin line icons, 24px grid, 1.75px stroke, round caps, `currentColor` (Icons asset group, also in `Amorous.icons`). 32px on the video rail, 26px in the tab bar. Filled only for an active state (liked heart, AI spark).

## Using this system

Components are plain HTML + CSS classes (prefix `am-`) in `components/bundle.css`; `components/bundle.js` defines `window.Amorous` with `icon(name, size)` and `hydrate()` (fills `<i class="am-ico" data-icon="…">` and wires the demo interactions). No framework required — the same classes work in React, Vue or plain HTML. Load tokens.css, then bundle.css. Each component's README says which classes and states to use; the FeedOverlay card shows how the pieces sit on a video.

Next steps for the product: onboarding screens, then the full app layout, built from these components.
