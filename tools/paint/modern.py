# 현세의 주인공 초상: 강호 초상과 같은 얼굴에 요즘 옷. python3 modern.py m_magyo ... -> /tmp/zi/mod/x_<이름>.png
import subprocess, os, sys, re
from cast import C, prompt
sys.stdout.reconfigure(line_buffering=True)
# 정면 사진 같은 그림 한 장을 초상으로도 쓰고 3D 얼굴(head.py)에도 입힌다. 머리는 게임 속 머리(src/gfx/hair.js)와 같은 스포츠 머리. 모두 실제로 없는 어른이다
WEAR = ['a black leather jacket over a plain white crew-neck T-shirt', 'a light grey hoodie under a denim jacket', 'an open navy casual shirt over a plain white crew-neck T-shirt']
MEN = [k for k in C if C[k][0].endswith(' man')]
DROP = re.compile(r'(mark|smudge|scar|eyes|smile|grin|laugh|veil|mask|beard|stubble|tattoo|paint|pale|fang|makeup)')
def modern(k):
    who, age, face, hair, wear, bg = C[k]; face = ', '.join(x.strip() for x in face.split(',') if not DROP.search(x)) or 'balanced refined face'
    tone = 'ash grey' if re.search('silver|white|grey', hair) else 'dark brown' if re.search('brown|auburn|red', hair) else 'natural black'
    return (f"Photorealistic frontal portrait photograph of a fictional, exceptionally handsome Korean man, {max(27, age)} years old, {face}, sculpted jawline, straight nose, clear dark brown eyes with natural double eyelids, well-groomed straight eyebrows, natural healthy skin with visible fine pores, clean-shaven, calm confident expression, lips together. "
        f"Face looking straight into the camera, perfectly frontal symmetrical view, head upright, level gaze. Hair: {tone} short sporty haircut, sides and back closely faded, short textured top styled upward, forehead and eyebrows fully visible, ears visible. "
        f"Wearing {WEAR[MEN.index(k) % 3]}. Large head filling the upper frame, top of the hair fully visible. Soft even frontal daylight without hard shadows, blurred city street in Seoul behind. Sharp eyes, 85mm lens.")
if __name__ == '__main__':
    os.makedirs('/tmp/zi/mod', exist_ok=True)
    for a in sys.argv[1:]:
        old = a.startswith('='); k = a.lstrip('='); o = f"/tmp/zi/mod/{'' if old else 'x_'}{k}.png"
        if os.path.exists(o): continue
        t = '/tmp/zi/mod/_t.png'; subprocess.run(['bash', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gen.sh'), t, str(1000 + list(C).index(k)), '480x576', '8', prompt(k) if old else modern(k)], stdout=subprocess.DEVNULL)
        if os.path.exists(t): os.rename(t, o); print(o)
