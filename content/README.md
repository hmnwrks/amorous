# Content

Until real videos are connected, the feed shows animated cat/dog placeholders.

## Videos from Cloudflare R2 (recommended)

The app reads a list of videos, shuffles it and plays them in random order (no repeats until every video was shown; recommendations pick among the next few by tag score).

1. Upload vertical (9:16) videos to the bucket folder `Медиа/` — `.mp4` (H.264 + AAC) works on every phone; keep each under ~15 MB. Optional poster image with the same name (`clip.mp4` + `clip.jpg`).
2. Cloudflare dashboard → Workers & Pages → Create → Worker → paste `tools/r2-media-worker.js` → Deploy.
3. Worker → Settings → Bindings → Add → R2 bucket: variable name `MEDIA`, your bucket. (Optional variable `PREFIX` if the folder isn't `Медиа/`.)
4. Put the Worker URL + `/list` into `js/config.js` → `MEDIA.list`, e.g. `https://amorous-media.example.workers.dev/list`.

The bucket can stay private: the Worker lists the folder and streams the files (with seeking). New uploads show up within a minute, no code change needed.

## Alternative: public bucket + manifest.json

Make the bucket public (r2.dev URL or custom domain), add a CORS rule allowing `https://amorous.tv` to GET, upload `Медиа/manifest.json`, then set `MEDIA.list` to the manifest URL and `MEDIA.base` to the folder URL:

```json
{ "videos": [ "clip1.mp4", { "src": "clip2.mp4", "poster": "clip2.jpg", "model": "luna", "tags": ["Teasing", "Lingerie"] } ] }
```

## Fields

- `model` (optional) — character id from `js/data.js` (`luna`, `ginger`, `shadow`, `biscuit`, `tofu`, `bagel`). If missing, a character is picked from the file name.
- `tags` (optional) — kink tags from `TAGS` in `js/data.js`; they drive recommendations. If missing, the character's tags are used.
- Every video must be AI-generated and show fictional adults only (18+); the app shows the AI badge on all of them.

`content/manifest.json` in this repo is the local fallback list (same format).
