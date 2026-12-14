/* @ds-bundle: {"format":4,"namespace":"Amorous","components":[]} */
/* Amorous design system — vanilla helpers (no React needed). Markup + classes live in bundle.css. */
(function () {
  var ICONS = __ICONS__;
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
