// Where real videos come from. Leave both empty to show only the cat/dog placeholders.
export const MEDIA = {
  // Public URL of the R2 folder with the videos (r2.dev or a custom domain), no trailing slash,
  // e.g. 'https://pub-xxxx.r2.dev/Медиа'. The folder must contain manifest.json (make it with tools/make-manifest.py).
  base: 'https://pub-91b7908965ef4a2c9fa1da8e421fcbe1.r2.dev/Медиа',
  // Optional: a different URL for the list (manifest.json, or '/list' when the Worker has an R2 binding).
  list: '',
  // When real videos are available, show only them (no placeholders).
  onlyReal: true
};
