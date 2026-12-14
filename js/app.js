// amorous.tv — mobile PWA prototype. Plain ES modules, no build step.
import { TAGS, MODELS, byId, SCENES, CATEGORIES, ACTIONS, LEVELS, FANTASY_EXAMPLES, QUICK_START, COMMENTS, NICKS, REPLIES, GIFTS, FREE_SWIPES, FREE_MESSAGES, AD_SECONDS } from './data.js';
import { scene, avatar, thumb } from './scene.js';
import { MEDIA } from './config.js';

/* ================= helpers ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const I = (n, s) => `<i class="am-ico">${Amorous.icon(n, s)}</i>`;
const AI = `<span class="am-ai">${I('spark')}AI</span>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => n < 1000 ? String(n) : n < 1e6 ? (n / 1000).toFixed(n < 1e4 ? 1 : 0).replace('.0', '') + 'K' : (n / 1e6).toFixed(1).replace('.0', '') + 'M';
const rnd = Math.random;
const pick = a => a[Math.floor(rnd() * a.length)];
const shuffle = a => a.map(x => [rnd(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const html = s => { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstElementChild; };
const tag = (t, extra = '') => `<span class="am-tag am-tag--${TAGS[t] || 'pink'} ${extra}" data-tag="${esc(t)}">#${esc(t)}</span>`;
const HEART = 'M12 20s-7.5-4.4-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.6 12 20 12 20z';
const app = $('#app');

/* ================= state ================= */
const KEY = 'amorous.v1';
const DEF = { age: false, onb: false, name: '', fantasy: '', cats: [], acts: [], level: 1, follow: {}, tagFollow: {}, score: {}, hist: {}, sent: {}, unread: {}, liked: {}, matches: [], premium: false, coins: 120, notif: false, hint: false };
let S = Object.assign({}, DEF, (() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } })());
let saveT; const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }, 150); };

/* ================= canvas animation ================= */
const dpr = Math.min(2, window.devicePixelRatio || 1);
const live = new Set();
let uid = 0;
const mkItem = (m, sc, tags) => { const likes = Math.round(800 + rnd() ** 3 * 240000); return { id: ++uid, p: m, sc: sc || pick(SCENES), tags: tags || shuffle(m.tags).slice(0, 2 + (rnd() < .5 ? 1 : 0)), likes, views: Math.round(likes * (6 + rnd() * 14)), cc: Math.round(likes / (40 + rnd() * 60)), t: rnd() * 3, pt: 0, dur: 8 }; };
function fit(cv) { const r = cv.getBoundingClientRect(); if (!r.width) return false; const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return true; }
function draw(cv, it) { if (!fit(cv)) return; const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); scene(c, cv.width / dpr, cv.height / dpr, it, it.t); }
function animate(cv, it) { const o = { cv, it }; live.add(o); return o; }
let last = performance.now();
function loop(t) {
  const dt = Math.min(.05, (t - last) / 1000); last = t;
  for (const o of live) { if (!o.cv.isConnected) { live.delete(o); continue; } o.it.t += dt; draw(o.cv, o.it); }
  Feed.tick(dt);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* ================= overlays (history-aware) ================= */
const stack = [];
let guard = false; // one extra history entry while any overlay is open, so the phone's Back closes the top one
function push(el, onClose) { app.appendChild(el); stack.push({ el, onClose }); if (!guard) { try { history.pushState({ g: 1 }, ''); guard = true; } catch (e) { } } Feed.sync(); return el; }
function pop() { const top = stack.pop(); if (!top) return; top.onClose && top.onClose(); if (top.el.classList.contains('layer')) { top.el.classList.add('is-closing'); setTimeout(() => top.el.remove(), 220); } else top.el.remove(); Feed.sync(); }
const back = () => pop();
addEventListener('popstate', () => { guard = false; if (stack.length) { if (!stack[stack.length - 1].el.dataset.lock) pop(); if (stack.length) { try { history.pushState({ g: 1 }, ''); guard = true; } catch (e) { } } } });
function closeAll() { while (stack.length) pop(); }

function sheet(inner, { lock = false, cls = '', onClose } = {}) {
  const el = html(`<div class="layer"><div class="am-scrim"></div><div class="am-sheet ${cls}"><div class="am-sheet__grab"></div>${lock ? '' : `<button class="am-icon-btn am-sheet__close" data-x aria-label="Close">${I('close')}</button>`}${inner}</div></div>`);
  if (lock) el.dataset.lock = 1;
  else { el.querySelector('.am-scrim').onclick = back; el.querySelector('[data-x]').onclick = back; }
  // drag down to close
  const sh = el.querySelector('.am-sheet'); let y0 = null;
  sh.querySelector('.am-sheet__grab').addEventListener('touchstart', e => y0 = e.touches[0].clientY, { passive: true });
  sh.addEventListener('touchend', e => { if (y0 !== null && !lock && e.changedTouches[0].clientY - y0 > 60) back(); y0 = null; });
  return push(el, onClose);
}

function toast(text, { title, icon = 'heart', action, onAction, ms = 2200 } = {}) {
  $('.toast-wrap')?.remove();
  const el = html(`<div class="toast-wrap">${title
    ? `<div class="am-toast"><div class="am-toast__body"><div class="am-toast__title">${title}</div><div class="am-toast__text">${text}</div></div>${action ? `<button class="am-btn am-btn--primary am-btn--sm" data-a>${action}</button>` : ''}</div>`
    : `<div class="am-toast am-toast--mini">${I(icon)}${text}</div>`}</div>`);
  app.appendChild(el);
  if (onAction) el.querySelector('[data-a]').onclick = () => { el.remove(); onAction(); };
  setTimeout(() => el.remove(), title ? 4500 : ms);
}

/* ================= recommendations (local) ================= */
const tagScore = t => S.score[t] || 0;
const bump = (tags, v) => { for (const t of tags) S.score[t] = Math.max(-4, Math.min(12, tagScore(t) + v)); save(); };
function weight(m, tags) { let w = tags.reduce((s, t) => s + tagScore(t) + (S.tagFollow[t] ? 2 : 0), 0); if (S.follow[m.id]) w += 2; return Math.exp(.45 * w); }
function recommend(pool) {
  const cands = Array.from({ length: 8 }, () => { const m = pick(pool); return { m, tags: shuffle(m.tags).slice(0, 2 + (rnd() < .5 ? 1 : 0)) }; });
  const ws = cands.map(c => weight(c.m, c.tags)); let r = rnd() * ws.reduce((a, b) => a + b, 0);
  for (let i = 0; i < cands.length; i++) { r -= ws[i]; if (r <= 0) return cands[i]; } return cands[0];
}
function topTags(n = 6) { return Object.entries(S.score).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]); }
function topModels(n = 3) { return [...MODELS].sort((a, b) => weight(b, b.tags) - weight(a, a.tags)).slice(0, n); }
function fantasyToTags(text) {
  const t = text.toLowerCase(), out = [];
  const map = { Dominant: ['boss', 'strict', 'command', 'control', 'dominant', 'rules', 'order'], Submissive: ['told what', 'obey', 'submit', 'serve'], Roleplay: ['role', 'stranger', 'hotel', 'boss', 'masquerade', 'play'], Cosplay: ['costume', 'mask', 'masquerade', 'cosplay'], Massage: ['massage', 'oil'], Romantic: ['romantic', 'sweet', 'date', 'slow'], Sensual: ['sensual', 'slow', 'touch'], Teasing: ['tease', 'flirt'], Toys: ['toy'], Voyeur: ['watch', 'seen'], Bondage: ['tie', 'rope', 'cuff'], Lingerie: ['lingerie', 'lace'] };
  for (const [k, ws] of Object.entries(map)) if (ws.some(w => t.includes(w))) out.push(k);
  return out.length ? out : ['Sensual', 'Teasing'];
}

/* ================= real videos (R2 via Worker, or a manifest.json) ================= */
let REAL = [], deck = [];
const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
function resolveUrl(u) {
  if (!u || /^(https?:)?\/\//.test(u) || u.startsWith('data:')) return u;
  if (!MEDIA.base) return u;
  return MEDIA.base.replace(/\/$/, '') + '/' + u.split('/').map(encodeURIComponent).join('/');
}
function normalize(j) {
  const arr = Array.isArray(j) ? j : (j && (j.videos || j.items)) || [];
  return arr.map(v => typeof v === 'string' ? { src: v } : v).map(v => {
    const src = resolveUrl(v.url || v.src || v.key); if (!src) return null;
    const name = (v.key || v.src || v.url || '').split('/').pop();
    const m = byId[v.model] || MODELS[hash(name) % MODELS.length];
    return { src, poster: resolveUrl(v.poster), model: m.id, tags: (v.tags && v.tags.length ? v.tags : shuffle(m.tags).slice(0, 2 + hash(name) % 2)) };
  }).filter(Boolean);
}
async function loadMedia() {
  const urls = [MEDIA.list || (MEDIA.base ? resolveUrl('manifest.json') : ''), 'content/manifest.json'].filter(Boolean);
  for (const u of urls) {
    try {
      const r = await Promise.race([fetch(u, { cache: 'no-cache' }), sleep(4000).then(() => null)]);
      if (r && r.ok) { const v = normalize(await r.json()); if (v.length) { REAL = v; return; } }
    } catch (e) { }
  }
}
// Random order without repeats until every video has been shown; recommendations pick among the next few.
let lastReal = null;
function nextReal() {
  if (!deck.length) { deck = shuffle(REAL); if (deck.length > 1 && deck[0] === lastReal) deck.push(deck.shift()); }
  let cands = deck.slice(0, Math.min(4, deck.length));
  if (cands.length > 1) cands = cands.filter(v => v !== lastReal);
  const ws = cands.map(v => weight(byId[v.model], v.tags));
  let r = rnd() * ws.reduce((a, b) => a + b, 0), k = 0;
  for (; k < cands.length - 1; k++) { r -= ws[k]; if (r <= 0) break; }
  return lastReal = deck.splice(deck.indexOf(cands[k]), 1)[0];
}
function dropReal(src) { REAL = REAL.filter(v => v.src !== src); deck = deck.filter(v => v.src !== src); }
let muted = true;
const SPEAKER = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>';

/* ================= ONBOARDING ================= */
function setBase(el) { $$('.screen.base', app).forEach(x => x.remove()); $('.boot', app)?.remove(); el.classList.add('base'); app.prepend(el); return el; }
function progress(i, n) { return `<div class="am-progress">${Array.from({ length: n }, (_, k) => `<span class="am-progress__seg ${k < i ? 'is-done' : k === i ? 'is-now' : ''}"></span>`).join('')}</div>`; }
function obFrame({ step, total, back: b, body, foot, violet }) {
  const el = html(`<section class="screen ob ${violet ? 'ob--violet' : ''}">
    <div class="ob__head">${b ? `<button class="ico-btn" data-back aria-label="Back">${I('back')}</button>` : '<span style="width:12px"></span>'}${total ? progress(step, total) : '<span class="grow"></span>'}</div>
    <div class="ob__body fade-in">${body}</div><div class="ob__foot">${foot || ''}</div></section>`);
  if (b) el.querySelector('[data-back]').onclick = b;
  return setBase(el);
}
const totalSteps = () => S.hasFantasy === false ? 5 : 3;

function obGate() {
  const el = setBase(html(`<section class="screen gate">
    <div class="gate__bg"><span class="am-ph am-ph--cat" style="left:0;top:0"></span><span class="am-ph am-ph--dog" style="right:0;top:20%"></span><span class="am-ph am-ph--cat2" style="left:10%;bottom:0"></span><span class="am-ph am-ph--dog2" style="right:5%;bottom:5%"></span></div>
    <div class="gate__card fade-in"><div class="gate__badge">18+</div><h1 class="am-title-1">Mature content</h1>
    <p>amorous.tv has adult content made with AI. All characters are fictional adults. Please confirm you are 18 or older.</p>
    <button class="am-btn am-btn--primary am-btn--block" data-yes>Yes, I'm over 18</button><button class="am-btn am-btn--outline am-btn--block" data-no>No</button>
    <div class="am-fine">By continuing you agree to the Terms and Privacy Policy.</div></div></section>`));
  if (REAL.length) { const bg = el.querySelector('.gate__bg'); bg.innerHTML = ''; moodVideo(bg); }
  el.querySelector('[data-yes]').onclick = () => { S.age = true; save(); obWelcome(); };
  el.querySelector('[data-no]').onclick = () => { el.querySelector('.gate__card').innerHTML = `<div class="gate__badge">18+</div><h1 class="am-title-1">Sorry</h1><p>amorous.tv is only for adults. Come back when you are 18.</p>`; };
}

// A random real clip, heavily blurred and tinted, as a mood backdrop (welcome arch, age gate).
function moodVideo(host, replace) {
  const v = document.createElement('video');
  Object.assign(v, { muted: true, loop: true, autoplay: true, playsInline: true, src: pick(REAL).src });
  v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
  v.className = 'mood__video';
  if (replace) replace.replaceWith(v); else host.appendChild(v);
  host.insertAdjacentHTML('beforeend', '<span class="mood__tint"></span>');
  v.play().catch(() => { });
  return v;
}

function obWelcome() {
  const el = setBase(html(`<section class="screen welcome">
    <div class="waves"><svg viewBox="0 0 400 300" preserveAspectRatio="none">${Array.from({ length: 7 }, (_, i) => `<path d="M0 ${80 + i * 22} C 100 ${20 + i * 25}, 200 ${180 + i * 12}, 400 ${60 + i * 26}" stroke="${['#9d6bff', '#ff1f7a', '#2ee6ff'][i % 3]}" opacity="${.25 + i * .08}" style="animation-delay:${-i}s"/>`).join('')}</svg></div>
    <div class="welcome__logo"><img class="welcome__mark" src="design-system/assets/logos/amorous-mark.svg" alt="" height="34"><img src="design-system/assets/logos/amorous-wordmark.svg" alt="amorous.tv" height="30"></div>
    <div class="welcome__body fade-in"><div class="welcome__arch"><canvas></canvas>${AI}</div>
      <h1 class="am-display">Your fantasy.<br>Your <span class="am-pink">feed.</span></h1>
      <p>Short AI videos and AI characters, made around what you like.</p>
      <button class="am-btn am-btn--secondary am-btn--block" data-go>Start now</button></div></section>`));
  const cv = el.querySelector('canvas'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;filter:blur(5px);transform:scale(1.1)';
  if (REAL.length) moodVideo(el.querySelector('.welcome__arch'), cv); else animate(cv, mkItem(byId.luna, 'party'));
  el.querySelector('[data-go]').onclick = obName;
}

function obName() {
  const el = obFrame({ step: 0, total: totalSteps(), back: obWelcome,
    body: `<h1 class="am-display ob__q">Welcome!<br>What should we call you?</h1><p class="ob__sub">Your AI matches will use this name.</p>
      <div class="ob__fields"><label class="am-field"><span class="am-field__label">Name or nickname</span><input class="am-input" maxlength="24" autocomplete="nickname" placeholder="e.g. Alex" value="${esc(S.name)}"></label>
      <label class="am-check"><input type="checkbox" ${S.age ? 'checked' : ''}> I confirm I am 18 or older</label></div>`,
    foot: `<button class="am-btn am-btn--primary am-btn--block" data-next>Next</button>` });
  const inp = el.querySelector('.am-input'), cb = el.querySelector('input[type=checkbox]'), nx = el.querySelector('[data-next]');
  const upd = () => { nx.disabled = !(inp.value.trim() && cb.checked); };
  inp.oninput = upd; cb.onchange = upd; upd();
  nx.onclick = () => { S.name = inp.value.trim(); save(); obHasFantasy(); };
}

function obHasFantasy() {
  const el = obFrame({ step: 1, total: totalSteps(), back: obName,
    body: `<h1 class="am-display ob__q">Do you have a specific fantasy?</h1><p class="ob__sub">We'll find AI characters who match it.</p>
     <div class="yesno"><button class="am-choice" data-v="1"><span class="em">🔥</span><span class="am-choice__body"><span class="am-choice__title">Yes, I have</span><span class="am-choice__sub">I know what I want</span></span></button>
     <button class="am-choice" data-v="0"><span class="em">✨</span><span class="am-choice__body"><span class="am-choice__title">No, I want to explore</span><span class="am-choice__sub">Help me find what I like</span></span></button></div>` });
  el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { b.classList.add('is-on'); S.hasFantasy = b.dataset.v === '1'; save(); setTimeout(S.hasFantasy ? obWrite : obCats, 220); });
}

function obWrite() {
  const el = obFrame({ step: 2, total: 3, back: obHasFantasy,
    body: `<h1 class="am-display ob__q">Great! Write your deepest fantasy</h1><p class="ob__sub">Nobody else sees it. The more details, the better the matches.</p>
     <div class="am-label-s">Others asked for</div><div class="ob__chips">${FANTASY_EXAMPLES.map(x => `<button class="am-chip am-chip--suggest">${esc(x)}</button>`).join('')}</div>
     <div class="am-fantasy"><textarea maxlength="500" placeholder="Describe your fantasy...">${esc(S.fantasy)}</textarea><div class="am-fantasy__bar"><span class="am-fantasy__count">0/500</span></div></div>`,
    foot: `<button class="am-btn am-btn--primary am-btn--block" data-next>Find matches</button>` });
  const ta = el.querySelector('textarea'), nx = el.querySelector('[data-next]'), cnt = el.querySelector('.am-fantasy__count');
  const upd = () => { cnt.textContent = ta.value.length + '/500'; nx.disabled = !ta.value.trim(); ta.style.height = 'auto'; ta.style.height = Math.max(120, ta.scrollHeight) + 'px'; };
  ta.oninput = upd; upd();
  el.querySelectorAll('.am-chip--suggest').forEach(c => c.onclick = () => { ta.value = (ta.value.trim() ? ta.value.trim() + '. ' : '') + c.textContent; upd(); });
  nx.onclick = () => { S.fantasy = ta.value.trim(); bump(fantasyToTags(S.fantasy), 2.5); obFinish(); };
}

function obCats() {
  const sel = new Set(S.cats);
  const el = obFrame({ step: 2, total: 5, back: obHasFantasy, violet: true,
    body: `<h1 class="am-display ob__q">What makes you curious?</h1><p class="ob__sub">Pick one or more.</p>
     <div class="ob__grid">${CATEGORIES.map(c => `<div class="am-ccard ${sel.has(c.id) ? 'is-on' : ''}" data-c="${c.id}" role="button"><img class="am-ccard__art" src="assets/cats/${c.id}.svg" alt=""><span class="am-ccard__label">${c.label}</span><span class="am-ccard__check">${I('check')}</span></div>`).join('')}</div>`,
    foot: `<button class="am-btn am-btn--primary am-btn--block" data-next>Next</button>` });
  const nx = el.querySelector('[data-next]'); const upd = () => nx.disabled = !sel.size; upd();
  el.querySelectorAll('[data-c]').forEach(c => c.onclick = () => { const id = c.dataset.c; sel.has(id) ? sel.delete(id) : sel.add(id); c.classList.toggle('is-on'); upd(); });
  nx.onclick = () => { S.cats = [...sel]; save(); obActs(); };
}

function obActs() {
  const sel = new Set(S.acts);
  const el = obFrame({ step: 3, total: 5, back: obCats,
    body: `<h1 class="am-display ob__q">What would you like to do?</h1><p class="ob__sub">Choose as many as you like.</p>
     <div class="ob__list">${ACTIONS.map(a => `<button class="am-choice ${sel.has(a.id) ? 'is-on' : ''}" data-a="${a.id}"><span class="am-choice__body"><span class="am-choice__title">${a.title}</span><span class="am-choice__sub">${a.sub}</span></span><span class="am-choice__check">${I('check')}</span></button>`).join('')}</div>`,
    foot: `<button class="am-btn am-btn--primary am-btn--block" data-next>Next</button>` });
  const nx = el.querySelector('[data-next]'); const upd = () => nx.disabled = !sel.size; upd();
  el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const id = b.dataset.a; sel.has(id) ? sel.delete(id) : sel.add(id); b.classList.toggle('is-on'); upd(); });
  nx.onclick = () => { S.acts = [...sel]; save(); obLevel(); };
}

function obLevel() {
  const el = obFrame({ step: 4, total: 5, back: obActs,
    body: `<h1 class="am-display ob__q">How hard would you go?</h1><p class="ob__sub">You can change it any time.</p>
     <div class="am-slider"><div class="am-slider__level"></div><input type="range" min="0" max="${LEVELS.length - 1}" step="1" value="${S.level}"><div class="am-slider__ends"><span>Light</span><span>Hard</span></div></div>
     <div class="level-preview"><span class="am-avatar am-avatar--sm"><img class="am-avatar__img" src="${avatar(byId.ginger)}" alt=""></span><div><div class="level-preview__who">Ginger, 27 ${AI}</div><div class="level-preview__q"></div></div></div>`,
    foot: `<button class="am-btn am-btn--primary am-btn--block" data-next>Find matches</button>` });
  const r = el.querySelector('input'), lv = el.querySelector('.am-slider__level'), q = el.querySelector('.level-preview__q');
  const upd = () => { const L = LEVELS[+r.value]; lv.textContent = L.name; q.textContent = L.line; };
  r.oninput = upd; upd();
  el.querySelector('[data-next]').onclick = () => {
    S.level = +r.value;
    for (const c of CATEGORIES) if (S.cats.includes(c.id)) bump(c.tags, 2.5);
    for (const a of ACTIONS) if (S.acts.includes(a.id)) bump(a.tags, 1.5);
    bump(S.level >= 2 ? ['Dominant', 'Bondage', 'Fetish'] : ['Romantic', 'Sensual', 'Slow burn'], 1);
    obFinish();
  };
}

function obFinish() { save(); matchFlow({ base: true, done: enterApp }); }

/* ================= match flow (onboarding + Fantasy tab + Explore) ================= */
async function matchFlow({ base = false, done }) {
  const el = html(`<section class="screen ob"><div class="loader"><div class="loader__ring"><img src="design-system/assets/logos/amorous-mark.svg" alt=""></div><div><h1 class="am-title-1">Looking for matches</h1><p class="am-muted">Reading your taste...</p></div></div></section>`);
  if (base) setBase(el); else push(el);
  const lines = ['Reading your taste...', 'Checking 2,400 AI characters...', 'Picking the best three...'];
  for (const l of lines) { el.querySelector('.am-muted').textContent = l; await sleep(900); }
  const ms = topModels(3);
  el.innerHTML = `<div class="loader fade-in"><div class="done-ic">${I('check')}</div><div><h1 class="am-display">Done!</h1><p class="am-body-lg am-muted" style="margin:8px 0 0">You have ${ms.length} matches.<br>Choose a partner to start chatting.</p></div>
    <div class="am-stack">${ms.map(m => `<span class="am-avatar am-avatar--lg"><img class="am-avatar__img" src="${avatar(m)}" alt=""></span>`).join('')}</div></div>
    <div class="ob__foot"><button class="am-btn am-btn--primary am-btn--block" data-see>See my matches</button></div>`;
  const go = () => showMatches(el, ms, done);
  el.querySelector('[data-see]').onclick = () => { if (!S.notif && 'Notification' in window && !S.askedNotif) askNotif(go); else go(); };
}

function askNotif(then) {
  S.askedNotif = true; save();
  const el = sheet(`<div class="am-sheet__icon">${I('bell')}</div><h2 class="am-sheet__title">Get notified!</h2><p class="am-sheet__text">We'll tell you when new matches and messages arrive.</p>
    <button class="am-btn am-btn--primary am-btn--block" data-on>Turn on</button><button class="am-btn am-btn--ghost am-btn--block" data-later>Not now</button>`, { onClose: () => setTimeout(then, 230) });
  el.querySelector('[data-on]').onclick = async () => { try { const p = await Notification.requestPermission(); S.notif = p === 'granted'; } catch (e) { } save(); back(); };
  el.querySelector('[data-later]').onclick = back;
}

function showMatches(el, ms, done) {
  let i = 0;
  const finish = () => { if (stack.length && stack[stack.length - 1].el === el) back(); done && done(); };
  const render = () => {
    if (i >= ms.length) return finish();
    const m = ms[i], it = mkItem(m, pick(SCENES));
    el.innerHTML = `<div class="matches__head"><button class="ico-btn" data-close aria-label="Close">${I('close')}</button><span class="matches__count">${i + 1}/${ms.length}</span><span style="width:44px"></span></div>
      <div class="matches__body fade-in"><div class="am-match"><canvas></canvas>${AI}<span class="am-match__timer">0:08</span>
      <div class="am-match__bot"><div class="name">${esc(m.name)}, ${m.age}</div><div class="am-muted" style="font-size:13px;font-weight:700">AI video greeting</div><p class="am-match__quote">“${esc(m.quote)}”</p><div class="am-row" style="gap:8px">${m.tags.slice(0, 3).map(t => tag(t, 'am-tag--sm')).join('')}</div></div></div></div>
      <div class="matches__btns"><button class="am-btn am-btn--outline" data-skip>Skip</button><button class="am-btn am-btn--primary" data-con>${I('chat')}Connect</button></div>`;
    animate(el.querySelector('canvas'), it);
    let s = 8; const tm = el.querySelector('.am-match__timer'); const iv = setInterval(() => { if (!tm.isConnected) return clearInterval(iv); s = s > 0 ? s - 1 : 8; tm.textContent = '0:0' + s; }, 1000);
    el.querySelector('[data-skip]').onclick = () => { i++; render(); };
    el.querySelector('[data-con]').onclick = () => { connect(m); i++; render(); };
    el.querySelector('[data-close]').onclick = finish;
  };
  render();
}

function connect(m) {
  if (!S.hist[m.id]) { S.hist[m.id] = [{ me: 0, t: m.hello, at: now() }]; S.unread[m.id] = 1; }
  if (!S.matches.includes(m.id)) S.matches.push(m.id);
  S.follow[m.id] = true; save(); Main.badge();
}

/* ================= MAIN APP ================= */
function enterApp() { S.onb = true; save(); Main.mount(); }

const Main = {
  el: null, tab: 'home',
  mount() {
    closeAll();
    this.el = setBase(html(`<section class="screen"><div class="tabhost" style="position:absolute;inset:0"></div>
      <nav class="nav am-tabbar">
        <button class="am-tabbar__item" data-t="home">${I('home')}Feed</button>
        <button class="am-tabbar__item" data-t="explore">${I('explore')}Explore</button>
        <button class="am-tabbar__center" data-t="fantasy" aria-label="Your fantasy">${I('spark')}</button>
        <button class="am-tabbar__item" data-t="chats">${I('chat')}Chats<span class="am-count hide">0</span></button>
        <button class="am-tabbar__item" data-t="me">${I('user')}Profile</button></nav></section>`));
    this.el.querySelectorAll('[data-t]').forEach(b => b.onclick = () => this.go(b.dataset.t));
    Feed.build(); this.go('home'); this.badge();
  },
  go(t) {
    this.tab = t; const host = this.el.querySelector('.tabhost');
    this.el.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('is-on', b.dataset.t === t));
    [...host.children].forEach(c => c.classList.toggle('hide', c.dataset.tab !== t));
    if (t === 'home') { if (!Feed.el.isConnected) host.appendChild(Feed.el); Feed.el.classList.remove('hide'); }
    else { host.querySelector(`[data-tab="${t}"]`)?.remove(); const v = Tabs[t](); v.dataset.tab = t; host.appendChild(v); }
    Feed.sync();
  },
  badge() { const n = Object.values(S.unread).reduce((a, b) => a + b, 0); const c = this.el?.querySelector('.am-count'); if (c) { c.textContent = n; c.classList.toggle('hide', !n); } }
};

/* ================= FEED ================= */
const Feed = {
  el: null, feed: null, items: [], cur: -1, playing: true, mode: 'foryou', seen: 0, allowed: FREE_SWIPES, blocked: false,
  build() {
    this.el = html(`<div class="feedwrap" data-tab="home"><div class="feed"></div>
      <div class="feed__top"><div class="am-toptabs am-toptabs--sm"><button class="am-toptabs__tab is-on" data-m="foryou">For You</button><button class="am-toptabs__tab" data-m="following">Following</button></div>
      <div class="feed__left"><button class="am-icon-btn am-icon-btn--glass mute hide" data-mute aria-label="Sound"></button><button class="am-icon-btn am-icon-btn--glass" style="width:40px;height:40px" data-search aria-label="Search">${I('search')}</button></div></div></div>`);
    this.feed = this.el.querySelector('.feed');
    this.el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { if (this.mode === b.dataset.m) return; this.mode = b.dataset.m; this.el.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('is-on', x === b)); this.reset(); });
    this.el.querySelector('[data-search]').onclick = () => Main.go('explore');
    this.el.querySelector('[data-mute]').onclick = () => { muted = !muted; this.sync(); };
    this.bindGestures();
    this.reset();
    if (!S.hint) this.hint();
  },
  pool() { if (this.mode === 'foryou') return MODELS; return MODELS.filter(m => S.follow[m.id] || m.tags.some(t => S.tagFollow[t])); },
  reset() {
    this.feed.innerHTML = ''; this.items = []; this.cur = -1; this.el.querySelector('.feed-empty')?.remove();
    if (!this.pool().length) return this.empty();
    this.append(6); this.feed.scrollLeft = 0; this.setCur(0);
  },
  empty() {
    const e = html(`<div class="feed-empty"><h2 class="am-title-1">Nothing here yet</h2><p class="am-muted" style="margin:0">Follow AI characters or tags to see their videos here.</p>
      <div class="rowlist">${MODELS.slice(0, 4).map(m => `<div class="person"><span class="am-avatar am-avatar--sm"><img class="am-avatar__img" src="${avatar(m)}" alt=""></span><span class="person__name">${esc(m.name)} <small>${m.age}</small> ${AI}</span><button class="am-btn am-btn--sm am-btn--primary" data-f="${m.id}">Follow</button></div>`).join('')}</div>
      <button class="am-btn am-btn--secondary am-btn--block" data-show>Show videos</button></div>`);
    e.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const on = !S.follow[b.dataset.f]; S.follow[b.dataset.f] = on; save(); b.textContent = on ? 'Following' : 'Follow'; b.className = 'am-btn am-btn--sm ' + (on ? 'am-btn--outline' : 'am-btn--primary'); });
    e.querySelector('[data-show]').onclick = () => this.reset();
    this.el.insertBefore(e, this.el.querySelector('.feed__top'));
  },
  newItem() {
    const pool = this.pool();
    if (REAL.length && (MEDIA.onlyReal || rnd() < .6)) { const v = nextReal(); const m = byId[v.model]; if (this.mode === 'foryou' || pool.includes(m)) { const it = mkItem(m, null, v.tags.slice(0, 3)); it.video = v.src; it.poster = v.poster; return it; } }
    const r = recommend(pool); return mkItem(r.m, null, r.tags);
  },
  append(n) { for (let k = 0; k < n; k++) { const it = this.newItem(); this.items.push(it); this.feed.appendChild(this.slide(it)); } },
  insertNext(it) { this.items.splice(this.cur + 1, 0, it); const ref = this.feed.children[this.cur + 1] || null; this.feed.insertBefore(this.slide(it), ref); },
  slide(it) {
    const m = it.p;
    const el = html(`<article class="slide">${it.video ? `<video playsinline webkit-playsinline muted preload="metadata" ${it.poster ? `poster="${esc(it.poster)}"` : ''} src="${esc(it.video)}"></video>` : '<canvas></canvas>'}<div class="slide__shade"></div>
      <div class="slide__tags">${it.tags.map((t, i) => tag(t, (i % 2 ? 'am-tag--tilt-r' : 'am-tag--tilt-l') + (S.tagFollow[t] ? ' is-fol' : ''))).join('')}</div>
      <div class="slide__rail am-rail">
        <span class="am-avatar am-avatar--sm" data-prof><img class="am-avatar__img" src="${avatar(m)}" alt="${esc(m.name)}"><button class="am-avatar__follow ${S.follow[m.id] ? 'is-on' : ''}" data-follow aria-label="Follow">${Amorous.icon(S.follow[m.id] ? 'check' : 'plus')}</button></span>
        <button class="am-rail__item ${S.liked[it.id] ? 'is-on' : ''}" data-like style="margin-top:6px">${I('heart')}<span>${fmt(it.likes)}</span></button>
        <button class="am-rail__item" data-cmt>${I('chat')}${fmt(it.cc)}</button>
        <button class="am-rail__item" data-gift>${I('gift')}Gift</button>
      </div>
      <div class="slide__info"><div class="am-feed__name" data-prof>${esc(m.name)} <span class="age">${m.age}</span> ${AI}</div>
        <div class="slide__swipe" data-up>${I('next', 16).replace('<svg', '<svg style="transform:rotate(-90deg)"')}Swipe up to chat</div></div>
      <div class="slide__bar"><i></i></div><div class="slide__paused"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></div></article>`);
    el._it = it; it.el = el;
    el.querySelectorAll('[data-prof]').forEach(x => x.onclick = e => { if (e.target.closest('[data-follow]')) return; openProfile(m); });
    el.querySelector('[data-follow]').onclick = e => { e.stopPropagation(); setFollow(m, !S.follow[m.id]); };
    el.querySelector('[data-like]').onclick = () => this.like(it);
    el.querySelector('[data-cmt]').onclick = () => openSwipeSheet(it, 'comments');
    el.querySelector('[data-gift]').onclick = () => openGifts(m);
    el.querySelector('[data-up]').onclick = () => openSwipeSheet(it, 'chat');
    el.querySelectorAll('[data-tag]').forEach(t => t.onclick = () => tagMenu(t.dataset.tag));
    if (it.video) { const v = el.querySelector('video'); v.addEventListener('ended', () => this.next()); v.addEventListener('error', () => { it.broken = true; dropReal(it.video); if (this.items[this.cur] === it) setTimeout(() => this.next(), 300); }); v.addEventListener('timeupdate', () => { el.querySelector('.slide__bar i').style.width = (v.currentTime / (v.duration || 1) * 100) + '%'; it.pt = v.currentTime; it.dur = v.duration || 8; }); }
    return el;
  },
  active() { return Main.tab === 'home' && !stack.length && !this.blocked && document.visibilityState === 'visible'; },
  sync() {
    const it = this.items[this.cur]; const mb = this.el && this.el.querySelector('[data-mute]');
    if (mb) { mb.classList.toggle('hide', !(it && it.video)); mb.innerHTML = muted ? I('volume-off') : SPEAKER; }
    if (it && it.video) { const v = it.el.querySelector('video'); v.muted = muted; if (this.active() && this.playing) v.play().catch(() => { if (!v.muted) { v.muted = true; v.play().catch(() => { }); } }); else v.pause(); }
    const nx = this.items[this.cur + 1]; if (nx && nx.video) nx.el.querySelector('video').preload = 'auto';
  },
  tick(dt) {
    const it = this.items[this.cur]; if (!it || it.video || !this.el?.isConnected) return;
    const cv = it.el.querySelector('canvas');
    if (!cv.width) draw(cv, it);
    if (!this.active() || !this.playing) return;
    it.t += dt; it.pt += dt; draw(cv, it);
    it.el.querySelector('.slide__bar i').style.width = Math.min(100, it.pt / it.dur * 100) + '%';
    if (it.pt >= it.dur) this.next();
  },
  next() { this.go(this.cur + 1); },
  go(i) { const el = this.feed.children[i]; if (el) this.feed.scrollTo({ left: el.offsetLeft, behavior: 'smooth' }); },
  setCur(i) {
    if (i === this.cur || i < 0 || i >= this.items.length) return;
    const prev = this.items[this.cur];
    if (prev) { // learn from watch time
      const ratio = Math.min(1, prev.pt / prev.dur); bump(prev.tags, (ratio - .35) * 1.2);
      prev.pt = 0; const v = prev.el.querySelector('video'); if (v) { v.pause(); v.currentTime = 0; }
      prev.el.querySelector('.slide__bar i').style.width = '0';
    }
    this.cur = i; this.playing = true; this.items.forEach(x => x.el.classList.remove('is-paused'));
    const it = this.items[i];
    if (it.broken) { setTimeout(() => { if (this.items[this.cur] === it) this.go(i + (i >= (this._prev ?? -1) ? 1 : -1)); }, 150); }
    this._prev = i;
    if (!it.seen && !it.broken) { it.seen = true; this.seen++; }
    // pre-draw neighbours so swiping shows a frame, free far canvases
    this.items.forEach((x, k) => { const cv = x.el.querySelector('canvas'); if (!cv) return; if (Math.abs(k - i) <= 1) { if (!cv.width) draw(cv, x); } else if (cv.width) { cv.width = 0; cv.height = 0; } });
    if (i >= this.items.length - 3) this.append(5);
    if (!S.premium && !this.blocked && this.seen > this.allowed) this.limit();
    this.sync();
  },
  limit() {
    this.blocked = true; this.sync();
    const el = sheet(`<div class="am-sheet__icon">${I('fire')}</div><h2 class="am-sheet__title">Keep watching?</h2><p class="am-sheet__text">You've watched ${this.allowed} free videos. Go Premium for unlimited videos, or watch a short ad to unlock ${FREE_SWIPES} more.</p>
      <button class="am-btn am-btn--primary am-btn--block" data-p>${I('crown')}Go Premium</button><div style="height:10px"></div>
      <button class="am-btn am-btn--outline am-btn--block" data-ad>Watch a ${AD_SECONDS}-sec ad</button>`, { lock: true });
    el.querySelector('[data-p]').onclick = () => paywall({ onDone: ok => { if (ok) { this.blocked = false; dropLock(el); } } });
    el.querySelector('[data-ad]').onclick = () => { dropLock(el); playAd(() => { this.allowed = this.seen + FREE_SWIPES; this.blocked = false; this.sync(); toast(`${FREE_SWIPES} more videos unlocked`, { icon: 'play' }); }); };
  },
  like(it, x, y) {
    if (x !== undefined) { const b = html(`<div class="burst" style="left:${x}px;top:${y}px"><svg viewBox="0 0 24 24"><path d="${HEART}"/></svg></div>`); it.el.appendChild(b); setTimeout(() => b.remove(), 800); if (S.liked[it.id]) return; }
    const on = !S.liked[it.id]; if (on) S.liked[it.id] = 1; else delete S.liked[it.id];
    it.likes += on ? 1 : -1; bump(it.tags, on ? 1.5 : -1.5);
    const b = it.el.querySelector('[data-like]'); b.classList.toggle('is-on', on); b.querySelector('span').textContent = fmt(it.likes);
  },
  bindGestures() {
    const f = this.feed; let x0, y0, t0, lastTap = 0, tapT;
    f.addEventListener('scroll', () => { const i = Math.round(f.scrollLeft / f.clientWidth); this.setCur(i); }, { passive: true });
    f.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now(); }, { passive: true });
    f.addEventListener('touchend', e => {
      if (x0 === undefined) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = undefined;
      if (dy < -60 && Math.abs(dy) > Math.abs(dx) * 1.3) { const it = this.items[this.cur]; if (it) openSwipeSheet(it, 'chat'); }
    });
    f.addEventListener('click', e => {
      if (e.target.closest('button,[data-tag],[data-prof],[data-up]')) return;
      const it = this.items[this.cur]; if (!it) return;
      const t = Date.now();
      if (t - lastTap < 280) { clearTimeout(tapT); lastTap = 0; const r = it.el.getBoundingClientRect(); this.like(it, e.clientX - r.left, e.clientY - r.top); return; }
      lastTap = t;
      tapT = setTimeout(() => { this.playing = !this.playing; it.el.classList.toggle('is-paused', !this.playing); this.sync(); }, 280);
    });
    // desktop testing: arrows
    addEventListener('keydown', e => { if (!this.active()) return; if (e.key === 'ArrowRight') this.next(); if (e.key === 'ArrowLeft') this.go(this.cur - 1); if (e.key === 'ArrowUp') openSwipeSheet(this.items[this.cur], 'chat'); });
    document.addEventListener('visibilitychange', () => this.sync());
  },
  hint() {
    const h = html(`<div class="hint"><div class="hint__row">${I('next')}Swipe left for the next video<span>Videos play one after another</span></div>
      <div class="hint__row">${I('chat')}Swipe up to chat<span>Talk to the AI character or read comments</span></div>
      <div class="hint__row">${I('heart')}Double-tap to like<span>Tap once to pause</span></div>
      <button class="am-btn am-btn--primary" data-ok>Got it</button></div>`);
    this.el.appendChild(h); this.blocked = true;
    h.querySelector('[data-ok]').onclick = () => { h.remove(); this.blocked = false; S.hint = true; save(); this.sync(); };
  },
  refreshFollow(m) {
    for (const it of this.items) if (it.p === m) { const b = it.el.querySelector('[data-follow]'); b.classList.toggle('is-on', !!S.follow[m.id]); b.innerHTML = Amorous.icon(S.follow[m.id] ? 'check' : 'plus'); }
  },
  refreshTags() { for (const it of this.items) it.el.querySelectorAll('[data-tag]').forEach(t => t.classList.toggle('is-fol', !!S.tagFollow[t.dataset.tag])); }
};
function dropLock(el) { delete el.dataset.lock; back(); }

function setFollow(m, on) {
  S.follow[m.id] = on; save(); bump(m.tags, on ? 1 : -1); Feed.refreshFollow(m);
  toast(on ? `You follow ${m.name}` : `Unfollowed ${m.name}`, { icon: on ? 'bell' : 'close' });
}

function tagMenu(t) {
  const on = !!S.tagFollow[t];
  const el = sheet(`<div style="display:flex;justify-content:center;margin:6px 0 14px">${tag(t)}</div><h2 class="am-sheet__title">${on ? 'You follow this tag' : 'Like this vibe?'}</h2>
    <p class="am-sheet__text">${on ? 'Videos with this tag show up in Following, and you get notified about new ones.' : 'Follow the tag to get more of it in your feed and a notification when new videos drop.'}</p>
    <button class="am-btn ${on ? 'am-btn--outline' : 'am-btn--primary'} am-btn--block" data-f>${on ? 'Unfollow tag' : 'Follow tag'}</button><div style="height:10px"></div>
    <button class="am-btn am-btn--ghost am-btn--block" data-less>Show less of this</button>`);
  el.querySelector('[data-f]').onclick = () => { S.tagFollow[t] = !on; if (!on) bump([t], 3); save(); Feed.refreshTags(); back(); toast(!on ? `Following #${t}` : `Unfollowed #${t}`, { icon: 'bell' }); };
  el.querySelector('[data-less]').onclick = () => { bump([t], -4); back(); toast(`You'll see less #${t}`, { icon: 'close' }); };
}

/* ================= swipe-up sheet: chat + comments ================= */
function openSwipeSheet(it, tab) {
  if (!it) return;
  const m = it.p;
  const el = sheet(`<div class="sheet__tabs"><div class="am-seg"><button class="am-seg__opt" data-s="chat">Chat with ${esc(m.name)}</button><button class="am-seg__opt" data-s="comments">Comments ${fmt(it.cc)}</button></div></div><div class="sheet-body sheet-chat"></div>`, { cls: 'sheet--tall' });
  const body = el.querySelector('.sheet-body');
  const show = s => {
    el.querySelectorAll('[data-s]').forEach(b => b.classList.toggle('is-on', b.dataset.s === s));
    if (s === 'chat') { body.innerHTML = ''; Chat.mountInto(body, m, { compact: true }); }
    else comments(body, it);
  };
  el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => show(b.dataset.s));
  show(tab);
}

function comments(body, it) {
  it.com = it.com || Array.from({ length: 10 }, () => ({ n: pick(NICKS), t: pick(COMMENTS).replace('Luna', it.p.name), l: Math.floor(rnd() * 900), on: false }));
  body.innerHTML = `<div class="sheet__scroll"></div><div class="chat__compose am-compose"><div class="compose-field"><textarea rows="1" maxlength="300" placeholder="Add a comment..."></textarea></div><button class="sendbtn" aria-label="Post">${I('send')}</button></div>`;
  const list = body.querySelector('.sheet__scroll');
  const render = () => list.innerHTML = it.com.map((c, i) => `<div class="cmt"><span class="am-avatar am-avatar--sm"><span class="am-avatar__img am-ph am-ph--${['cat', 'dog', 'cat2', 'dog2'][c.n.length % 4]}"></span></span><div class="cmt__b"><div class="cmt__n">${esc(c.n)}</div><div class="cmt__t">${esc(c.t)}</div></div><button class="ico-btn ${c.on ? 'is-on' : ''}" data-i="${i}">${I('heart')}</button></div>`).join('');
  render();
  list.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const c = it.com[b.dataset.i]; c.on = !c.on; render(); };
  const ta = body.querySelector('textarea'), sb = body.querySelector('.sendbtn');
  ta.oninput = () => sb.classList.toggle('is-on', !!ta.value.trim());
  sb.onclick = () => { const t = ta.value.trim(); if (!t) return; it.com.unshift({ n: S.name || 'you', t, l: 0 }); it.cc++; ta.value = ''; sb.classList.remove('is-on'); render(); list.scrollTop = 0; };
}

/* ================= CHAT ================= */
const Chat = {
  typing: null,
  open(m) {
    const el = html(`<section class="screen chat"><div class="chat__head"><div class="am-chathead"><button class="ico-btn" data-back aria-label="Back">${I('back')}</button>
      <span class="am-avatar am-avatar--sm" data-prof><img class="am-avatar__img" src="${avatar(m)}" alt=""><span class="am-avatar__dot"></span></span>
      <div class="am-chathead__who"><div class="am-chathead__name">${esc(m.name)}, ${m.age} ${AI}</div><div class="am-chathead__status">Online</div></div>
      <button class="callbtn" data-call>${I('video')}80 / min</button></div></div><div class="chat-body sheet-chat"></div></section>`);
    push(el);
    el.querySelector('[data-back]').onclick = back;
    el.querySelector('[data-prof]').onclick = () => openProfile(m);
    el.querySelector('[data-call]').onclick = () => S.premium ? toast('Video calls are coming soon', { icon: 'video' }) : paywall({ reason: 'Video calls with AI characters are a Premium feature.' });
    this.mountInto(el.querySelector('.chat-body'), m, {});
  },
  mountInto(host, m, { compact }) {
    if (!S.hist[m.id]) { S.hist[m.id] = [{ me: 0, t: m.hello, at: now() }]; save(); }
    S.unread[m.id] = 0; save(); Main.badge();
    host.innerHTML = `${compact ? '' : `<div class="chat__strip"><div class="am-strip">${[1, 2, 3, 4, 5].map(k => `<div class="am-locked" data-lock>${`<img src="${thumb({ id: 'st' + m.id + k, p: m, sc: SCENES[k % 6], t: k })}" alt="">`}<div class="am-locked__veil"><span class="am-locked__lock">${I('lock')}</span></div></div>`).join('')}</div>
      ${S.premium ? '' : `<button class="limit-pill" data-limit>${I('lock')}Subscribe to unlock the chat limits</button>`}</div>`}
      <div class="chat__msgs"><div class="am-msgs"></div></div>
      ${compact ? '' : `<div class="chat__offer"><div class="am-offer"><div class="am-offer__txt"><b>Exclusive!</b>${esc(m.name)} can make a personal AI video for your fantasy.</div><button class="am-btn am-btn--sm am-btn--primary" data-req>Request</button></div></div>`}
      <div class="chat__compose am-compose">${compact ? '' : `<button class="ico-btn" data-img aria-label="Photo">${I('image')}</button><button class="ico-btn" data-gift aria-label="Gift">${I('gift')}</button>`}
      <div class="compose-field"><textarea rows="1" maxlength="500" placeholder="Message ${esc(m.name)}..."></textarea></div><button class="sendbtn" aria-label="Send">${I('send')}</button></div>`;
    const msgs = host.querySelector('.am-msgs'), box = host.querySelector('.chat__msgs'), ta = host.querySelector('textarea'), sb = host.querySelector('.sendbtn');
    const render = () => {
      msgs.innerHTML = S.hist[m.id].map(x => x.media
        ? `<div class="am-bubble am-bubble--in am-bubble--media ${S.premium ? 'is-open' : ''}" data-media><img src="${thumb({ id: 'md' + m.id + x.media, p: m, sc: SCENES[x.media % 6], t: x.media })}" alt="">${S.premium ? `<span class="am-ai" style="position:absolute;top:8px;left:8px">${I('spark')}AI</span>` : `<div class="am-locked"><div class="am-locked__veil"><span class="am-locked__lock">${I('lock')}</span><span class="am-locked__cta">Subscribe to open</span></div>${AI}</div>`}</div><div class="am-bubble__time">${x.at || ''}</div>`
        : `<div class="am-bubble am-bubble--${x.me ? 'out' : 'in'}">${esc(x.t)}</div><div class="am-bubble__time ${x.me ? 'am-bubble__time--out' : ''}">${x.at || ''}</div>`).join('')
        + (this.typing === m.id ? '<div class="am-bubble am-bubble--in typing"><i></i><i></i><i></i></div>' : '');
      box.scrollTop = box.scrollHeight;
    };
    host._render = render; render();
    msgs.onclick = e => { if (e.target.closest('[data-media]') && !S.premium) paywall({ reason: 'Photos and videos in chats open with Premium.' }); };
    host.querySelectorAll('[data-lock],[data-limit],[data-img]').forEach(b => b.onclick = () => paywall({ reason: 'Unlock all photos, videos and unlimited messages.' }));
    host.querySelector('[data-req]') && (host.querySelector('[data-req]').onclick = () => requestVideo(m, render));
    host.querySelector('[data-gift]') && (host.querySelector('[data-gift]').onclick = () => openGifts(m, render));
    const grow = () => { ta.style.height = 'auto'; ta.style.height = Math.min(120, ta.scrollHeight) + 'px'; sb.classList.toggle('is-on', !!ta.value.trim()); };
    ta.oninput = grow;
    ta.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sb.click(); } };
    ta.onfocus = () => setTimeout(() => box.scrollTop = box.scrollHeight, 300);
    sb.onclick = () => {
      const t = ta.value.trim(); if (!t) return;
      if (!S.premium && (S.sent[m.id] || 0) >= FREE_MESSAGES) return paywall({ reason: `You've used your ${FREE_MESSAGES} free messages with ${m.name}.` });
      S.hist[m.id].push({ me: 1, t, at: now() }); S.sent[m.id] = (S.sent[m.id] || 0) + 1; save();
      ta.value = ''; grow(); render(); bump(fantasyToTags(t), .3);
      this.reply(m, render);
    };
  },
  reply(m, render, text) {
    this.typing = m.id; setTimeout(render, 400);
    setTimeout(() => {
      this.typing = null; const h = S.hist[m.id];
      h.push({ me: 0, t: text || pick(REPLIES).replace('you', S.name && rnd() < .3 ? S.name : 'you'), at: now() });
      if (!text && h.filter(x => x.me).length % 3 === 0) h.push({ me: 0, media: h.length, at: now() });
      save(); render();
    }, 1400 + rnd() * 900);
  }
};

function requestVideo(m, render) {
  const el = sheet(`<h2 class="am-sheet__title">Request a video</h2><p class="am-sheet__text">${esc(m.name)} will make an AI video for you.</p>
    <div class="ob__list" style="margin-bottom:20px"><button class="am-choice is-on" data-v="std"><span class="am-choice__body"><span class="am-choice__title">Standard</span><span class="am-choice__sub">A video from ${esc(m.name)}'s collection</span></span><b>Free</b></button>
    <button class="am-choice" data-v="pro"><span class="am-choice__body"><span class="am-choice__title">Premium</span><span class="am-choice__sub">A personal video made for your fantasy</span></span><span class="am-coins">${I('coin')}99</span></button></div>
    <button class="am-btn am-btn--primary am-btn--block" data-go>Request video</button>`);
  let v = 'std';
  el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { v = b.dataset.v; el.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('is-on', x === b)); });
  el.querySelector('[data-go]').onclick = () => {
    if (v === 'pro') { if (S.coins < 99) return buyCoins(); S.coins -= 99; }
    S.hist[m.id].push({ me: 1, t: v === 'pro' ? '🎬 Requested a personal video' : '🎬 Requested a video', at: now() }); save(); back(); render();
    Chat.reply(m, render, v === 'pro' ? "Ooh, a personal one. Tell me every detail of your fantasy and I'll start." : 'Here you go, one of my favourites.');
    if (v === 'std') setTimeout(() => { S.hist[m.id].push({ me: 0, media: Date.now() % 97, at: now() }); save(); render(); }, 2600);
  };
}

/* ================= gifts, coins, paywall, ad ================= */
function openGifts(m, render) {
  let g = GIFTS[0];
  const el = sheet(`<h2 class="am-sheet__title">Send a gift</h2><div class="wallet"><span>to ${esc(m.name)} ${AI}</span><span class="am-coins">${I('coin')}<span data-bal>${S.coins}</span></span></div>
    <div class="gifts">${GIFTS.map((x, i) => `<button class="gift ${i ? '' : 'is-on'}" data-g="${x.id}"><b>${x.e}</b><span>${x.name}</span><span class="am-coins">${I('coin', 14)}${x.c}</span></button>`).join('')}</div>
    <button class="am-btn am-btn--primary am-btn--block" data-send>Send gift</button><button class="am-btn am-btn--ghost am-btn--block" data-buy>Get coins</button>`);
  el.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { g = GIFTS.find(x => x.id === b.dataset.g); el.querySelectorAll('[data-g]').forEach(x => x.classList.toggle('is-on', x === b)); });
  el.querySelector('[data-buy]').onclick = buyCoins;
  el.querySelector('[data-send]').onclick = () => {
    if (S.coins < g.c) return buyCoins();
    S.coins -= g.c; if (!S.hist[m.id]) S.hist[m.id] = [{ me: 0, t: m.hello, at: now() }];
    S.hist[m.id].push({ me: 1, t: `${g.e} Sent a ${g.name}`, at: now() }); save(); back();
    toast(`${g.e} ${g.name} sent to ${m.name}`, { icon: 'gift' });
    Chat.reply(m, render || (() => { }), `A ${g.name.toLowerCase()} for me? You know how to make me smile ${g.e}`);
  };
}

function buyCoins() {
  const packs = [[100, '1.99$'], [550, '8.99$'], [1200, '17.99$']];
  const el = sheet(`<div class="am-sheet__icon" style="background:rgba(255,225,77,.15);color:var(--yellow)">${I('coin')}</div><h2 class="am-sheet__title">Get coins</h2><p class="am-sheet__text">Coins pay for gifts, personal videos and calls. Balance: <b class="am-coins">${S.coins}</b></p>
    <div class="ob__list">${packs.map(([c, p]) => `<button class="am-choice" data-c="${c}"><span class="am-choice__body"><span class="am-choice__title am-coins">${I('coin')}${c} coins</span></span><b>${p}</b></button>`).join('')}</div>
    <p class="demo-note">Demo: no payment is taken.</p>`);
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { S.coins += +b.dataset.c; save(); back(); toast(`+${b.dataset.c} coins`, { icon: 'coin' }); $$('[data-bal]').forEach(x => x.textContent = S.coins); });
}

function paywall({ reason, onDone } = {}) {
  let plan = 'm', ok = false;
  const el = sheet(`<div class="am-sheet__icon">${I('crown')}</div><h2 class="am-sheet__title">Go Premium to continue</h2><p class="am-sheet__text">${esc(reason || 'Get the full amorous.tv experience.')}</p>
    <ul class="am-perks"><li>${I('check')}Unlimited videos, no ads</li><li>${I('check')}Unlimited chats with AI characters</li><li>${I('check')}All photos and videos unlocked</li><li>${I('check')}200 coins every month</li></ul>
    <div class="am-plans"><button class="am-plan is-on" data-p="m"><div class="am-plan__name">Monthly</div><div class="am-plan__price">19.99$</div><div class="am-plan__per">per month</div></button>
    <button class="am-plan" data-p="y"><span class="am-badge am-badge--new">Save 58%</span><div class="am-plan__name">Yearly</div><div class="am-plan__price">99.99$</div><div class="am-plan__per">8.33$ / month</div></button></div>
    <button class="am-btn am-btn--primary am-btn--block" data-sub>Subscribe for 19.99$</button><p class="demo-note">Demo: no payment is taken. Cancel any time.</p>`, { onClose: () => onDone && onDone(ok) });
  el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { plan = b.dataset.p; el.querySelectorAll('[data-p]').forEach(x => x.classList.toggle('is-on', x === b)); el.querySelector('[data-sub]').textContent = `Subscribe for ${plan === 'm' ? '19.99$' : '99.99$'}`; });
  el.querySelector('[data-sub]').onclick = () => {
    ok = true; S.premium = true; S.coins += 200; save(); back(); toast("You're Premium now", { icon: 'crown' });
    $$('.chat-body,.sheet-chat').forEach(h => { const p = h.closest('.screen,.layer'); h._render && h._render(); p?.querySelectorAll('.limit-pill').forEach(x => x.remove()); });
  };
}

function playAd(done) {
  const el = html(`<div class="adscreen"><div class="am-ad__media"><canvas></canvas><div class="am-ad__top"><span class="am-ad__label">AD</span>
    <div class="am-ad__timer"><svg width="48" height="48" viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="rgba(0,0,0,.5)" stroke="rgba(255,255,255,.2)" stroke-width="3"/><circle data-ring cx="24" cy="24" r="21" fill="none" stroke="var(--yellow)" stroke-width="3" stroke-dasharray="132" stroke-dashoffset="0" stroke-linecap="round"/></svg><b data-sec>${AD_SECONDS}</b></div></div>
    <div class="ad-copy"><b>Biscuit's Bakery</b><span>Fresh treats delivered in 30 minutes. (Sample ad)</span></div></div>
    <div class="am-ad__bar"><i data-bar style="width:0"></i></div>
    <div class="am-ad__foot"><button class="am-btn am-btn--block" data-continue disabled>Continue in ${AD_SECONDS}s</button><p class="am-ad__note">Ads keep amorous.tv free. Go Premium to remove them.</p></div></div>`);
  el.dataset.lock = 1; push(el);
  animate(el.querySelector('canvas'), mkItem(byId.biscuit, 'snack'));
  let left = AD_SECONDS; const btn = el.querySelector('[data-continue]');
  const iv = setInterval(() => {
    left--; el.querySelector('[data-sec]').textContent = Math.max(0, left);
    el.querySelector('[data-ring]').setAttribute('stroke-dashoffset', String(132 * (AD_SECONDS - left) / AD_SECONDS));
    el.querySelector('[data-bar]').style.width = ((AD_SECONDS - left) / AD_SECONDS * 100) + '%';
    if (left > 0) btn.textContent = `Continue in ${left}s`;
    else { clearInterval(iv); btn.disabled = false; btn.className = 'am-btn am-btn--primary am-btn--block'; btn.textContent = 'Continue'; }
  }, 1000);
  btn.onclick = () => { delete el.dataset.lock; back(); done(); };
}

/* ================= MODEL PROFILE ================= */
function openProfile(m) {
  const posts = Array.from({ length: 9 }, (_, k) => mkItem(m, SCENES[k % 6]));
  const el = html(`<section class="screen"><div class="scroll"><div class="prof__cover"><canvas></canvas><div class="prof__bar"><button class="am-icon-btn am-icon-btn--glass" data-back aria-label="Back">${I('back')}</button><button class="am-icon-btn am-icon-btn--glass" data-more aria-label="More">${I('more')}</button></div></div>
    <div class="prof__id"><div class="prof__row"><span class="am-avatar am-avatar--lg am-avatar--ring"><img class="am-avatar__img" src="${avatar(m)}" alt=""><span class="am-avatar__dot"></span></span>
      <div class="prof__actions"><button class="am-btn am-btn--secondary am-btn--sm" data-msg>${I('chat')}Message</button><button class="am-btn am-btn--sm am-btn--outline" data-gift>${I('gift')}</button></div></div>
      <div class="prof__name">${esc(m.name)}, ${m.age} ${AI}</div><div class="prof__seen">● Online now</div>
      <p class="prof__bio">${esc(m.bio)}</p>
      <div class="stats"><div><b>${fmt(m.f + (S.follow[m.id] ? 1 : 0))}</b><span>Followers</span></div><div><b>${fmt(m.f * 23)}</b><span>Likes</span></div><div><b>${posts.length * 14}</b><span>Videos</span></div></div>
      <div class="prof__tags">${m.tags.map(t => tag(t, 'am-tag--sm')).join('')}</div>
      <button class="am-btn am-btn--block" data-follow></button>
      <div class="am-fine" style="text-align:left">AI character. Fictional adult (18+). Not a real person.</div></div>
    <div class="ptabs"><button class="ptab is-on" data-pt="posts" aria-label="Posts">${I('play')}</button><button class="ptab" data-pt="photos" aria-label="Photos">${I('image')}</button><button class="ptab" data-pt="videos" aria-label="Videos">${I('video')}</button><button class="ptab" data-pt="streams" aria-label="Streams">${I('fire')}</button></div>
    <div class="pcount"></div><div class="pgrid"></div><div style="height:calc(var(--sb) + 24px)"></div></div></section>`);
  push(el);
  animate(el.querySelector('.prof__cover canvas'), mkItem(m, 'butterfly'));
  el.querySelector('[data-back]').onclick = back;
  el.querySelector('[data-more]').onclick = () => toast('Report and block are coming soon', { icon: 'more' });
  el.querySelector('[data-msg]').onclick = () => Chat.open(m);
  el.querySelector('[data-gift]').onclick = () => openGifts(m);
  const fb = el.querySelector('[data-follow]');
  const upd = () => { const on = !!S.follow[m.id]; fb.className = 'am-btn am-btn--block ' + (on ? 'am-btn--outline' : 'am-btn--primary'); fb.innerHTML = on ? `${I('check')}Following` : 'Follow for free'; };
  upd(); fb.onclick = () => { setFollow(m, !S.follow[m.id]); upd(); };
  el.querySelectorAll('.prof__tags [data-tag]').forEach(t => t.onclick = () => tagMenu(t.dataset.tag));
  const grid = el.querySelector('.pgrid'), cnt = el.querySelector('.pcount');
  const lock = (src, label = 'Unlock') => `<div class="am-locked"><img src="${src}" alt=""><div class="am-locked__veil"><span class="am-locked__lock">${I('lock')}</span><span class="am-locked__cta">${label}</span></div></div>`;
  const show = t => {
    el.querySelectorAll('[data-pt]').forEach(b => b.classList.toggle('is-on', b.dataset.pt === t));
    grid.className = 'pgrid' + (t === 'streams' ? ' pgrid--2' : '');
    if (t === 'posts') { cnt.textContent = `${posts.length} posts`; grid.innerHTML = posts.map((p, k) => `<div class="pcell" data-k="${k}"><img src="${thumb(p)}" alt=""><span class="am-views">${I('play', 14)}${fmt(p.views)}</span></div>`).join(''); }
    if (t === 'photos') { cnt.textContent = '58 photos'; grid.innerHTML = Array.from({ length: 12 }, (_, k) => { const src = thumb({ id: 'ph' + m.id + k, p: m, sc: SCENES[(k + 2) % 6], t: k * .7 }); return `<div class="pcell" data-lock>${k < 3 || S.premium ? `<img src="${src}" alt="">` : lock(src)}</div>`; }).join(''); }
    if (t === 'videos') { cnt.textContent = '24 premium videos'; grid.innerHTML = Array.from({ length: 9 }, (_, k) => { const src = thumb({ id: 'pv' + m.id + k, p: m, sc: SCENES[(k + 4) % 6], t: k * .5 }); return `<div class="pcell" data-lock>${S.premium ? `<img src="${src}" alt=""><span class="am-views">${I('play', 14)}${fmt(9000 + k * 1700)}</span>` : lock(src, 'Premium')}</div>`; }).join(''); }
    if (t === 'streams') { cnt.textContent = '6 stream replays'; grid.innerHTML = Array.from({ length: 6 }, (_, k) => { const src = thumb({ id: 'ps' + m.id + k, p: m, sc: SCENES[k % 6], t: k }); return `<div class="pcell" data-lock>${S.premium ? `<img src="${src}" alt="">` : lock(src, 'Replay')}<span class="am-badge am-badge--live">Replay</span></div>`; }).join(''); }
    grid.querySelectorAll('[data-k]').forEach(c => c.onclick = () => { const it = posts[+c.dataset.k]; closeAll(); Main.go('home'); const fresh = mkItem(m, it.sc, it.tags); Feed.insertNext(fresh); setTimeout(() => Feed.next(), 50); });
    grid.querySelectorAll('[data-lock]').forEach(c => c.onclick = () => { if (!S.premium && c.querySelector('.am-locked')) paywall({ reason: `Unlock all of ${m.name}'s photos, videos and stream replays.`, onDone: ok => ok && show(t) }); });
  };
  el.querySelectorAll('[data-pt]').forEach(b => b.onclick = () => show(b.dataset.pt));
  show('posts');
}

/* ================= OTHER TABS ================= */
const FANTASIES = [
  { t: 'Hotel bar stranger', s: 'A look across the bar, then a room key.', tags: ['Roleplay', 'Teasing'], m: 'luna', b: 'top' },
  { t: 'Boss after hours', s: 'The office is empty. The rules are not.', tags: ['Dominant', 'Power games'], m: 'ginger', b: 'new' },
  { t: 'Masquerade night', s: 'Masks on. Names off.', tags: ['Cosplay', 'Voyeur'], m: 'shadow' },
  { t: 'Massage that goes further', s: 'Warm oil and slow hands.', tags: ['Massage', 'Sensual'], m: 'tofu', b: 'new' },
  { t: 'Yes, ma\'am', s: 'Follow every instruction. Get rewarded.', tags: ['Submissive', 'Praise'], m: 'bagel' },
  { t: 'Superhero after the fight', s: 'Capes come off at midnight.', tags: ['Cosplay', 'Romantic'], m: 'biscuit' }
];

const Tabs = {
  explore() {
    let seg = 'members', filter = null;
    const el = html(`<div class="screen"><div class="scroll with-nav"><div class="page-head"><h1 class="am-title-1">Explore</h1><div class="am-seg"><button class="am-seg__opt is-on" data-s="members">Members</button><button class="am-seg__opt" data-s="fantasies">Fantasies</button></div></div>
      <div class="hero"></div><div class="chips-row"></div><div class="xlist"></div></div></div>`);
    const hero = el.querySelector('.hero'), chips = el.querySelector('.chips-row'), list = el.querySelector('.xlist');
    const allTags = Object.keys(TAGS);
    const render = () => {
      el.querySelectorAll('[data-s]').forEach(b => b.classList.toggle('is-on', b.dataset.s === seg));
      chips.innerHTML = `<button class="am-chip ${filter ? '' : 'is-on'}" data-f="">All</button>` + allTags.map(t => `<button class="am-chip ${filter === t ? 'is-on' : ''}" data-f="${t}">${t}</button>`).join('');
      if (seg === 'members') {
        const ms = topModels(6);
        hero.innerHTML = ms.slice(0, 3).map((m, i) => `<div class="hero__card" data-m="${m.id}"><img src="${thumb({ id: 'hx' + m.id, p: m, sc: SCENES[i + 1], t: 1 })}" alt=""><div class="hero__top"><span class="am-badge ${i ? 'am-badge--new' : 'am-badge--top'}">${i ? 'New' : 'Top'}</span>${AI}</div><div class="hero__bot"><div class="t">${esc(m.name)}, ${m.age}</div><div class="s">${esc(m.quote)}</div><button class="am-btn am-btn--primary am-btn--sm">View profile</button></div></div>`).join('');
        const rows = MODELS.filter(m => !filter || m.tags.includes(filter));
        list.innerHTML = rows.map(m => `<div class="xcard" data-m="${m.id}"><div class="xcard__img"><img src="${thumb({ id: 'xl' + m.id, p: m, sc: 'ball', t: 2 })}" alt="">${AI}</div><div class="xcard__b"><div class="xcard__t">${esc(m.name)}, ${m.age}</div><div class="xcard__s">${esc(m.bio)}</div><div class="xcard__tags">${m.tags.slice(0, 2).map(t => tag(t, 'am-tag--sm')).join('')}</div></div></div>`).join('') || '<p class="am-muted">No one with this tag yet.</p>';
      } else {
        hero.innerHTML = FANTASIES.slice(0, 3).map((f, i) => `<div class="hero__card" data-fx="${i}"><img src="${thumb({ id: 'hf' + i, p: byId[f.m], sc: SCENES[i + 2], t: 1 })}" alt=""><div class="hero__top"><span class="am-badge ${f.b === 'new' ? 'am-badge--new' : 'am-badge--top'}">${f.b || 'Top'}</span>${AI}</div><div class="hero__bot"><div class="t">${esc(f.t)}</div><div class="s">${esc(f.s)}</div><button class="am-btn am-btn--primary am-btn--sm">Get matches</button></div></div>`).join('');
        const rows = FANTASIES.map((f, i) => [f, i]).filter(([f]) => !filter || f.tags.includes(filter));
        list.innerHTML = rows.map(([f, i]) => `<div class="xcard" data-fx="${i}"><div class="xcard__img"><img src="${thumb({ id: 'fl' + i, p: byId[f.m], sc: SCENES[i % 6], t: 2 })}" alt="">${AI}</div><div class="xcard__b"><div class="xcard__t">${esc(f.t)}</div><div class="xcard__s">${esc(f.s)}</div><div class="xcard__tags">${f.tags.map(t => tag(t, 'am-tag--sm')).join('')}</div></div></div>`).join('') || '<p class="am-muted">No fantasies with this tag yet.</p>';
      }
      el.querySelectorAll('[data-m]').forEach(c => c.onclick = () => openProfile(byId[c.dataset.m]));
      el.querySelectorAll('[data-fx]').forEach(c => c.onclick = () => { const f = FANTASIES[+c.dataset.fx]; bump(f.tags, 2); matchFlow({ done: () => Main.go('chats') }); });
      chips.querySelectorAll('[data-f]').forEach(c => c.onclick = () => { filter = c.dataset.f || null; render(); });
    };
    el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { seg = b.dataset.s; render(); });
    render(); return el;
  },
  fantasy() {
    const el = html(`<div class="screen fantasy-scr ob"><div class="scroll with-nav pad top-safe"><div class="am-row" style="justify-content:space-between"><img src="design-system/assets/logos/amorous-wordmark.svg" alt="amorous.tv" height="22"><span class="am-coins">${I('coin')}${S.coins}</span></div>
      <h1 class="am-display">Hi, ${esc(S.name || 'there')}!</h1><p class="am-body-lg am-muted" style="margin:0 0 20px">Set your fantasy for today and we'll find AI characters for it.</p>
      <div class="am-label-s">Quick start</div><div class="ob__chips">${QUICK_START.map(q => `<button class="am-chip am-chip--suggest">${q}</button>`).join('')}</div>
      <div class="am-fantasy"><textarea maxlength="500" placeholder="Tell us what you're in the mood for..."></textarea><div class="am-fantasy__bar"><span class="am-fantasy__count">0/500</span><button class="am-icon-btn" data-mic aria-label="Voice">${I('mic')}</button><button class="am-icon-btn am-fantasy__send" data-go aria-label="Find matches">${I('send')}</button></div></div>
      ${topTags().length ? `<div class="am-label-s" style="margin-top:24px">Your taste so far</div><div class="tagcloud">${topTags(8).map(t => tag(t, 'am-tag--sm')).join('')}</div>` : ''}</div></div>`);
    const w = el.querySelector('.am-fantasy'), ta = w.querySelector('textarea'), n = w.querySelector('.am-fantasy__count');
    const upd = () => { n.textContent = ta.value.length + '/500'; w.classList.toggle('has-text', !!ta.value.trim()); ta.style.height = 'auto'; ta.style.height = Math.max(96, ta.scrollHeight) + 'px'; };
    ta.oninput = upd;
    el.querySelectorAll('.am-chip--suggest').forEach(c => c.onclick = () => { ta.value = c.textContent; upd(); });
    el.querySelector('[data-mic]').onclick = () => toast('Voice input is coming soon', { icon: 'mic' });
    el.querySelector('[data-go]').onclick = () => { const t = ta.value.trim(); if (!t) return ta.focus(); S.fantasy = t; bump(fantasyToTags(t), 2.5); matchFlow({ done: () => Main.go('chats') }); };
    el.querySelectorAll('[data-tag]').forEach(t => t.onclick = () => tagMenu(t.dataset.tag));
    return el;
  },
  chats() {
    const ids = Object.keys(S.hist).filter(id => byId[id]);
    const last = id => S.hist[id][S.hist[id].length - 1];
    const el = html(`<div class="screen"><div class="scroll with-nav"><div class="page-head"><h1 class="am-title-1">Chats</h1><span class="am-coins">${I('coin')}${S.coins}</span></div>
      ${S.matches.length ? `<div class="section-t">New matches</div><div class="newmatches">${S.matches.map(id => byId[id]).map(m => `<div class="nm" data-c="${m.id}"><span class="am-avatar am-avatar--ring"><img class="am-avatar__img" src="${avatar(m)}" alt=""></span>${esc(m.name)}</div>`).join('')}</div>` : ''}
      <div class="section-t">Messages</div><div class="chatlist">${ids.length ? ids.map(id => { const m = byId[id], l = last(id), u = S.unread[id] || 0; return `<div class="am-chatrow ${u ? 'is-unread' : ''}" data-c="${id}"><span class="am-avatar"><img class="am-avatar__img" src="${avatar(m)}" alt=""><span class="am-avatar__dot"></span></span><div class="am-chatrow__body"><div class="am-chatrow__name">${esc(m.name)} ${AI}</div><div class="am-chatrow__prev">${l.media ? '📷 Photo' : esc((l.me ? 'You: ' : '') + l.t)}</div></div><div class="am-chatrow__meta">${l.at || ''}${u ? `<span class="am-count">${u}</span>` : ''}</div></div>`; }).join('')
        : `<div class="pad" style="padding-top:24px"><h2 class="am-title-2">No chats yet</h2><p class="am-muted">Swipe up on any video to start talking.</p><button class="am-btn am-btn--primary" data-feed>Go to feed</button></div>`}</div></div></div>`);
    el.querySelectorAll('[data-c]').forEach(r => r.onclick = () => { Chat.open(byId[r.dataset.c]); });
    el.querySelector('[data-feed]') && (el.querySelector('[data-feed]').onclick = () => Main.go('home'));
    return el;
  },
  me() {
    const fol = MODELS.filter(m => S.follow[m.id]), ft = Object.keys(S.tagFollow).filter(t => S.tagFollow[t]);
    const el = html(`<div class="screen"><div class="scroll with-nav pad top-safe"><h1 class="am-title-1" style="margin:8px 0 16px">Profile</h1>
      <div class="me__card"><div class="me__av">${esc((S.name || '?')[0].toUpperCase())}</div><div class="grow"><div class="am-title-2">${esc(S.name || 'Guest')}</div><div class="am-muted" style="font-size:13px">Adult (18+) · ${S.premium ? 'Premium' : 'Free plan'}</div></div><span class="am-coins">${I('coin')}${S.coins}</span></div>
      ${S.premium ? '' : `<div class="premium-card"><b>Go Premium</b><p>Unlimited videos without ads, unlimited chats, every photo unlocked.</p><button class="am-btn am-btn--md" data-prem>See plans</button></div>`}
      <div class="am-label-s" style="margin-top:24px">Your taste</div><div class="tagcloud">${(topTags(10).length ? topTags(10) : ['Sensual', 'Teasing']).map(t => tag(t, 'am-tag--sm')).join('')}</div>
      <div class="me__list">
        <button class="me__row" data-r="following">${I('heart')}<span>Following</span><small>${fol.length} characters · ${ft.length} tags</small></button>
        <button class="me__row" data-r="coins">${I('coin')}<span>Get coins</span><small>${S.coins}</small></button>
        <button class="me__row" data-r="notif">${I('bell')}<span>Notifications</span><small>${S.notif ? 'On' : 'Off'}</small></button>
        <button class="me__row" data-r="prefs">${I('settings')}<span>Change my preferences</span>${I('next')}</button>
        <button class="me__row" data-r="install">${I('plus')}<span>Add to Home Screen</span>${I('next')}</button>
        <button class="me__row" data-r="reset">${I('close')}<span>Reset demo</span></button></div>
      <p class="am-fine" style="margin:20px 0">All characters, videos, photos and chats on amorous.tv are AI-generated. Characters are fictional adults (18+) and do not depict real people.</p></div></div>`);
    const r = (k, f) => el.querySelector(`[data-r="${k}"]`).onclick = f;
    el.querySelector('[data-prem]') && (el.querySelector('[data-prem]').onclick = () => paywall({ onDone: ok => ok && Main.go('me') }));
    r('following', () => { const s = sheet(`<h2 class="am-sheet__title">Following</h2><div class="sheet__scroll" style="max-height:60vh"><div class="ob__list">${MODELS.map(m => `<div class="person"><span class="am-avatar am-avatar--sm"><img class="am-avatar__img" src="${avatar(m)}" alt=""></span><span class="person__name">${esc(m.name)} <small>${m.age}</small> ${AI}</span><button class="am-btn am-btn--sm ${S.follow[m.id] ? 'am-btn--outline' : 'am-btn--primary'}" data-f="${m.id}">${S.follow[m.id] ? 'Following' : 'Follow'}</button></div>`).join('')}</div>${ft.length ? `<div class="am-label-s" style="margin-top:20px">Tags</div><div class="tagcloud">${ft.map(t => tag(t, 'am-tag--sm')).join('')}</div>` : ''}</div>`, { onClose: () => setTimeout(() => Main.go('me'), 230) });
      s.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const m = byId[b.dataset.f], on = !S.follow[m.id]; S.follow[m.id] = on; save(); Feed.refreshFollow(m); b.textContent = on ? 'Following' : 'Follow'; b.className = 'am-btn am-btn--sm ' + (on ? 'am-btn--outline' : 'am-btn--primary'); });
      s.querySelectorAll('[data-tag]').forEach(t => t.onclick = () => tagMenu(t.dataset.tag)); });
    r('coins', buyCoins);
    r('notif', async () => { if (!('Notification' in window)) return toast('Add amorous.tv to your Home Screen to get notifications', { icon: 'bell', ms: 3500 }); const p = await Notification.requestPermission(); S.notif = p === 'granted'; save(); Main.go('me'); });
    r('prefs', () => { S.cats = []; S.acts = []; save(); closeAll(); obHasFantasy(); });
    r('install', installHelp);
    r('reset', () => { try { localStorage.removeItem(KEY); } catch (e) { } S = Object.assign({}, DEF); closeAll(); obGate(); });
    el.querySelectorAll('.tagcloud [data-tag]').forEach(t => t.onclick = () => tagMenu(t.dataset.tag));
    return el;
  }
};

/* ================= PWA ================= */
let deferredInstall = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; });
function installHelp() {
  if (deferredInstall) { deferredInstall.prompt(); deferredInstall = null; return; }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  sheet(`<div class="am-sheet__icon">${I('plus')}</div><h2 class="am-sheet__title">Add to Home Screen</h2><p class="am-sheet__text">${ios ? 'In Safari tap the Share icon at the bottom, then “Add to Home Screen”.' : 'Open your browser menu (⋮) and tap “Install app” or “Add to Home screen”.'}</p>`);
}
try { if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { }); } catch (e) { }

/* ================= boot ================= */
loadMedia().finally(() => { if (!S.age) obGate(); else if (!S.onb) obWelcome(); else Main.mount(); });
