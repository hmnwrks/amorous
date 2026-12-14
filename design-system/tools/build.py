import json, os, sys, datetime
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from icons import ICONS, svg
from tokens import tokens, fallback_css
from previews import P
OUT = os.path.join(HERE, '..'); LOGOS = os.path.join(HERE, '..', 'assets', 'logos')
def w(path, text):
    p = os.path.join(OUT, path); os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w').write(text)
w('tokens.json', json.dumps(tokens(), indent=1, ensure_ascii=False))
css = "@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');\n" + fallback_css() + open(os.path.join(HERE,'base.css')).read()
w('components/bundle.css', css)
def L(n): return open(os.path.join(LOGOS, n)).read().replace('<svg ', '<svg style="height:100%;width:auto;display:block" ', 1)
P["Logo"] = ("Foundations", 300, f'''
<div class="am-col" style="gap:14px">
 <div class="am-row" style="gap:14px;align-items:stretch">
  <div style="background:var(--bg);box-shadow:inset 0 0 0 1px var(--line);border-radius:16px;padding:22px 24px;height:84px">{L('amorous-wordmark.svg')}</div>
  <div style="width:84px;height:84px;border-radius:20px;overflow:hidden;box-shadow:inset 0 0 0 1px var(--line)">{L('amorous-app-icon.svg')}</div>
 </div>
 <div class="am-row" style="gap:14px">
  <div style="background:#fff;border-radius:16px;padding:16px 20px;height:64px">{L('amorous-wordmark-black.svg')}</div>
  <div style="background:var(--surface-2);border-radius:16px;padding:16px 20px;height:64px">{L('amorous-wordmark-pink.svg')}</div>
  <div style="background:var(--surface-2);border-radius:16px;padding:16px 20px;height:64px">{L('amorous-mark.svg')}</div>
 </div>
</div>''', '''# Logo

The **amorous.tv** logo has two parts: the **mask** mark (hot pink `#FF1F7A`) and the serif **wordmark** "amorous.tv" in off-white `#F0EFE9` with a pink dot. Both are outlined paths with transparent backgrounds, so they render the same everywhere.

- `amorous-wordmark.svg` — off-white + pink dot, the default on black.
- `amorous-wordmark-black.svg` — black + pink dot, for light grounds (stores, press).
- `amorous-wordmark-pink.svg` — pink + off-white dot, for splash and loaders.
- `amorous-mark.svg` — the pink mask alone (also `amorous-mark-light.svg`, `amorous-mark-black.svg`).
- `amorous-app-icon.svg` — PWA / home-screen icon: pink mask on black (PNG exports live in /icons).
- Clear space around the logo = the height of the mask. Minimum wordmark height 20px, minimum mask width 24px. Never recolour outside these versions, never stretch or add effects.
''')
order = list(P.keys())
js = open(os.path.join(HERE,'bundle_tpl.js')).read().replace('__ICONS__', json.dumps(ICONS))
assert '</script' not in js and '<!--' not in js
w('components/bundle.js', js)
for name, (group, h, body, readme) in P.items():
    html = f'<!-- @dsCard group="{group}" height={h} -->\n<!doctype html>\n<html>\n<head><meta charset="utf-8"><title>{name} — preview</title></head>\n<body class="am-preview">\n{body.strip()}\n<script>Amorous.hydrate();</script>\n</body>\n</html>\n'
    w(f'components/{name}/preview.html', html)
    w(f'components/{name}/README.md', readme)
w('components/Cover/preview.html', open(os.path.join(HERE,'cover.html')).read())
# icons as files for upload
for n in ICONS: w(f'assets/icons/{n}.svg', svg(n) + '\n')
# tokens.css (plain custom properties) and a one-page gallery of every component
w('tokens.css', '/* amorous.tv — generated from tokens.json by tools/build.py */\n' + fallback_css().replace(':where(html){', ':root{').replace(';', ';\n  '))
import re
cards = []
for name in order:
    body = re.search(r'<body class="am-preview">\n(.*)\n<script>', open(os.path.join(OUT, 'components', name, 'preview.html')).read(), re.S).group(1)
    cards.append(f'<section class="g-card"><h2>{name}</h2>{body}</section>')
w('index.html', '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>amorous.tv design system</title>'
  '<link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="components/bundle.css">'
  '<style>body{padding:24px}.g-head{margin:0 0 24px}.g-head img{height:40px}.g-grid{display:flex;flex-wrap:wrap;gap:20px;align-items:flex-start}.g-card{padding:16px;border-radius:20px;box-shadow:inset 0 0 0 1px var(--line);width:400px;max-width:100%}.g-card h2{font-size:12px;color:var(--text-muted);margin:0 0 12px;font-weight:700}</style></head>'
  '<body><header class="g-head"><img src="assets/logos/amorous-wordmark.svg" alt="amorous.tv"><p class="am-muted">Design system gallery. Open this file in a browser; every component is live.</p></header>'
  '<main class="g-grid">' + ''.join(cards) + '</main><script src="components/bundle.js"></script><script>Amorous.hydrate();</script></body></html>\n')
print(len(P), 'components', len(ICONS), 'icons')
