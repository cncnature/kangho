# 현세의 주인공 초상: 강호 초상과 같은 얼굴에 요즘 옷. python3 modern.py m_magyo ... -> /tmp/zi/mod/x_<이름>.png
import subprocess, os, sys
from cast import C, prompt
sys.stdout.reconfigure(line_buffering=True)
# 정면 사진 같은 그림 한 장을 초상으로도 쓰고 3D 얼굴(head.py)에도 입힌다. 머리는 게임 속 머리(src/gfx/hair.js)와 같은 스포츠 머리. 모두 실제로 없는 어른이다
WEAR = ['a black leather jacket over a plain white crew-neck T-shirt', 'a light grey hoodie under a denim jacket', 'an open navy casual shirt over a plain white crew-neck T-shirt']
MEN = [k for k in C if C[k][0].endswith(' man')]
# 문파마다 다른 생김새
LOOK = {'mhero0': 'friendly oval face with a softly rounded jaw, warm large eyes, slightly full lips', 'mhero1': 'balanced refined face', 'mhero2': 'noble broad forehead, deep-set confident eyes, wide firm mouth', 'm_hwasan': 'slim delicate face, long graceful eyes, thin elegant lips, fair skin', 'm_mudang': 'long serene face, high narrow nose bridge, calm half-lidded eyes', 'm_gollyun': 'cheerful open face, bright round eyes, light freckle-free tan, slight dimples', 'm_ami': 'gentle soft face, kind downturned eyes, soft straight brows, full lips', 'm_hyeolgyo': 'sharp angular face, narrow intense upturned eyes, high cheekbones, one raised brow', 'm_jeomchang': 'energetic youthful adult face, thick arched brows, big lively eyes, tanned skin', 'm_sorim': 'sturdy square face, thick natural brows, calm honest eyes, warm tanned skin', 'm_jongnam': 'mature rugged face, strong square jaw, slightly tired deep-set eyes, faint smile lines', 'm_gongdong': 'athletic wide face, strong cheekbones, fierce low brows, deeply tanned skin', 'm_cheongseong': 'narrow cool face, pointed chin, single-eyelid sharp eyes, pale skin', 'm_hyeongsan': 'poetic melancholic face, long lashes, soft hazel-brown eyes, slender nose', 'm_haenam': 'sun-tanned lively face, broad friendly mouth, wide-set eyes', 'm_jeonjin': 'ethereal mature face, long straight nose, distant calm eyes, very fair skin', 'm_dangga': 'sly elegant face, fox-like upturned eyes, slim jaw, faint knowing look', 'm_nokrim': 'bold rugged face, heavy brows, broad nose, strong neck, deeply tanned skin', 'm_magyo': 'regal cold perfect face'}
DYE = {'m_jeonjin': 'ash grey', 'mhero0': 'dark brown', 'm_nokrim': 'dark brown', 'm_jongnam': 'dark brown', 'm_ami': 'dark brown'}
def modern(k):
    age = C[k][1]; face = LOOK.get(k, 'balanced refined face'); tone = DYE.get(k, 'natural black')
    return (f"Photorealistic frontal portrait photograph of a fictional, exceptionally handsome Korean man, {max(27, age)} years old, {face}, clear dark brown eyes, well-groomed eyebrows, natural healthy skin with visible fine pores, clean-shaven, calm confident expression, lips together. "
        f"Face looking straight into the camera, perfectly frontal symmetrical view, head upright, level gaze. Hair: {tone} short sporty haircut, sides and back closely faded, short textured top styled upward, forehead and eyebrows fully visible, ears visible. "
        f"Wearing {WEAR[MEN.index(k) % 3]}. Large head filling the upper frame, top of the hair fully visible. Soft even frontal daylight without hard shadows, blurred city street in Seoul behind. Sharp eyes, 85mm lens.")
if __name__ == '__main__':
    os.makedirs('/tmp/zi/mod', exist_ok=True)
    for a in sys.argv[1:]:
        old = a.startswith('='); k = a.lstrip('='); o = f"/tmp/zi/mod/{'' if old else 'x_'}{k}.png"
        if os.path.exists(o): continue
        t = '/tmp/zi/mod/_t.png'; subprocess.run(['bash', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gen.sh'), t, str(1000 + list(C).index(k)), '480x576', '8', prompt(k) if old else modern(k)], stdout=subprocess.DEVNULL)
        if os.path.exists(t): os.rename(t, o); print(o)
