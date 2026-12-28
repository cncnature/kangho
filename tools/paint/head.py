# 실제 두상 모형(MakeHuman, CC0)에 정면 얼굴 그림을 맞춰 입힌다 → tools/paint/head/<이름>.bin
# 순서: runf.py(정면 그림) → lm.py(얼굴 기준점) → mhbase.py, lmbase.py(두상 모형) → head.py → tools/bake.html. 재료는 src/ 에 있고, 경로는 작업 폴더 /tmp/zi 기준이다.
import sys,os,glob,json; sys.path.insert(0,'/tmp/zi')
from mhlib import *; from PIL import Image
from scipy.interpolate import RBFInterpolator
from scipy.ndimage import gaussian_filter,distance_transform_edt,map_coordinates
from matplotlib.path import Path
import trimesh
OV=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]
EYEL=[33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246]; EYER=[362,382,381,380,374,373,390,249,263,466,388,387,386,385,384,398]
LIP=[61,146,91,181,84,17,314,405,321,375,291,409,270,269,267,0,37,39,40,185]; INL=[78,95,88,178,87,14,317,402,318,324,308,415,310,311,312,13,82,81,80,191]
BRL=[70,63,105,66,107,55,65,52,53,46]; BRR=[300,293,334,296,336,285,295,282,283,276]
male=lambda k:k.startswith('m_') or k.startswith('mhero') or k in('master','warlord','guard')
FINE=float(os.environ.get('FINE','1')); OWN=float(os.environ.get('OWN','.30')); AGE=float(os.environ.get('SHADE','.9'))   # 현세 얼굴(modernhead.py)은 더 촘촘하고 제 생김새와 음영을 더 남긴다
OUT=os.environ.get('OUT',os.path.join(os.path.dirname(os.path.abspath(__file__)),'head/')); os.makedirs(OUT,exist_ok=True); os.makedirs('/tmp/zi/hv',exist_ok=True)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
ZC=0.045
def basegeo(g):
    d=np.load(f'/tmp/zi/base_{g}.npz'); L=np.load(f'/tmp/zi/base_{g}.npy'); V,A,top=d['V'],d['A'],float(d['top'])
    XY=np.stack([-1.3+L[:,0]/768*2.6,top+.2-L[:,1]/768*2.6],-1)[:468]
    keep=np.unique(A); re=-np.ones(len(V),int); re[keep]=np.arange(len(keep)); kind=np.zeros(len(V)); kind[np.unique(np.r_[d['el'].ravel(),d['er'].ravel()])]=1
    V=V[keep]; A=re[A]; kind=kind[keep]
    ch=XY[152,1]; K=(1.836-(1.598 if g=='m' else 1.606))/(top-ch)    # 정수리와 턱을 게임 머리 높이에 맞춘다
    ear=V[(np.abs(V[:,0])>np.abs(V[V[:,1]>ch][:,0]).max()*.93)&(V[:,1]>ch)][:,2].mean()
    G=lambda P:np.stack([P[:,0]*K,1.836-(top-P[:,1])*K,(P[:,2]-ear)*K+ZC-.004],-1)
    V=G(V); XY=np.stack([XY[:,0]*K,1.836-(top-XY[:,1])*K],-1); return V,A,kind,XY,K
def imglm(k,XY):
    L=np.load(f'/tmp/zi/front/{k}.npy')[:468,:2]; P=np.stack([L[:,0],-L[:,1]],-1); m=[i for i in range(468)]; a=P-P.mean(0); b=XY-XY.mean(0)
    u,s,vt=np.linalg.svd(a.T@b); R=(u@vt).T; sc=s.sum()/(a**2).sum(); return (a@R.T)*sc+XY.mean(0),L
GEO={}; 
def geo(g):
    if g in GEO: return GEO[g]
    V,A,kind,XY,K=basegeo(g); names=[os.path.basename(f)[:-4] for f in glob.glob('/tmp/zi/front/*.npy')]; names=[n for n in names if male(n)==(g=='m') and n not in('master','granny','warlord')]
    M=np.mean([imglm(n,XY)[0] for n in names],0); mir=np.array([np.argmin(np.hypot(M[:,0]+p[0],M[:,1]-p[1])) for p in M]); M=(M+M[mir]*[-1,1])/2   # 좌우 대칭인 평균 얼굴
    # 미인형 손질: 눈을 조금 크게, 코와 턱을 조금 작게
    def scale(ids,c,sx,sy,r):
        nonlocal M; d=np.hypot((M[:,0]-c[0])/r[0],(M[:,1]-c[1])/r[1]); w=np.exp(-d**4)[:,None]; M=M+w*((M-c)*[sx-1,sy-1])
    f=g=='f'
    for e in (EYEL,EYER): scale(e,M[e].mean(0),1.10 if f else 1.05,1.16 if f else 1.06,(.024,.016))
    nb=M[[98,327]].mean(0); scale(None,nb,.90 if f else .95,.96,(.022,.016))
    w=ss(1.655,1.606,M[:,1])[:,None]; M=M*[1,1]+w*np.c_[-M[:,0]*(.05 if f else .02),np.full(len(M),.003 if f else 0)]
    print(g,'비율: 얼굴 너비/높이',round(np.ptp(M[OV][:,0])/np.ptp(M[OV][:,1]),3),'눈 너비/얼굴',round((M[133,0]-M[33,0])/np.ptp(M[OV][:,0]),3),'눈',M[EYEL].mean(0).round(4),'코끝',M[1].round(4),'입',M[13].round(4),'턱',M[152].round(4),'이마',M[10].round(4))
    GEO[g]=(V,A,kind,XY,K,M); return GEO[g]
def warp2(src,dst,q,far=.03):
    """src→dst 대응을 q 에 적용. 얼굴 밖에서는 부드럽게 줄어든다"""
    s,i=np.unique(np.round(src,5),axis=0,return_index=True); d=dst[i]-src[i]
    return q+RBFInterpolator(src[i],d,smoothing=1e-6,neighbors=60,kernel='thin_plate_spline')(q)
def refine(V,A,N,kind,want,extra):
    """want(p) 보다 긴 변을 나눈다. 새 점은 양끝 법선으로 부풀려 매끈하게"""
    for _ in range(5):
        E=np.sort(np.vstack([A[:,[0,1]],A[:,[1,2]],A[:,[2,0]]]),1); E,inv=np.unique(E,axis=0,return_inverse=True); inv=inv.reshape(3,-1).T
        a,b=V[E[:,0]],V[E[:,1]]; m=(a+b)/2; cut=np.linalg.norm(a-b,axis=1)>want(m)*1.35
        if not cut.any(): break
        na,nb=N[E[:,0]],N[E[:,1]]; pa=m-((m-a)*na).sum(1)[:,None]*na; pb=m-((m-b)*nb).sum(1)[:,None]*nb; mm=m*.45+(pa+pb)/2*.55
        idx=-np.ones(len(E),int); idx[cut]=len(V)+np.arange(cut.sum()); V=np.vstack([V,mm[cut]]); n=na+nb; n/=np.maximum(1e-9,np.linalg.norm(n,axis=1,keepdims=True)); N=np.vstack([N,n[cut]]); kind=np.r_[kind,np.minimum(kind[E[cut,0]],kind[E[cut,1]])]
        out=[]
        for t,e in zip(A,idx[inv]):
            t=list(t);e=list(e);c=sum(x>=0 for x in e)
            if c==0: out.append(t);continue
            if c==3: out+= [[t[0],e[0],e[2]],[e[0],t[1],e[1]],[e[2],e[1],t[2]],[e[0],e[1],e[2]]];continue
            while (e[0]<0 if c==1 else e[2]>=0): t=t[1:]+t[:1];e=e[1:]+e[:1]
            out+= [[t[0],e[0],t[2]],[e[0],t[1],t[2]]] if c==1 else [[t[0],e[0],t[2]],[e[0],e[1],t[2]],[e[0],t[1],e[1]]]
        A=np.array(out)
    return V,A,N,kind
def smoothn(A,X,n,it):
    E=np.vstack([A[:,[0,1]],A[:,[1,2]],A[:,[2,0]]]); E=np.vstack([E,E[:,::-1]]); d=np.bincount(E[:,0],minlength=n)[:,None]
    for _ in range(it): S=np.zeros_like(X); np.add.at(S,E[:,0],X[E[:,1]]); X=(X+S/np.maximum(1,d))/2
    return X
def make(k,skin,show=False):
    g='m' if male(k) else 'f'; V,A,kind,XY,K,M=geo(g); T,L=imglm(k,XY); own=OWN
    if k in('granny','master'): own=.6
    T=M+own*(T-M)
    # 1) 모형의 눈코입 자리를 목표 자리로 옮긴다. 옆과 뒤는 차츰 그대로
    q=V[:,:2]; W=warp2(XY,T,q); d=(W-q); front=ss(-.01,.055,V[:,2]-ZC)*ss(1.50,1.585,V[:,1]); big=np.hypot(*d.T); d*=np.minimum(1,.022/np.maximum(big,1e-9))[:,None]; V=V.copy(); 
    side=smoothn(A,np.c_[d,front],len(V),2); V[:,:2]+=d*front[:,None]
    # 목은 가늘게
    w=ss(1.600,1.560,V[:,1])*ss(1.44,1.49,V[:,1]); r=np.hypot(V[:,0],V[:,2]-.028); R=.049 if g=='f' else .060; f=np.where(r>1e-6,np.minimum(1,(R+.25*np.maximum(0,1.515-V[:,1]))/np.maximum(r,1e-6)),1); f=1+(f-1)*w; V[:,0]*=f; V[:,2]=.028+(V[:,2]-.028)*f
    cy=V[A][:,:,1].min(1); A=A[(cy>1.472)]; ke=np.unique(A); re_=-np.ones(len(V),int); re_[ke]=np.arange(len(ke)); V=V[ke]; A=re_[A]; kind=kind[ke]
    # 귀를 머리 쪽으로 눕힌다
    ax=np.abs(V[:,0]); hw=.0655 if g=='f' else .069; eb=ss(1.655,1.668,V[:,1])*ss(1.748,1.735,V[:,1])*ss(.045,.032,np.abs(V[:,2]-ZC)); V[:,0]=np.sign(V[:,0])*np.where(ax>hw,ax+(hw+(ax-hw)*.62-ax)*eb,ax)
    N=normals(V,A)
    # 귀를 조금 작게 붙인다
    cen=lambda ids:T[ids].mean(0)
    def want(p):
        x,y,z=p.T; w=np.full(len(p),.013); fr=(z>ZC+.02)&(y>T[152,1]-.012)&(y<1.815); w[fr]=.0050*FINE
        w[fr&(np.abs(x)>.035)&(y>1.728)&(y<1.79)]=.0036; w[fr&(np.abs(x)<.008)&(y>1.732)&(y<1.768)]=.0015
        for ids,rx,ry,s in ((EYEL,.020,.0120,.00125),(EYER,.020,.0120,.00125),(LIP,.028,.014,.0018),(BRL,.027,.009,.0020),(BRR,.027,.009,.0020),([98,327,1],.019,.011,.0025)):
            c=cen(ids); w[(np.abs(x-c[0])<rx)&(np.abs(y-c[1])<ry)&(z>ZC+.03)]=np.minimum(w[(np.abs(x-c[0])<rx)&(np.abs(y-c[1])<ry)&(z>ZC+.03)],s)
        return w
    V,A,N,kind=refine(V,A,N,kind,want,None); N=normals(V,A)
    # 입술 사이를 막는 판
    c=T[INL]; x0,x1=c[:,0].min()-.002,c[:,0].max()+.002; gx=np.linspace(x0,x1,24); gy=np.linspace(-.005,.005,8); my=np.interp(gx,*[np.sort(c[:,0]),c[np.argsort(c[:,0]),1]]); lz=V[(np.abs(V[:,0])<.012)&(np.abs(V[:,1]-T[13,1])<.004)][:,2].max()
    pv=np.array([[a,m+b,lz-.0065-14*a*a] for b in gy for a,m in zip(gx,my)]); pi=np.array([[j*24+i,j*24+i+1,(j+1)*24+i+1] for j in range(7) for i in range(23)]+[[j*24+i,(j+1)*24+i+1,(j+1)*24+i] for j in range(7) for i in range(23)])+len(V)
    A=np.vstack([A,pi]); V=np.vstack([V,pv]); N=np.vstack([N,np.tile([0,0,1.],(len(pv),1))]); kind=np.r_[kind,np.full(len(pv),2)]
    # 2) 그림: 볼의 그늘을 걷어 내고 살색을 몸과 맞춘다
    I=np.asarray(Image.open(f'/tmp/zi/front/{k}.png').convert('RGB')).astype(float)/255; H,Wd=I.shape[:2]; yy,xx=np.mgrid[:H,:Wd]; pts=np.c_[xx.ravel(),yy.ravel()]
    ins=lambda ids,rad=0:Path(L[ids]).contains_points(pts,radius=rad).reshape(H,Wd)
    face=ins(OV); face=distance_transform_edt(face)>4; feat=np.zeros((H,Wd),bool)
    for ids in (EYEL,EYER,LIP,BRL,BRR):
        pp=L[ids]; ce=pp.mean(0); hu=pp[np.argsort(np.arctan2(*(pp-ce).T[::-1]))]; feat|=distance_transform_edt(~Path(hu).contains_points(pts).reshape(H,Wd))<(7 if ids is not LIP else 4)
    lum=I@[.3,.59,.11]; ck=np.median(np.array([I[int(L[i,1])-3:int(L[i,1])+4,int(L[i,0])-3:int(L[i,0])+4].reshape(-1,3).mean(0) for i in (50,280,101,330,205,425)]),0); ok=face&~feat&(lum>ck@[.3,.59,.11]*.5)
    fl=lambda s:np.stack([gaussian_filter(np.where(ok,I[...,c],0),s) for c in range(3)],-1)/np.maximum(1e-4,gaussian_filter(ok.astype(float),s))[...,None]
    lo=fl(13); inw=ss(.0,.5,gaussian_filter(ok.astype(float),13)); rat=np.clip(ck/np.maximum(.05,lo),.8,1.55); age=.45 if k in('granny','master') else AGE
    J=I*(1+(rat-1)*(age*inw*gaussian_filter((face).astype(float),4))[...,None])
    skin=np.array(skin); gain=skin/ck; J=np.clip(J*gain,0,1)
    def pick(xy,im):
        s=warp2(T,L,xy) if len(xy) else xy; return s
    # 그림 좌표: 얼굴 안은 정확히, 밖(이마 위 머리)은 닮음 변환으로 이어 붙인다
    ov=Path(T[OV]); 
    def mapper(L):
        B=np.c_[T,np.ones(468)]; af=np.linalg.lstsq(B,L,rcond=None)[0]; res=RBFInterpolator(*(lambda u:(u[0],(L-B@af)[u[1]]))(np.unique(np.round(T,5),axis=0,return_index=True)),smoothing=1e-7,neighbors=50,kernel='linear')
        def uv(xy):
            o=xy@af[:2]+af[2]; ins=ov.contains_points(xy); dist=np.min(np.hypot(xy[:,None,0]-T[OV][None,:,0],xy[:,None,1]-T[OV][None,:,1]),1); fade=np.where(ins,1,np.exp(-(dist/.03)**2)); return o+res(xy)*fade[:,None],np.where(ins,dist,-dist)
        return uv
    uv=mapper(L); mi=np.array([np.argmin(np.hypot(M[:,0]+q[0],M[:,1]-q[1])) for q in M]); uvm=mapper(L[mi])   # 거울에 비친 얼굴
    # 한쪽에 그늘이 짙으면 밝은 쪽 얼굴을 비춰 어두운 쪽을 고친다
    lv=lambda ids:np.mean([I[int(L[i,1])-4:int(L[i,1])+5,int(L[i,0])-4:int(L[i,0])+5].mean() for i in ids]); l_,r_=lv((50,101,205,36)),lv((280,330,425,266)); asy=min(l_,r_)/max(l_,r_); fix=float(ss(.955,.86,asy)); dark=-1 if l_<r_ else 1
    smp0=lambda im,p:np.stack([map_coordinates(im[...,c],[p[:,1],p[:,0]],order=1,mode='nearest') for c in range(3)],-1)
    def smp(im,xy): a=smp0(im,uv(xy)[0]); m=(fix*ss(-.001,.0065,xy[:,0]*dark))[:,None]; return a*(1-m)+smp0(im,uvm(xy)[0])*m
    print(k,'좌우 밝기',round(asy,2),end=' ')
    dist=uv(V[:,:2])[1]; c=smp(J,V[:,:2])
    gx,gy=np.meshgrid(np.linspace(-.05,.05,60),np.linspace(1.80,1.826,20)); hr=smp(I,np.c_[gx.ravel(),gy.ravel()]); lm=hr.sum(1); hr=hr[(lm>=np.percentile(lm,35))&(lm<=np.percentile(lm,92))]; hair=hr.mean(0) if k!='m_haenam' or 'mhead' in OUT else np.array([.13,.24,.37])
    # 3) 그림과 살색을 섞는 비율
    fr=ss(.12,.42,N[:,2]); up=ss(1.725,1.755,V[:,1]); w=fr*ss(.002-.008*up,.024-.014*up,dist); w=np.where(V[:,1]>T[10,1]-.02,np.maximum(w,fr*ss(-.075,-.05,dist)*ss(1.728,1.745,V[:,1])),w); w[kind>0]=1
    tm=trimesh.Trimesh(V,A,process=False); rs=np.random.default_rng(1); D=rs.normal(size=(40,3)); D/=np.linalg.norm(D,axis=1,keepdims=True); occ=np.zeros(len(V)); cnt=np.zeros(len(V))
    for d_ in D:
        s=np.sign(N@d_); dd=d_*s[:,None]; cw=np.abs(N@d_); hit=tm.ray.intersects_location(V+N*.0012,dd,multiple_hits=False); far=np.zeros(len(V)); dl=np.linalg.norm(hit[0]-V[hit[1]],axis=1); far[hit[1]]=np.exp(-dl/.03); occ+=far*cw; cnt+=cw
    ao=1-occ/np.maximum(cnt,1e-6); ao=smoothn(A,ao[:,None],len(V),2)[:,0]
    plain=skin*(1.02-.5*(1-ao)[:,None]*[.75,1.05,1.15]); er=ss(.066,.072,np.abs(V[:,0]))*ss(1.655,1.67,V[:,1])*ss(1.75,1.735,V[:,1]); plain*=1-er[:,None]*[0,.045,.06]
    scalp=ss(1.752,1.770,V[:,1])*ss(.5,.2,N[:,2]); plain=plain*(1-scalp[:,None])+hair*.8*scalp[:,None]
    C=np.clip(plain*(1-w[:,None])+c*w[:,None],0,1)
    # 4) 법선: 그림에 이미 그늘이 있으니 얼굴 앞은 부드러운 법선을 많이 섞는다
    S=smoothn(A,N.copy(),len(V),30); S/=np.maximum(1e-9,np.linalg.norm(S,axis=1,keepdims=True)); u=(w*.62)[:,None]; NN=N*(1-u)+S*u; NN[kind==1]=S[kind==1]*.3+np.array([0,0,.7]); NN/=np.linalg.norm(NN,axis=1,keepdims=True)
    full=A; cv=ao[A].max(1); hid=(cv<.035)|((V[A][:,:,2].max(1)<ZC-.03)&(V[A][:,:,1].min(1)>1.72)); bk=(kind[A].min(1)==1)&(N[A][:,:,2].max(1)<.05); A=A[~(hid|bk)]
    # 5) 머리카락이 앉을 두상 겉면
    sk=trimesh.Trimesh(V,full,process=False); na,ny=72,40; ys=np.linspace(1.56,1.836,ny); th=np.arange(na)/na*2*np.pi; o=np.array([[0,y,ZC] for y in ys for _ in th]); dr=np.array([[np.sin(t),0,np.cos(t)] for _ in ys for t in th]); loc,ri,_=sk.ray.intersects_location(o,dr,multiple_hits=True); rad=np.zeros(na*ny); dd=np.linalg.norm(loc-o[ri],axis=1); np.maximum.at(rad,ri,dd); rad=rad.reshape(ny,na)
    earb=lambda t:np.minimum(np.abs((t-np.pi/2)),np.abs(t-3*np.pi/2)); ex=earb(th)<.42   # 귀 자리는 앞뒤 값으로 메운다
    for j in range(ny):
        if ys[j]<1.748:
            for s in (0,1):
                seg=[i for i in range(na) if ex[i] and (th[i]<np.pi)==(s==0)]; a,b=seg[0]-1,seg[-1]+1; 
                for i in seg: t=(i-a)/(b-a); rad[j,i]=rad[j,a]*(1-t)+rad[j,b%na]*t+.004*np.sin(np.pi*t)
    rad=gaussian_filter(rad,(.8,1.0),mode=('nearest','wrap')); rad[-1]=.004
    # 6) 모자처럼 쓸 앞머리 그림 (머리 좌표)
    X0,X1,Y0,Y1=-.11,.11,1.585,1.865; gw,gh=220,280; gx,gy=np.meshgrid(np.linspace(X0,X1,gw),np.linspace(Y1,Y0,gh)); G=smp(J,np.c_[gx.ravel(),gy.ravel()]).reshape(gh,gw,3); Image.fromarray((G*255).astype('uint8')).save(OUT+k+'.png')
    ke=np.unique(A); rr=-np.ones(len(V),int); rr[ke]=np.arange(len(ke)); V,NN,C=V[ke],NN[ke],C[ke]; A=rr[A]
    head=dict(nv=len(V),nt=len(A),hair=[round(float(x),4) for x in hair],na=na,ny=ny,y0=1.56,y1=1.836,rad=[int(x*1e5) for x in rad.ravel()],top10=float(T[10,1]))
    json.dump(head,open(OUT+k+'.json','w')); 
    with open(OUT+k+'.bin','wb') as fo: fo.write(V.astype('<f4').tobytes()); fo.write(NN.astype('<f4').tobytes()); fo.write(C.astype('<f4').tobytes()); fo.write(A.astype('<u4').tobytes())
    print(k,'점',len(V),'면',len(A),'머리색',hair.round(2))
    if show:
        o=[raster(V,A,C,NN,(420,460),(-.125,.125,1.57,1.844),a,amb=.72)[0] for a in (0,.5,1.1,1.57)]; Image.fromarray((np.clip(np.hstack(o),0,1)*255).astype('uint8')).save(f'/tmp/zi/hv/{k}.jpg')
if __name__=='__main__':
    show='-s' in sys.argv; 
    SK=json.load(open('/tmp/zi/skins.json'))
    for k in [a for a in sys.argv[1:] if a!='-s']: make(k,SK[k],show)
