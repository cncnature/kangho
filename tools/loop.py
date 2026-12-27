"""곡을 게임에 넣기 좋게 다듬는다: 앞뒤의 고요를 자르고, 끝을 앞머리에 겹쳐 끊김 없이 되풀이되게 하고, 크기를 맞춰 128k mp3 로 만든다.
python3 tools/loop.py 원본.mp3 public/music/이름.mp3 [겹치는 초=2] [크기 dB=-15]"""
import subprocess, sys
import numpy as np
src, dst = sys.argv[1:3]; X = float(sys.argv[3]) if len(sys.argv) > 3 else 2.0; LV = float(sys.argv[4]) if len(sys.argv) > 4 else -15.0; SR = 44100
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, '<f4').reshape(-1, 2).copy()
w = SR // 20; e = np.sqrt((x[:len(x) // w * w].reshape(-1, w * 2) ** 2).mean(1)); ref = np.sqrt((x ** 2).mean()); on = np.where(e > ref * 0.03)[0]; tail = np.where(e > ref * 0.16)[0]
a, b = max(0, on[0] * w - w // 2), min(len(x), (tail[-1] + 1) * w); x = x[a:b]; n = int(X * SR); t = np.linspace(0, 1, n)[:, None]
# 끝 n 만큼을 앞머리 위에 겹친다. 앞머리는 곧바로 힘 있게 들리도록 빠르게 올린다
head = x[:n] * np.minimum(1, t * 3) ** 0.5 + x[-n:] * np.cos(t * np.pi / 2); y = np.concatenate([head, x[n:-n]])
y *= 10 ** (LV / 20) / np.sqrt((y ** 2).mean()); p = np.abs(y); y = np.where(p > 0.8, np.sign(y) * (0.8 + 0.18 * np.tanh((p - 0.8) / 0.18)), y)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', '-c:a', 'libmp3lame', '-b:a', '128k', '-map_metadata', '-1', dst], input=y.astype('<f4').tobytes(), check=True)
print(f'{dst}: {len(x) / SR:.1f}s -> {len(y) / SR:.1f}s, peak {np.abs(y).max():.2f}')
