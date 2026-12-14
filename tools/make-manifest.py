#!/usr/bin/env python3
"""Make manifest.json for the amorous.tv feed from a folder of videos.

Usage:  python3 make-manifest.py /path/to/Медиа
Writes /path/to/Медиа/manifest.json. Upload it to the same R2 folder as the videos
(re-run and re-upload whenever you add or remove videos).

Optional: a video "clip.mp4" gets "clip.jpg" (or .png/.webp) next to it as its cover.
Optional: name a file like "luna__Teasing+Lingerie__01.mp4" to set the character and tags.
"""
import json, os, sys

VIDEO = ('.mp4', '.webm', '.m4v', '.mov')
IMAGE = ('.jpg', '.jpeg', '.png', '.webp')

def main():
    folder = sys.argv[1] if len(sys.argv) > 1 else '.'
    files = sorted(f for f in os.listdir(folder) if not f.startswith('.'))
    names = set(files)
    videos = []
    for f in files:
        stem, ext = os.path.splitext(f)
        if ext.lower() not in VIDEO:
            continue
        item = {'src': f}
        poster = next((stem + e for e in IMAGE if stem + e in names), None)
        if poster:
            item['poster'] = poster
        parts = stem.split('__')
        if len(parts) >= 2:
            item['model'] = parts[0].lower()
            item['tags'] = [t.replace('-', ' ') for t in parts[1].split('+') if t]
        videos.append(item)
    out = os.path.join(folder, 'manifest.json')
    with open(out, 'w', encoding='utf-8') as fh:
        json.dump({'videos': videos}, fh, ensure_ascii=False, indent=1)
    print(f'{len(videos)} videos -> {out}')

if __name__ == '__main__':
    main()
