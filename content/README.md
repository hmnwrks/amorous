# Content

Until real content is added, the feed shows animated cat/dog placeholders.

To add real videos:

1. Put vertical (9:16) `.mp4` files into `content/videos/` (H.264, under ~10 MB each).
2. List them in `content/manifest.json`:

```json
{
  "videos": [
    { "src": "content/videos/luna-01.mp4", "poster": "content/videos/luna-01.jpg", "model": "luna", "tags": ["Teasing", "Lingerie"] }
  ]
}
```

- `model` is a character id from `js/data.js` (`luna`, `ginger`, `shadow`, `biscuit`, `tofu`, `bagel`).
- `tags` are kink tags from `TAGS` in `js/data.js`; they drive recommendations.
- Every video must be AI-generated, show fictional adults only (18+), and is shown with the AI badge.
