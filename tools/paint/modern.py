# 현세의 주인공 초상: 강호 초상과 같은 얼굴에 요즘 옷. python3 modern.py m_magyo ... -> /tmp/zi/mod/x_<이름>.png
import subprocess, os, sys, re
from cast import C, prompt
sys.stdout.reconfigure(line_buffering=True)
ADORN = re.compile(r'(horn|crown|hairpin|ornament|topknot|bun|headband|pin)')
def modern(k):
    who, age, face, hair, wear, bg = C[k]; man = who.endswith(' man'); parts = [x for x in hair.split(',') if not ADORN.search(x)]; base = parts[0].strip() if parts else re.split(r' in | with ', hair)[0]
    wear = 'a camel wool long coat over a black turtleneck knit' if man else 'a camel wool coat over a black fine-knit turtleneck'
    p = prompt(k); return re.sub(r'Hair: .*?\. Wearing .*?, fully clothed\. Background: .*?, softly blurred\.', f'Hair: {base}, neat modern styling, no hair ornament. Wearing {wear}, fully clothed. Background: evening city street in modern Seoul with warm bokeh lights, softly blurred.', p).replace('wuxia fantasy game', 'modern urban fantasy game')
if __name__ == '__main__':
    os.makedirs('/tmp/zi/mod', exist_ok=True)
    for a in sys.argv[1:]:
        old = a.startswith('='); k = a.lstrip('='); o = f"/tmp/zi/mod/{'' if old else 'x_'}{k}.png"
        if os.path.exists(o): continue
        t = '/tmp/zi/mod/_t.png'; subprocess.run(['bash', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gen.sh'), t, str(1000 + list(C).index(k)), '480x576', '8', prompt(k) if old else modern(k)], stdout=subprocess.DEVNULL)
        if os.path.exists(t): os.rename(t, o); print(o)
