# 그린 그림을 게임에 넣는다: /tmp/zi/card -> p/c_*.webp, /tmp/zi/mod -> p/*.webp, 그리고 목록 두 개를 고친다
import glob, os, re
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')
for d, pre in (('card', 'c_'), ('mod', '')):
    for f in glob.glob(f'/tmp/zi/{d}/[!_]*.png'): Image.open(f).convert('RGB').resize((400, 480), Image.LANCZOS).save(f"{R}/public/p/{pre}{os.path.basename(f)[:-4]}.webp", quality=86, method=6)
have = lambda p: sorted(os.path.basename(f)[2:-5] for f in glob.glob(f'{R}/public/p/{p}_*.webp'))
for path, name, l in ((f'{R}/src/sim/secret.js', 'DRAWN', have('c')), (f'{R}/src/gfx/view.js', 'MODERN_FACES', have('x'))):
    s = open(path).read(); s, n = re.subn(name + r' = new Set\(\[.*?\]\)', name + ' = new Set([' + ', '.join(f"'{k}'" for k in l) + '])', s); assert n == 1; open(path, 'w').write(s); print(name, len(l))
