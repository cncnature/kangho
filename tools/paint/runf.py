import subprocess,os,sys
from cast import C
sys.stdout.reconfigure(line_buffering=True)
def prompt(k):
    who,age,face,hair,wear,bg=C[k]
    import re; face=re.sub(r',[^,]*(veil|mask)[^,]*','',face); face=re.sub(r'[^,]*(smile|grin|laugh)[^,]*',' faint closed-lip smile',face); hair=re.sub(r'(,| with| under)[^,]*(crown|hat|veil|mask)[^,]*','',hair)
    col=hair.replace('fringe','').replace('bangs','')
    return f"Photorealistic frontal portrait photograph for a character texture. {who}, {age} years old, {face}. Face looking straight into the camera, perfectly frontal symmetrical view, head upright, level gaze, lips together, no teeth visible, relaxed expression. Hair colour as in: {col}; the hair is neatly combed back from the face, forehead and eyebrows fully visible, no strands over the face, no hat, no ornaments on the face. Even soft shadowless studio light, plain light grey background, plain collar. Natural skin, sharp eyes, head fills the frame."
names=sys.argv[1:] or list(C)
for k in names:
    o=f'/tmp/zi/front/{k}.png'
    if os.path.exists(o): continue
    subprocess.run(['bash','gen.sh','/tmp/zi/front/_t.png',str(3000+list(C).index(k)),'384x448','8',prompt(k)],stdout=subprocess.DEVNULL)
    if os.path.exists('/tmp/zi/front/_t.png'): os.rename('/tmp/zi/front/_t.png',o); print(k)
