// amorous.tv Worker: serves the PWA (static assets) and streams videos from R2.
//   /            → the app (index.html and friends from the repo)
//   /design/...  → the design system gallery (design-system/ folder)
//   /pulse/      → the endless flow with a metronome (pulse/ folder), also the home page of pulse.amorous.tv
//   /list        → {"videos":[{src,poster}]} — every video in the R2 folder PREFIX ("media/"); src/poster are
//                   file names inside that folder, the app turns them into public r2.dev URLs (MEDIA.base)
//   /v/<key>     → a file from R2, with Range support for seeking
// R2 binding name: MEDIA (see wrangler.jsonc). Without it /list returns an empty list and the app shows placeholders.
const VIDEO = /\.(mp4|webm|m4v|mov)$/i;
const IMAGE = /\.(jpe?g|png|webp)$/i;
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'range', 'access-control-expose-headers': 'content-length, content-range, accept-ranges' };

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.hostname.startsWith('pulse.') && (url.pathname === '/' || url.pathname === '/index.html')) {
      const u = new URL(url); u.pathname = '/pulse/';
      return env.ASSETS.fetch(new Request(u, req));
    }
    if (url.pathname === '/list') return list(url, env);
    if (url.pathname.startsWith('/v/')) return file(decodeURIComponent(url.pathname.slice(3)), req, env);
    if (url.pathname === '/design') return Response.redirect(url.origin + '/design/', 301);
    if (url.pathname.startsWith('/design/')) {
      const u = new URL(url); u.pathname = '/design-system/' + url.pathname.slice('/design/'.length);
      return env.ASSETS.fetch(new Request(u, req));
    }
    return env.ASSETS.fetch(req);
  }
};

async function list(url, env) {
  const headers = { ...cors, 'cache-control': 'public, max-age=60' };
  if (!env.MEDIA) return Response.json({ videos: [] }, { headers });
  const prefix = env.PREFIX ?? 'media/';
  const keys = [];
  let cursor;
  do {
    const page = await env.MEDIA.list({ prefix, cursor, limit: 1000 });
    for (const o of page.objects) keys.push(o.key);
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  const images = new Set(keys.filter(k => IMAGE.test(k)));
  const name = k => k.slice(prefix.length);
  const videos = keys.filter(k => VIDEO.test(k)).map(k => {
    const base = k.replace(VIDEO, '');
    const poster = ['.jpg', '.jpeg', '.png', '.webp'].map(e => base + e).find(p => images.has(p));
    return { src: name(k), poster: poster ? name(poster) : undefined };
  });
  return Response.json({ videos }, { headers });
}

async function file(key, req, env) {
  if (!env.MEDIA) return new Response('Media storage is not connected', { status: 404, headers: cors });
  const obj = await env.MEDIA.get(key, { range: req.headers, onlyIf: req.headers });
  if (!obj) return new Response('Not found', { status: 404, headers: cors });
  const h = new Headers(cors);
  obj.writeHttpMetadata(h);
  h.set('etag', obj.httpEtag);
  h.set('accept-ranges', 'bytes');
  h.set('cache-control', 'public, max-age=86400');
  if (!('body' in obj)) return new Response(null, { status: 304, headers: h });
  const r = obj.range;
  if (req.headers.has('range') && r) {
    const offset = 'suffix' in r ? obj.size - r.suffix : (r.offset ?? 0);
    const length = 'suffix' in r ? r.suffix : (r.length ?? obj.size - offset);
    h.set('content-range', `bytes ${offset}-${offset + length - 1}/${obj.size}`);
    h.set('content-length', String(length));
    return new Response(obj.body, { status: 206, headers: h });
  }
  h.set('content-length', String(obj.size));
  return new Response(obj.body, { status: 200, headers: h });
}
