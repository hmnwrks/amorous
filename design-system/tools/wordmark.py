import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
f = TTFont('/tmp/font/pj800.ttf'); gs = f.getGlyphSet(); cmap = f.getBestCmap()
upm = f['head'].unitsPerEm; asc = f['hhea'].ascent
def run(text, x0, track=-30):
    paths=[]; x=x0
    for ch in text:
        g = cmap[ord(ch)]; pen = SVGPathPen(gs)
        tp = TransformPen(pen, (1,0,0,-1,x,asc)); gs[g].draw(tp)
        paths.append(pen.getCommands()); x += gs[g].width + track
    return ' '.join(paths), x
a, x = run('amorous', 0)
b, x2 = run('.tv', x + 10)
H = int(asc - f['hhea'].descent)
# trim: compute bbox roughly via width; y crop around x-height
top = asc - 760; h = 1000 + 40
def svg(ink_main, ink_tv, name):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 {top} {int(x2)+40} {h}"><path fill="{ink_main}" d="{a}"/><path fill="{ink_tv}" d="{b}"/></svg>\n'
open(sys.argv[1]+'/amorous-wordmark.svg','w').write(svg('#ffffff','#ff1f7a','w'))
open(sys.argv[1]+'/amorous-wordmark-pink.svg','w').write(svg('#ff1f7a','#ffffff','p'))
open(sys.argv[1]+'/amorous-wordmark-black.svg','w').write(svg('#000000','#ff1f7a','b'))
# app icon: "a" in white on pink rounded square
g, w = run('a', 0)
s=0.46; dot=28; gap=10; tot=w*s+gap+2*dot; x0=256-tot/2
ic = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#ff1f7a"/><g transform="translate({x0:.1f},{-asc*s+256+270*s:.1f}) scale({s})"><path fill="#ffffff" d="{g}"/></g><circle cx="{x0+w*s+gap+dot:.1f}" cy="{256+270*s-dot:.1f}" r="{dot}" fill="#000000"/></svg>\n'
_old = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#ff1f7a"/><g transform="translate({256 - w*0.36/2:.1f},{-asc*0.36+ 256+ 520*0.36/2 + 10:.1f}) scale(0.36)"><path fill="#ffffff" d="{g}"/></g><circle cx="{256 + w*0.36/2 + 22:.1f}" cy="330" r="26" fill="#000000"/></svg>\n'
open(sys.argv[1]+'/amorous-app-icon.svg','w').write(ic)
print(x2, asc, top)
