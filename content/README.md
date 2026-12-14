# Content

Until real videos are connected, the feed shows animated cat/dog placeholders. With videos connected, the feed plays them in random order (no repeats until every video was shown; recommendations pick among the next few by tag score).

## Videos from a public R2 bucket

1. Cloudflare → R2 → your bucket → Settings → **Public Development URL** (r2.dev) → Allow. Copy the URL (`https://pub-….r2.dev`).
2. Same page → **CORS Policy** → Add, paste:
   ```json
   [{ "AllowedOrigins": ["*"], "AllowedMethods": ["GET", "HEAD"], "AllowedHeaders": ["*"] }]
   ```
3. On your computer, keep a copy of the folder `Медиа` with the videos and run
   `python3 tools/make-manifest.py /path/to/Медиа` — it writes `Медиа/manifest.json`.
   Upload `manifest.json` into the bucket folder `Медиа/` together with the videos.
   Re-run and re-upload it whenever you add or remove videos.
4. Set `MEDIA.base` in `js/config.js` to `https://pub-….r2.dev/Медиа`.

Videos: vertical 9:16 `.mp4` (H.264 + AAC) works on every phone; keep each under ~15 MB. A picture with the same name (`clip.mp4` + `clip.jpg`) becomes its cover.

Optional naming to set character and tags: `luna__Teasing+Lingerie__01.mp4` (character id from `js/data.js`: `luna`, `ginger`, `shadow`, `biscuit`, `tofu`, `bagel`; tags from `TAGS`). Otherwise a character is picked from the file name and its tags are used.

Every video must be AI-generated and show fictional adults only (18+); the app shows the AI badge on all of them.

## Other sources

- `MEDIA.list = '/list'` works when the site runs on the Cloudflare Worker (`worker/index.js`) with an R2 binding `MEDIA` in `wrangler.jsonc` — then no manifest or public bucket is needed.
- `content/manifest.json` in this repo is the local fallback list (same format).
