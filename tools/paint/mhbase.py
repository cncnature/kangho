import sys; sys.path.insert(0,'/tmp/zi')
from mhlib import *; from PIL import Image
V0,F=load()
def base(w): return shape(V0,w)
COM={'eyes/#-eye-scale-incr':.55,'eyes/#-eye-height2-incr':.35,'eyes/#-eye-height1-incr':.15,'eyes/#-eye-corner2-up':.25}
SH={'f':{'macrodetails/asian-female-young':.62,'macrodetails/caucasian-female-young':.38,'macrodetails/universal-female-young-averagemuscle-averageweight':1,**COM,
 'nose/nose-scale-horiz-decr':.45,'nose/nose-width3-decr':.35,'nose/nose-point-width-decr':.3,'nose/nose-scale-vert-decr':.15,'nose/nose-nostrils-width-decr':.3,'nose/nose-point-up':.25,'nose/nose-volume-decr':.25,
 'chin/chin-width-decr':.35,'chin/chin-height-decr':.35,'chin/chin-prominent-incr':.1,'head/head-oval':.45,'cheek/#-cheek-volume-incr':.25,'cheek/#-cheek-bones-decr':.15,'head/head-fat-incr':.12,
 'mouth/mouth-scale-horiz-decr':.12,'mouth/mouth-upperlip-volume-incr':.2,'mouth/mouth-lowerlip-volume-incr':.15,'mouth/mouth-angles-up':.2,'forehead/forehead-scale-vert-decr':.3,'head/head-angle-in':0},
'm':{'macrodetails/asian-male-young':.6,'macrodetails/caucasian-male-young':.4,'macrodetails/universal-male-young-averagemuscle-averageweight':1,**{k:v*.7 for k,v in COM.items()},
 'nose/nose-scale-horiz-decr':.4,'nose/nose-width3-decr':.3,'nose/nose-nostrils-width-decr':.3,'nose/nose-volume-decr':.2,'chin/chin-width-decr':.3,'chin/chin-height-decr':.25,'head/head-oval':.4,'mouth/mouth-philtrum-volume-decr':.5,'mouth/mouth-upperlip-volume-incr':.1,'cheek/#-cheek-bones-decr':.2,'forehead/forehead-scale-vert-decr':.3,'forehead/forehead-trans-backward':.2}}
def build(k):
    V=shape(V0,SH[k]); body=tris(F['body']); el=tris(F['helper-l-eye']); er=tris(F['helper-r-eye']); top=V[np.unique(body)][:,1].max()
    return V,body[(V[body][:,:,1]>top-3.6).all(1)],el,er,top
if __name__=='__main__':
    out=[]
    for k in 'fm':
        V,B,el,er,top=build(k); A=np.vstack([B,el,er]); C=np.tile([.96,.8,.7],(len(V),1))
        for e in (el,er):
            i=np.unique(e); c=(V[i].max(0)+V[i].min(0))/2; r=np.hypot(V[i,0]-c[0],V[i,1]-c[1]); R=r.max(); C[i]=np.where((r<R*.55)[:,None],[.12,.07,.05],[.95,.95,.95]); print(k,'eye',c,R)
        N=normals(V,A)
        for a in (0,.6,1.57): out.append(raster(V,A,C,N,(420,480),(-1.5,1.5,top-3.2,top+.2),a)[0])
        im,tid,bc=raster(V,A,C,N,(768,768),(-1.3,1.3,top-2.4,top+.2),0); Image.fromarray((np.clip(im,0,1)*255).astype('uint8')).save(f'/tmp/zi/base_{k}.png'); np.savez(f'/tmp/zi/base_{k}.npz',V=V,A=A,B=B,el=el,er=er,top=top,tid=tid,bc=bc)
    Image.fromarray((np.clip(np.vstack([np.hstack(out[:3]),np.hstack(out[3:])]),0,1)*255).astype('uint8')).save('/tmp/s.jpg')
