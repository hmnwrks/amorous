// Where real videos come from. Leave base and list empty to show only the cat/dog placeholders.
export const MEDIA = {
  // Public URL of the R2 folder with the videos (r2.dev or a custom domain), no trailing slash.
  base: 'https://pub-91b7908965ef4a2c9fa1da8e421fcbe1.r2.dev/media',
  // The list of videos. 'content/manifest.json' lives in this repo (same site, no CORS needed):
  // add a file name there when you upload a new video. Make it with tools/make-manifest.py.
  // Or point it at a manifest.json inside the bucket (needs a CORS rule on the bucket).
  list: 'content/manifest.json',
  // When real videos are available, show only them (no placeholders).
  onlyReal: true
};
