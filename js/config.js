// Where real videos come from. Leave base and list empty to show only the cat/dog placeholders.
export const MEDIA = {
  // Public URL of the R2 folder with the videos (r2.dev or a custom domain), no trailing slash.
  base: 'https://pub-91b7908965ef4a2c9fa1da8e421fcbe1.r2.dev/media',
  // The list of videos: 'list' is served by the Worker and reads the R2 folder live, so a new upload
  // appears without any code change. If it is empty or fails, the app falls back to content/manifest.json.
  list: 'list',
  // When real videos are available, show only them (no placeholders).
  onlyReal: true
};
