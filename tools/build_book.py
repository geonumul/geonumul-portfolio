import sys, json, glob, os, subprocess, tempfile
from PIL import Image
src = sys.argv[1]
out = sys.argv[2]
for f in glob.glob(out + '/*.webp'):
    os.remove(f)
with tempfile.TemporaryDirectory() as t:
    subprocess.run(['pdftoppm', '-png', '-scale-to-x', '-1', '-scale-to-y', '3000', src, t + '/p'], check=True)
    files = sorted(glob.glob(t + '/p*.png'))
    w = h = 0
    for i, f in enumerate(files, 1):
        im = Image.open(f).convert('RGB')
        w, h = im.size
        im.save(f'{out}/{i:03d}-large.webp', quality=86, method=5)
        im.resize((round(w * 1600 / h), 1600), Image.LANCZOS).save(f'{out}/{i:03d}.webp', quality=86, method=5)
json.dump({'count': len(files), 'width': w, 'height': h}, open(out + '/pages.json', 'w'))
print(len(files), w, h)
