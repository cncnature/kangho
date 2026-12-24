# 정면 얼굴 그림을 머리 좌표(미터)에 맞춘 색 그림과 깊이 표로 바꾼다
import sys,numpy as np,json,os
from PIL import Image
from scipy.ndimage import distance_transform_edt,map_coordinates,gaussian_filter
from scipy.interpolate import RBFInterpolator
import onnxruntime as ort
X0,X1,Y0,Y1=-0.11,0.11,1.585,1.865; W,H=440,560
OV=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]
seg=ort.InferenceSession('/tmp/zi/rb/u2net_human_seg.onnx')
def fg(im):
    x=np.asarray(im.resize((320,320),1)).astype('f')/255; x=((x-[.485,.456,.406])/[.229,.224,.225]).astype('f').transpose(2,0,1)[None]; y=seg.run(None,{seg.get_inputs()[0].name:x})[0][0,0]; y=(y-y.min())/(y.max()-y.min()); return np.asarray(Image.fromarray((y*255).astype('uint8')).resize(im.size,1))>200
out='/home/user/dongnyang/tools/paint/face'; os.makedirs(out,exist_ok=True)
for k in sys.argv[1:]:
    man=k.startswith('m_') or k.startswith('mhero'); im=Image.open(f'/tmp/zi/front/{k}.png').convert('RGB'); A=np.asarray(im).astype('f'); L=np.load(f'/tmp/zi/front/{k}.npy').copy()
    # 고개가 기운 만큼 바로 세운다
    e=L[263]-L[33]; th=np.arctan2(e[1],e[0]); c0=(L[33]+L[263])/2; R=np.array([[np.cos(th),np.sin(th)],[-np.sin(th),np.cos(th)]]); P=(L[:,:2]-c0[:2])@R.T
    CH=1.598 if man else 1.606; top=1.779; sy=(top-CH)/(P[152,1]-P[10,1]); mx=(P[234,0]+P[454,0])/2; sx=(0.0785 if man else 0.0765)*2/(P[454,0]-P[234,0]); asp=sx/sy
    px=(P[:,0]-mx)*sx; py=CH+(P[152,1]-P[:,1])*sy; print(k,'가로세로비',round(asp,3),'눈높이',round(py[[159,386,145,374]].mean(),4),'기울기',round(np.degrees(th),1))
    gx,gy=np.meshgrid(np.linspace(X0,X1,W),np.linspace(Y1,Y0,H)); qx=gx/sx+mx; qy=P[152,1]-(gy-CH)/sy; q=np.stack([qx,qy],-1)@R+c0[:2]
    m=fg(im); m=distance_transform_edt(m)>3; idx=distance_transform_edt(~m,return_distances=False,return_indices=True); F=A[idx[0],idx[1]]
    C=np.stack([map_coordinates(F[...,i],[q[...,1],q[...,0]],order=1,mode='nearest') for i in range(3)],-1)
    # 볼의 밝기를 고르게 맞춘다
    Image.fromarray(np.clip(C,0,255).astype('uint8')).save(f'{out}/{k}.png')
    ck=[50,280,101,330,205,425]; skin=np.median([A[int(L[i,1])-3:int(L[i,1])+4,int(L[i,0])-3:int(L[i,0])+4].reshape(-1,3).mean(0) for i in ck],0)
    yy=lambda y:int((Y1-y)/(Y1-Y0)*H); xx=lambda x:int((x-X0)/(X1-X0)*W); hr=np.concatenate([C[yy(1.826):yy(1.796),xx(-.066):xx(-.035)].reshape(-1,3),C[yy(1.826):yy(1.796),xx(.035):xx(.066)].reshape(-1,3)]); lm=hr.sum(1); hr=hr[(lm>=np.percentile(lm,25))&(lm<=np.percentile(lm,85))]; hair=hr.mean(0)
    z=-L[:,2]*sx; z=z-(py-CH)*((z[10]-z[152]-0.004)/(top-CH)); z=z-z[10]; gxs,gys=np.linspace(X0,X1,111),np.linspace(Y0,Y1,141); g=np.stack(np.meshgrid(gxs,gys),-1).reshape(-1,2); Z=RBFInterpolator(np.stack([px,py],-1)[:468],z[:468],smoothing=2e-8,kernel='thin_plate_spline')(g); Z=Z.reshape(141,111); xx=np.abs(gxs)[None,:]; yy=gys[:,None]; wn=np.clip((0.050-xx)/0.016,0,1)*np.clip((1.80-yy)/0.02,0,1); wn=np.clip(wn-0.0,0,1); Z=(gaussian_filter(Z,1.6)*wn+gaussian_filter(Z,7)*(1-wn)).ravel()
    oval=[[round(float(px[i]),5),round(float(py[i]),5)] for i in OV]
    json.dump(dict(skin=[round(float(v)/255,4) for v in skin],hair=[round(float(v)/255,4) for v in hair],oval=oval,z=[int(v*1e5) for v in Z],nx=111,ny=141,edge=float(np.mean(z[[234,454]])),tip=float(z[1]),eye=float(py[[159,386,145,374]].mean())),open(f'{out}/{k}.json','w'))
