"""Writes src/lib/ratios.js: width divided by height of every picture, so a box can take the shape of its picture before it loads.
Run after adding a picture: python3 scripts/ratios.py"""
import glob, os
from PIL import Image
out = []
for path in sorted(glob.glob('public/assets/*.webp')):
    w, h = Image.open(path).size
    out.append(f"  '{os.path.basename(path)[:-5]}': {round(w / h, 3):g},")
open('src/lib/ratios.js', 'w').write('// Made by scripts/ratios.py. Width divided by height of every picture.\nexport const ratios = {\n' + '\n'.join(out) + '\n}\n')
