// Network-first service worker: always fresh when online, works offline from cache.
const CACHE = 'amorous-v3';
const CORE = ['./', 'index.html', 'css/app.css', 'js/app.js', 'js/data.js', 'js/scene.js', 'js/config.js', 'design-system/tokens.css', 'design-system/components/bundle.css', 'design-system/components/bundle.js', 'design-system/assets/logos/amorous-wordmark.svg', 'design-system/assets/logos/amorous-mark.svg', 'icons/icon.svg', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin || u.pathname.includes('/content/videos/')) return; // media and other hosts go straight to the network
  e.respondWith(fetch(r).then(res => { if (res.ok && new URL(r.url).origin === location.origin) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
});
