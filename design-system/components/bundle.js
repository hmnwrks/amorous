/* @ds-bundle: {"format":4,"namespace":"Amorous","components":[]} */
/* Amorous design system — vanilla helpers (no React needed). Markup + classes live in bundle.css. */
(function () {
  var ICONS = {"home": "<path d=\"M3.5 10.5 12 3.5l8.5 7\"/><path d=\"M5.5 9v11h13V9\"/><path d=\"M10 20v-5.5h4V20\"/>", "explore": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"m15.5 8.5-2 5-5 2 2-5z\"/>", "spark": "<path d=\"M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z\"/><path d=\"M19 15.5c.3 1.7 1.1 2.5 2.5 2.8-1.4.3-2.2 1.1-2.5 2.7-.3-1.6-1.1-2.4-2.5-2.7 1.4-.3 2.2-1.1 2.5-2.8z\"/>", "fire": "<path d=\"M12 21c-3.6 0-6.5-2.6-6.5-6.3 0-3.3 2.2-5.2 3.5-7.2.4 1.6 1.2 2.6 2.3 3 .2-3 1.6-5.6 3.7-7 .3 3 2.2 4.8 3.3 6.7.8 1.3 1.2 2.7 1.2 4.4C19 18.4 15.9 21 12 21z\"/><path d=\"M12 21c-1.6 0-2.8-1.1-2.8-2.8 0-1.6 1.2-2.6 2.8-4.2 1.6 1.6 2.8 2.6 2.8 4.2 0 1.7-1.2 2.8-2.8 2.8z\"/>", "chat": "<path d=\"M20.5 11.5c0 4.1-3.8 7.5-8.5 7.5-1.2 0-2.4-.2-3.4-.6L4 20l1.3-3.6C4.1 15 3.5 13.3 3.5 11.5 3.5 7.4 7.3 4 12 4s8.5 3.4 8.5 7.5z\"/>", "user": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"m20 20-4.2-4.2\"/>", "bell": "<path d=\"M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z\"/><path d=\"M10 20.5a2.2 2.2 0 0 0 4 0\"/>", "heart": "<path d=\"M12 20s-7.5-4.4-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.6 12 20 12 20z\"/>", "gift": "<rect x=\"3.5\" y=\"8.5\" width=\"17\" height=\"4\" rx=\"1\"/><path d=\"M5 12.5v8h14v-8M12 8.5v12\"/><path d=\"M12 8.5c-1-2.8-4.5-4-5.2-2-.6 1.7 2 2 5.2 2zM12 8.5c1-2.8 4.5-4 5.2-2 .6 1.7-2 2-5.2 2z\"/>", "video": "<rect x=\"3\" y=\"6.5\" width=\"12.5\" height=\"11\" rx=\"2.5\"/><path d=\"m15.5 10.5 5.5-3v9l-5.5-3\"/>", "image": "<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"3\"/><circle cx=\"9\" cy=\"10\" r=\"1.7\"/><path d=\"m4 17.5 5-4.5 4 3.5 2.5-2 4.5 3.5\"/>", "mic": "<rect x=\"9\" y=\"3.5\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5\"/>", "send": "<path d=\"M20.5 3.5 10 14\"/><path d=\"m20.5 3.5-6.5 17-4-6.5-6.5-4z\"/>", "plus": "<path d=\"M12 5v14M5 12h14\"/>", "check": "<path d=\"m5 12.5 4.5 4.5L19 7.5\"/>", "close": "<path d=\"M6 6l12 12M18 6 6 18\"/>", "lock": "<rect x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"2.5\"/><path d=\"M8 10.5V8a4 4 0 0 1 8 0v2.5\"/><path d=\"M12 14.5v2\"/>", "play": "<path d=\"M8 5.5v13l10.5-6.5z\"/>", "back": "<path d=\"m15 5-7 7 7 7\"/>", "next": "<path d=\"m9 5 7 7-7 7\"/>", "coin": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M14.5 9.2c-.6-.8-1.5-1.2-2.5-1.2-1.6 0-2.7.8-2.7 2s1.1 1.7 2.7 2 2.8.8 2.8 2-1.2 2-2.8 2c-1.1 0-2-.4-2.6-1.2M12 6.5V8M12 16v1.5\"/>", "crown": "<path d=\"M4 8l4 4 4-6.5 4 6.5 4-4-1.5 10h-13z\"/><path d=\"M5.5 20h13\"/>", "eye": "<path d=\"M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z\"/><circle cx=\"12\" cy=\"12\" r=\"2.8\"/>", "filter": "<path d=\"M4 6.5h16M7 12h10M10 17.5h4\"/>", "settings": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M6 18l1.6-1.6M16.4 7.6 18 6\"/>", "more": "<circle cx=\"5.5\" cy=\"12\" r=\"1.2\"/><circle cx=\"12\" cy=\"12\" r=\"1.2\"/><circle cx=\"18.5\" cy=\"12\" r=\"1.2\"/>", "volume-off": "<path d=\"M4 9.5h3.5L12 5.5v13l-4.5-4H4z\"/><path d=\"m16 9.5 5 5M21 9.5l-5 5\"/>"};
  function icon(name, size) {
    var p = ICONS[name]; if (!p) return '';
    size = size || 24;
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }
  var LEVELS = [
    ['Light', '"Let\'s start slow. Just talk to me."'],
    ['Flirty', '"A little teasing never hurt anyone."'],
    ['Spicy', '"I\'ll take the lead — and you\'ll love every minute."'],
    ['Hard', '"No more holding back. Tell me your limits."']
  ];
  function single(sel, root) {
    root.querySelectorAll(sel).forEach(function (b) {
      b.addEventListener('click', function () {
        b.parentNode.querySelectorAll(sel).forEach(function (x) { x.classList.remove('is-on'); });
        b.classList.add('is-on');
      });
    });
  }
  function hydrate(root) {
    root = root || document;
    root.querySelectorAll('[data-icon-grid]').forEach(function (g) {
      g.innerHTML = Object.keys(ICONS).map(function (n) {
        return '<div style="width:76px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 0;border-radius:12px;background:var(--surface-1)">' + icon(n, 26) + '<span style="font-size:10px;line-height:12px;color:var(--text-muted)">' + n + '</span></div>';
      }).join('');
    });
    root.querySelectorAll('i[data-icon]').forEach(function (i) { i.innerHTML = icon(i.getAttribute('data-icon')); });
    root.querySelectorAll('[data-toggle]').forEach(function (c) { c.addEventListener('click', function () { c.classList.toggle('is-on'); }); });
    root.querySelectorAll('.am-chip:not(.am-chip--suggest):not(.am-chip--picked), .am-rail__item').forEach(function (c) {
      c.addEventListener('click', function () { c.classList.toggle('is-on'); });
    });
    root.querySelectorAll('.am-chip--suggest').forEach(function (c) {
      c.addEventListener('click', function () {
        var f = document.querySelector('[data-fantasy] textarea'); if (!f) return;
        f.value = c.textContent; f.dispatchEvent(new Event('input'));
      });
    });
    single('.am-toptabs__tab', root); single('.am-seg__opt', root); single('.am-plan', root);
    root.querySelectorAll('.am-avatar__follow').forEach(function (b) {
      b.addEventListener('click', function () { b.classList.toggle('is-on'); b.innerHTML = icon(b.classList.contains('is-on') ? 'check' : 'plus'); });
    });
    root.querySelectorAll('[data-fantasy]').forEach(function (w) {
      var t = w.querySelector('textarea'), n = w.querySelector('.am-fantasy__count');
      t.addEventListener('input', function () {
        n.textContent = t.value.length + '/500';
        w.classList.toggle('has-text', t.value.trim().length > 0);
        t.style.height = 'auto'; t.style.height = Math.max(96, t.scrollHeight) + 'px';
      });
    });
    root.querySelectorAll('[data-slider]').forEach(function (s) {
      var r = s.querySelector('input'), lv = s.querySelector('.am-slider__level'), q = s.querySelector('[data-slider-quote]');
      function upd() { var L = LEVELS[+r.value]; lv.textContent = L[0]; if (q) q.textContent = L[1]; }
      r.addEventListener('input', upd); upd();
    });
    root.querySelectorAll('.am-ad').forEach(function (ad) {
      var total = 15, left = 9, ring = ad.querySelector('[data-ring]'), sec = ad.querySelector('[data-sec]'), bar = ad.querySelector('[data-bar]'), btn = ad.querySelector('[data-continue]');
      function draw() {
        sec.textContent = left; ring.setAttribute('stroke-dashoffset', String(132 * left / total));
        bar.style.width = ((total - left) / total * 100) + '%';
        if (left > 0) { btn.disabled = true; btn.className = 'am-btn am-btn--block'; btn.textContent = 'Continue in ' + left + 's'; }
        else { btn.disabled = false; btn.className = 'am-btn am-btn--primary am-btn--block'; btn.textContent = 'Continue'; }
      }
      draw();
      var t = setInterval(function () { left = left > 0 ? left - 1 : 9; draw(); }, 1000);
    });
  }
  window.Amorous = { icons: ICONS, icon: icon, hydrate: hydrate };
})();
