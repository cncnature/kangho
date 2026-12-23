"""montage.py <out.jpg> <a.jpg> <b.jpg> ... : 두 줄로 이어 붙인다"""
import sys
from PIL import Image
out, files = sys.argv[1], sys.argv[2:]
ims = [Image.open(f).resize((800, 450)) for f in files]
o = Image.new('RGB', (1600, 450 * ((len(ims) + 1) // 2)))
for i, s in enumerate(ims):
    o.paste(s, ((i % 2) * 800, (i // 2) * 450))
o.save(out, quality=85)
