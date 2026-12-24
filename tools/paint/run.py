import subprocess,os,sys
from cast import C,prompt
sys.stdout.reconfigure(line_buffering=True)
for i,k in enumerate(C):
    o=f'/tmp/zi/out/{k}.png'
    if os.path.exists(o): continue
    subprocess.run(['bash','gen.sh','/tmp/zi/out/_t.png',str(1000+i),'480x576','8',prompt(k)],stdout=subprocess.DEVNULL)
    if os.path.exists('/tmp/zi/out/_t.png'): os.rename('/tmp/zi/out/_t.png',o); print(k)
