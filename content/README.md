# Videos

Videos live in the public R2 bucket `amourous`, folder `media/`.

**To add a video, just upload it to `media/` in R2.** The site reads the folder through the Worker's `/list`
(R2 binding `MEDIA` in `wrangler.jsonc`) and picks it up within about a minute. A `.jpg`/`.png`/`.webp` with the
same name is used as the poster.

- Playback uses the public URL in `js/config.js` (`MEDIA.base`, r2.dev).
- `content/manifest.json` is only a fallback list, used if `/list` is empty or fails.
  `python3 tools/make-manifest.py <folder>` can regenerate it from a local copy.
- All videos must be AI-generated, show only fictional adults, and carry no likeness of real people.
