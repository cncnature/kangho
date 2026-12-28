# 현세 초상(modern.py 가 그린 정면 그림)을 두상 모형에 입혀 public/m/f_<이름>.bin 을 만든다. 게임은 이 얼굴을 현세의 몸에 얹는다(src/gfx/hunter.js).
# 준비: pip install mediapipe scipy trimesh matplotlib rtree, 그리고 face_landmarker.task 를 /tmp/zi/rb 에. python3 modernhead.py m_magyo ...
import os, sys, json, struct, shutil
H = os.path.dirname(os.path.abspath(__file__)); Z = '/tmp/zi/'; os.environ.update(FINE='.62', OWN='.45', SHADE='.70', OUT=Z + 'mhead/')
import numpy as np
from PIL import Image
os.makedirs(Z + 'front', exist_ok=True)
for f in ('base_m.npz', 'base_m.npy'): shutil.copy(f'{H}/src/{f}', Z + f)
d = np.load(f'{H}/src/landmarks.npz')
for k in d.files: np.save(f'{Z}front/{k}.npy', d[k])   # 평균 얼굴을 셈하는 데 쓰는 기준점
sys.path.insert(0, H); import mediapipe as mp; from mediapipe.tasks.python import vision, BaseOptions; import head
det = vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=BaseOptions(model_asset_path=Z + 'rb/face_landmarker.task', delegate=BaseOptions.Delegate.CPU)))
head.geo('m'); SK = {k: np.array(v) * [.945, .905, .875] for k, v in json.load(open(f'{H}/src/skins.json')).items()}   # 바깥 활동을 하는 사람의 건강한 살빛
for k in sys.argv[1:]:
    im = Image.open(f'{Z}mod/x_{k}.png').convert('RGB'); im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS); im.save(f'{Z}front/{k}.png'); a = np.asarray(im)
    L = det.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=a)).face_landmarks[0]; np.save(f'{Z}front/{k}.npy', np.array([[p.x * im.width, p.y * im.height, p.z * im.width] for p in L])); print(k, '얼굴 높이', round((L[152].y - L[10].y) * im.height))
    head.make(k, SK[k], True); J = json.load(open(f'{Z}mhead/{k}.json')); b = open(f'{Z}mhead/{k}.bin', 'rb').read(); n = J['nv']; V, N, C = (np.frombuffer(b, '<f4', n * 3, i * n * 12).reshape(-1, 3).copy() for i in range(3)); A = np.frombuffer(b, '<u4', J['nt'] * 3, n * 36); assert n < 65536
    w = np.clip((V[:, 1] - 1.46) / .12, 0, 1); K = -.03; y = V[:, 1].copy(); V[:, 0] *= 1 + K * w; V[:, 1] += w * ((y - 1.60) * K - .018); V[:, 2] += w * K * (V[:, 2] - .043)   # bake.js 의 enlarge 와 같다
    q = lambda x: np.c_[x, np.zeros(n)]; parts = dict(pos=(V.astype('<f4'), 'Float32Array'), nor=(q(np.round(N * 127)).astype('i1'), 'Int8Array'), col=(q(np.round(np.clip(C, 0, 1) * 255)).astype('u1'), 'Uint8Array'), idx=(A.astype('<u2'), 'Uint16Array'))
    off = 0; hd = {'a': {}, 'hair': [int(x * 255) for x in J['hair']], 'skin': [int(x * 255) for x in SK[k]]}; body = b''
    for m, (x, t) in parts.items(): body += b'\0' * (-len(body) % 4); hd['a'][m] = [len(body), int(x.size), t]; body += x.tobytes()
    j = json.dumps(hd).encode(); j += b' ' * (-len(j) % 4); open(f'{H}/../../public/m/f_{k}.bin', 'wb').write(struct.pack('<I', len(j)) + j + body); print(k, n, len(body) // 1024, 'KB')
