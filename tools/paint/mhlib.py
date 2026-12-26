# MakeHuman 기본 몸(CC0)에서 머리를 꺼내 원하는 생김새로 빚는다
import numpy as np
T='/tmp/mh/r/makehuman/data/targets/'
def load():
    V=[];F={};g=''
    for l in open('/tmp/mh/base.obj'):
        if l.startswith('v '): V.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('g '): g=l[2:].strip()
        elif l.startswith('f '): F.setdefault(g,[]).append([int(p.split('/')[0])-1 for p in l.split()[1:]])
    return np.array(V),F
def tgt(name):
    I=[];D=[]
    for l in open(T+name+'.target'):
        if l[0]=='#' or not l.strip(): continue
        a=l.split(); I.append(int(a[0])); D.append([float(x) for x in a[1:4]])
    return np.array(I,int),np.array(D,float).reshape(-1,3)
def shape(V,W):
    V=V.copy()
    for n,w in W.items():
        if not w: continue
        for m in ([n.replace('#','l'),n.replace('#','r')] if '#' in n else [n]):
            i,d=tgt(m); V[i]+=w*d
    return V
def tris(Q): return np.array([t for q in Q for t in ([[q[0],q[1],q[2]],[q[0],q[2],q[3]]] if len(q)==4 and q[3]!=q[0] else [q[:3]])])
def normals(V,F):
    n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); N=np.zeros_like(V)
    for k in range(3): np.add.at(N,F[:,k],n)
    return N/np.maximum(1e-12,np.linalg.norm(N,axis=1,keepdims=True))
def raster(V,F,C,N,size,box,ang=0,light=(0.3,0.5,0.9),amb=.45,attr=None):
    c,s=np.cos(ang),np.sin(ang); R=np.array([[c,0,s],[0,1,0],[-s,0,c]]); P=V@R.T; Q=N@R.T; W,H=size; x0,x1,y0,y1=box
    X=(P[:,0]-x0)/(x1-x0)*W; Y=(y1-P[:,1])/(y1-y0)*H; Z=P[:,2]; L=np.array(light)/np.linalg.norm(light); sh=amb+(1-amb)*np.clip(Q@L,0,1); col=C*sh[:,None]
    im=np.full((H,W,3),.55); zb=np.full((H,W),-1e9); tid=np.full((H,W),-1); bc=np.zeros((H,W,3))
    for k,(a,b,d) in enumerate(F):
        xs=X[[a,b,d]];ys=Y[[a,b,d]]; ar=(xs[1]-xs[0])*(ys[2]-ys[0])-(xs[2]-xs[0])*(ys[1]-ys[0])
        if ar>=0: continue
        i0,i1=max(0,int(xs.min())),min(W-1,int(xs.max())+1); j0,j1=max(0,int(ys.min())),min(H-1,int(ys.max())+1)
        if i1<i0 or j1<j0: continue
        gx,gy=np.meshgrid(np.arange(i0,i1+1)+.5,np.arange(j0,j1+1)+.5)
        w1=((gx-xs[0])*(ys[2]-ys[0])-(xs[2]-xs[0])*(gy-ys[0]))/ar; w2=((xs[1]-xs[0])*(gy-ys[0])-(gx-xs[0])*(ys[1]-ys[0]))/ar; w0=1-w1-w2
        m=(w0>=-1e-6)&(w1>=-1e-6)&(w2>=-1e-6); z=w0*Z[a]+w1*Z[b]+w2*Z[d]; zz=zb[j0:j1+1,i0:i1+1]; m&=z>zz
        if not m.any(): continue
        zz[m]=z[m]; im[j0:j1+1,i0:i1+1][m]=(w0[...,None]*col[a]+w1[...,None]*col[b]+w2[...,None]*col[d])[m]; tid[j0:j1+1,i0:i1+1][m]=k; bc[j0:j1+1,i0:i1+1][m]=np.stack([w0,w1,w2],-1)[m]
    return im,tid,bc
