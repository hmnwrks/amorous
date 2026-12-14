// Cloudflare Worker: lists the videos in the R2 bucket and streams them to amorous.tv.
// Setup (Cloudflare dashboard): Workers & Pages → Create → Worker → paste this file → Deploy.
// Then Settings → Bindings → Add → R2 bucket: variable name MEDIA, bucket = your amorous bucket.
// Optional variable PREFIX (default "Медиа/") = folder inside the bucket.
// The bucket can stay private: videos are served through this Worker.
//   GET /list            → {"videos":[{"key":"Медиа/a.mp4","url":"https://…/v/…","poster":"…"}]}
//   GET /v/<key>         → the file, with Range support for video seeking
const VIDEO = /\.(mp4|webm|m4v|mov)$/i;
const IMAGE = /\.(jpe?g|png|webp)$/i;
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'range', 'access-control-expose-headers': 'content-length, content-range, accept-ranges' };

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (url.pathname === '/list' || url.pathname === '/') return list(url, env);
    if (url.pathname.startsWith('/v/')) return file(decodeURIComponent(url.pathname.slice(3)), req, env);
    return new Response('Not found', { status: 404, headers: cors });
  }
};

async function list(url, env) {
  const prefix = env.PREFIX ?? 'Медиа/';
  const keys = [];
  let cursor;
  do {
    const page = await env.MEDIA.list({ prefix, cursor, limit: 1000 });
    for (const o of page.objects) keys.push(o.key);
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  const images = new Set(keys.filter(k => IMAGE.test(k)));
  const link = k => `${url.origin}/v/${encodeURIComponent(k)}`;
  const videos = keys.filter(k => VIDEO.test(k)).map(k => {
    const base = k.replace(VIDEO, '');
    const poster = ['.jpg', '.jpeg', '.png', '.webp'].map(e => base + e).find(p => images.has(p));
    return { key: k, url: link(k), poster: poster ? link(poster) : undefined };
  });
  return Response.json({ videos }, { headers: { ...cors, 'cache-control': 'public, max-age=60' } });
}

async function file(key, req, env) {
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
