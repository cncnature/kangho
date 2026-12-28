# 현세의 주인공 초상: 강호 초상과 같은 얼굴에 요즘 옷. python3 modern.py m_magyo ... -> /tmp/zi/mod/x_<이름>.png
import subprocess, os, sys, re
from cast import C, prompt
sys.stdout.reconfigure(line_buffering=True)
# 게임 속 머리(src/gfx/hair.js)와 같은 두 가지: 가르마, 내린 앞머리
SHORT = set(re.findall(r"'(\w+)'", re.search(r'const SHORT = new Set\(\[(.*?)\]', open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../src/gfx/hair.js')).read()).group(1)))
TONE = ['silver', 'white', 'grey', 'red', 'auburn', 'brown', 'blue', 'violet', 'green']
WEAR = ['a black leather jacket over a plain white crew-neck T-shirt', 'a light grey hoodie under a denim jacket', 'an open navy casual shirt over a plain white crew-neck T-shirt']
MEN = [k for k in C if C[k][0].endswith(' man')]
def modern(k):
    who, age, face, hair, wear, bg = C[k]; tone = next((t for t in TONE if t in hair), 'black'); tone = 'natural black' if tone == 'black' else 'dark ' + tone if tone in ('red', 'auburn', 'brown', 'blue', 'violet', 'green') else tone
    cut = 'short modern Korean two-block haircut with a natural textured fringe above the eyebrows' if k in SHORT else 'short modern Korean two-block haircut, side parted with soft volume, forehead partly visible'
    p = prompt(k); return re.sub(r'Hair: .*?\. Wearing .*?, fully clothed\. Background: .*?, softly blurred\.', f'Very handsome like a drama lead, clear skin, clean-shaven. Hair: {tone} {cut}, short at the sides and nape, no long hair, no hair ornament. Wearing {WEAR[MEN.index(k) % 3]}, casual, fully clothed. Background: evening city street in modern Seoul with warm bokeh lights, softly blurred.', p).replace('wuxia fantasy game', 'modern urban fantasy game')
if __name__ == '__main__':
    os.makedirs('/tmp/zi/mod', exist_ok=True)
    for a in sys.argv[1:]:
        old = a.startswith('='); k = a.lstrip('='); o = f"/tmp/zi/mod/{'' if old else 'x_'}{k}.png"
        if os.path.exists(o): continue
        t = '/tmp/zi/mod/_t.png'; subprocess.run(['bash', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gen.sh'), t, str(1000 + list(C).index(k)), '480x576', '8', prompt(k) if old else modern(k)], stdout=subprocess.DEVNULL)
        if os.path.exists(t): os.rename(t, o); print(o)
