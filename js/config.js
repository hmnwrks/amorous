// Where real videos come from. Leave `list` empty to show only the cat/dog placeholders.
export const MEDIA = {
  // URL that returns the list of videos. Either:
  //  - the Cloudflare Worker from tools/r2-media-worker.js, e.g. 'https://amorous-media.<you>.workers.dev/list'
  //  - or a manifest.json, e.g. 'https://pub-xxxx.r2.dev/Медиа/manifest.json' (bucket needs CORS for amorous.tv)
  list: '',
  // Base URL for relative file names in a manifest.json (the folder that holds the videos). Not needed with the Worker.
  base: '',
  // When real videos are available, show only them (no placeholders).
  onlyReal: true
};
