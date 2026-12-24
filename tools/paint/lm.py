import mediapipe as mp,sys,numpy as np,json
from mediapipe.tasks.python import vision,BaseOptions
import glob,os
d=vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=BaseOptions(model_asset_path='/tmp/zi/rb/face_landmarker.task',delegate=BaseOptions.Delegate.CPU),output_facial_transformation_matrixes=True))
for k in sys.argv[1:]:
    im=mp.Image.create_from_file(f'/tmp/zi/front/{k}.png'); r=d.detect(im)
    if not r.face_landmarks: print(k,'none'); continue
    L=np.array([[p.x*im.width,p.y*im.height,p.z*im.width] for p in r.face_landmarks[0]]); np.save(f'/tmp/zi/front/{k}.npy',L)
    print(k,{n:L[i].round(1).tolist() for n,i in dict(top=10,chin=152,l=234,r=454,eyeL=159,eyeR=386,nose=1,mouth=13).items()})
