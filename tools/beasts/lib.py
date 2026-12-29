"""괴물 빚기: 둥근 덩어리(거리장)를 이어 붙여 살을 만들고, 뼈와 동작까지 한 번에 굽는다.
밖에서 가져온 모형 없이 모든 모습을 글(cast.py)로 적는다. 나온 것은 public/m/<이름>.bin (정점색 + 뼈 넷 + 프레임별 뼈 행렬)."""
import json, struct, pathlib
import numpy as np
from skimage.measure import marching_cubes
import fast_simplification

ROOT = pathlib.Path(__file__).resolve().parents[2]
V = lambda *a: np.array(a, float)
TAU = np.pi * 2
hx = lambda h: np.array([(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255]) if isinstance(h, int) else np.asarray(h, float)
unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
mix = lambda a, b, t: a + (b - a) * t


def rot(x=0, y=0, z=0):
    """y, x, z 차례로 도는 회전 (라디안)"""
    cx, sx, cy, sy, cz, sz = np.cos(x), np.sin(x), np.cos(y), np.sin(y), np.cos(z), np.sin(z)
    X = np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]]); Y = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]); Z = np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]])
    return Y @ X @ Z


def between(a, b):
    a, b = unit(np.asarray(a, float)), unit(np.asarray(b, float)); v = np.cross(a, b); c = float(a @ b)
    if c < -0.9999: ax = unit(np.cross(a, V(1, 0, 0) if abs(a[0]) < .9 else V(0, 1, 0))); return 2 * np.outer(ax, ax) - np.eye(3)
    K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)


def noise(p, f=1.0, seed=0):
    """값 잡음 -1..1"""
    q = p * f + seed * 17.13; i = np.floor(q).astype(np.int64); u = q - i; u = u * u * (3 - 2 * u); o = 0
    def h(x, y, z): n = (x * 374761393 + y * 668265263 + z * 2147483647 + seed * 1274126177) & 0xffffffff; n = ((n ^ (n >> 13)) * 1274126177) & 0xffffffff; return ((n ^ (n >> 16)) & 0xffff) / 32767.5 - 1
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1): o = o + h(i[..., 0] + a, i[..., 1] + b, i[..., 2] + c) * (u[..., 0] if a else 1 - u[..., 0]) * (u[..., 1] if b else 1 - u[..., 1]) * (u[..., 2] if c else 1 - u[..., 2])
    return o


def cells(p, f, seed=0):
    """돌과 비늘 무늬: 가장 가까운 두 씨앗까지 거리의 차 (0 = 금)"""
    q = p * f; i = np.floor(q); best = np.full(p.shape[:-1], 9.); second = best.copy(); 
    for a in (-1, 0, 1):
        for b in (-1, 0, 1):
            for c in (-1, 0, 1):
                n = i + V(a, b, c); s = np.sin(n @ np.array([[127.1, 269.5, 113.5], [311.7, 183.3, 271.9], [74.7, 246.1, 124.6]]) + seed) * 43758.5453; j = n + (s - np.floor(s)); d = np.linalg.norm(q - j, axis=-1)
                near = d < best; second = np.where(near, best, np.minimum(second, d)); best = np.where(near, d, best)
    return second - best


class Beast:
    def __init__(self, name, h=1.8, tris=3600, res=96, blend=.03):
        self.name, self.h, self.tris, self.res, self.blend = name, h, tris, res, blend
        self.bones, self.par, self.pos, self.prims, self.parts, self.rough = [], [], [], [], [], None
        self.clips, self.frames = {}, []; self.flat = 0; self.ao = 1; self.tone = None

    # ── 뼈
    def bone(self, n, par, p): self.bones.append(n); self.par.append(self.bones.index(par) if par is not None else -1); self.pos.append(np.asarray(p, float)); return n
    def J(self, n): return self.pos[self.bones.index(n)]
    def b(self, n): return self.bones.index(n)

    # ── 살. w 는 뼈 이름, 또는 [(이름, 힘)...]
    def _p(self, f, lo, hi, w, c, k): self.prims.append((f, np.asarray(lo, float), np.asarray(hi, float), [(w, 1.)] if isinstance(w, str) else w, c if callable(c) else hx(c), k)); return self
    def cap(self, a, b, ra, rb, w, c, k=.05):
        """굵기가 다른 두 공을 이은 살"""
        a, b = np.asarray(a, float), np.asarray(b, float); d = b - a; L = float(d @ d) + 1e-9
        f = lambda p: (lambda t: np.linalg.norm(p - a - t[..., None] * d, axis=-1) - (ra + (rb - ra) * t))(np.clip((p - a) @ d / L, 0, 1)); m = max(ra, rb)
        return self._p(f, np.minimum(a, b) - m, np.maximum(a, b) + m, w, c, k)
    def ell(self, o, r, w, c, k=.05, R=None):
        o, r = np.asarray(o, float), np.broadcast_to(np.asarray(r, float), 3)
        def f(p):
            q = p - o; q = q @ R if R is not None else q; a = np.linalg.norm(q / r, axis=-1); g = np.linalg.norm(q / (r * r), axis=-1); return np.where(g > 1e-6, a * (a - 1) / np.maximum(g, 1e-6), -r.min())
        m = r.max() if R is not None else r; return self._p(f, o - m, o + m, w, c, k)
    def box(self, o, s, w, c, k=.01, r=.02, R=None):
        o, s = np.asarray(o, float), np.asarray(s, float) - r
        def f(p): q = p - o; q = np.abs(q @ R if R is not None else q) - s; return np.linalg.norm(np.maximum(q, 0), axis=-1) + np.minimum(q.max(-1), 0) - r
        m = np.full(3, np.linalg.norm(s) + r); return self._p(f, o - m, o + m, w, c, k)
    def path(self, pts, rs, w, c, k=.05):
        for i in range(len(pts) - 1): self.cap(pts[i], pts[i + 1], rs[i], rs[i + 1], w[i] if isinstance(w, list) and not isinstance(w[0], tuple) else w, c, k)
        return self

    # ── 또렷한 조각 (눈, 이빨, 뿔, 천, 갑옷): 거리장을 거치지 않는다
    def mesh(self, v, f, c, w, flow=0, two=False, smooth=True):
        """w: 뼈 이름 | (N,뼈수) 배열 | 함수(p)->[(이름, 힘배열)]"""
        v, f = np.asarray(v, float), np.asarray(f, int); n = len(v)
        if not smooth: v, f = v[f].reshape(-1, 3), np.arange(f.size).reshape(-1, 3); c = c if callable(c) or np.ndim(c) < 2 else np.asarray(c)[np.asarray(f).ravel()]; n = len(v)
        fn = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); N = np.zeros_like(v)
        for i in range(3): np.add.at(N, f[:, i], fn)
        N = unit(N); C = c(v) if callable(c) else np.broadcast_to(hx(c), (n, 3)); W = np.zeros((n, 160))
        if isinstance(w, str): W[:, self.b(w)] = 1
        elif callable(w):
            for nm, x in w(v): W[:, self.b(nm)] += x
        else:
            for nm, x in w: W[:, self.b(nm)] += x
        fl = np.broadcast_to(np.asarray(flow(v) if callable(flow) else flow, float), n); self.parts.append((v, f, N, np.asarray(C, float), W, fl))
        if two: self.parts.append((v, f[:, ::-1], -N, np.asarray(C, float) * .82, W, fl))
        return self
    def ball(self, o, r, w, c, n=8, R=None):
        r = np.broadcast_to(np.asarray(r, float), 3); m = n // 2; v, f = [], []
        for i in range(m + 1):
            for j in range(n): a, b = np.pi * i / m, TAU * j / n; v.append([np.sin(a) * np.cos(b), np.cos(a), np.sin(a) * np.sin(b)])
        for i in range(m):
            for j in range(n): a, b, c0, d = i * n + j, i * n + (j + 1) % n, (i + 1) * n + j, (i + 1) * n + (j + 1) % n; f += ([[a, b, d]] if i else []) + ([[a, d, c0]] if i < m - 1 else []) if i else [[a, d, c0]]
        v = np.array(v) * r; v = v @ R.T if R is not None else v; f = np.array(f); v = v + np.asarray(o, float); k = v[f]; s = np.einsum('ij,ij->i', np.cross(k[:, 1] - k[:, 0], k[:, 2] - k[:, 0]), k.mean(1) - np.asarray(o, float)); f[s < 0] = f[s < 0][:, ::-1]
        return self.mesh(v, f, c, w)
    def eye(self, o, r, w, c=0xffe050, pupil=0x101010, look=(0, 0, 1), slit=.35):
        """눈알과 세로 눈동자"""
        o = np.asarray(o, float); l = unit(np.asarray(look, float)); self.ball(o, r, w, c, 8)
        if pupil is not None: self.ball(o + l * r * .62, (r * slit, r * .62, r * .5), w, pupil, 6, between(V(0, 0, 1), l))
        return self
    def tube(self, pts, rs, w, c, n=6, flow=0, smooth=True, flat=1.0, cap=True):
        """길을 따라가는 관. 뿔, 발톱, 자루. c 는 색 또는 길이에 따른 색 둘"""
        pts = np.asarray(pts, float); rs = np.broadcast_to(np.asarray(rs, float), len(pts)); T = unit(np.gradient(pts, axis=0)); u = unit(np.cross(T[0], V(.31, .9, .2) if abs(T[0][1]) < .9 else V(1, 0, 0))); v, C, two = [], [], isinstance(c, (tuple, list)) and len(c) == 2
        for i, p in enumerate(pts):
            u = unit(u - T[i] * (u @ T[i])); s = np.cross(T[i], u)
            for j in range(n): a = TAU * j / n; v.append(p + (np.cos(a) * u + np.sin(a) * s * flat) * rs[i]); C.append(mix(hx(c[0]), hx(c[1]), i / (len(pts) - 1)) if two else hx(c) if not callable(c) else 0)
        f = [];
        for i in range(len(pts) - 1):
            for j in range(n): a, b, e, d = i * n + j, i * n + (j + 1) % n, (i + 1) * n + j, (i + 1) * n + (j + 1) % n; f += [[a, b, d], [a, d, e]]
        if cap:
            for e, r in ((0, 1), (len(pts) - 1, 0)):
                k = len(v); v.append(pts[e]); C.append(C[e * n]); f += [[k, e * n + (j + 1) % n, e * n + j] if r else [k, e * n + j, e * n + (j + 1) % n] for j in range(n)]
        if isinstance(w, list) and w and isinstance(w[0], str): L = np.repeat(np.linspace(0, len(w) - 1, len(pts)), n); L = np.concatenate([L, [0, len(w) - 1]]) if cap else L; W = [(b, np.clip(1 - np.abs(L - i), 0, 1)) for i, b in enumerate(w)]
        else: W = w
        fl = np.concatenate([np.repeat(np.linspace(0, flow, len(pts)), n), [0, flow] if cap else []]) if flow else 0
        return self.mesh(v, f, c if callable(c) else np.array(C), W, fl, smooth=smooth)
    def horn(self, a, d, L, r, w, c=(0x5a4636, 0xe8dcc0), curl=(0, 0, 0), n=7, m=6, flat=1.):
        """a 에서 d 쪽으로 L 만큼, curl 쪽으로 휘는 뿔"""
        a, d, k = np.asarray(a, float), unit(np.asarray(d, float)), np.asarray(curl, float); t = np.linspace(0, 1, n)[:, None]; return self.tube(a + (d * t + k * t * t) * L, r * (1 - np.linspace(0, .96, n) ** 1.3), w, c, m, flat=flat)
    def claws(self, o, d, w, n=3, L=.06, r=.012, spread=.03, side=(1, 0, 0), c=(0x2a2420, 0xd8ccb0), curl=(0, -.4, 0)):
        for i in range(n): x = (i - (n - 1) / 2); self.horn(np.asarray(o, float) + np.asarray(side, float) * x * spread, np.asarray(d, float) + np.asarray(side, float) * x * .12, L, r, w, c, curl, 4, 5)
        return self
    def sheet(self, P, c, w, flow=0, two=True):
        """P[i][j] 격자의 천이나 날개막. c 는 색 또는 (행,열 0..1)->색"""
        P = np.asarray(P, float); a, b = P.shape[:2]; v = P.reshape(-1, 3); f = []; I, Jj = np.meshgrid(np.linspace(0, 1, a), np.linspace(0, 1, b), indexing='ij')
        for i in range(a - 1):
            for j in range(b - 1): q = i * b + j; f += [[q, q + b, q + b + 1], [q, q + b + 1, q + 1]]
        C = np.array([c(x, y) for x, y in zip(I.ravel(), Jj.ravel())]) if callable(c) else c; W = w(I.ravel(), Jj.ravel()) if callable(w) else w; fl = flow(I.ravel(), Jj.ravel()) if callable(flow) else flow
        return self.mesh(v, f, C, W, fl, two)
    def lathe(self, prof, w, c, n=14, o=(0, 0, 0), e=1., flow=0, two=False, jag=0, a0=0, a1=TAU):
        """[(반지름, 높이)...] 을 돌린 옷자락, 투구, 고리. e = 앞뒤 납작함"""
        full = abs(a1 - a0 - TAU) < 1e-6; m = n if full else n + 1; A = a0 + (a1 - a0) * np.arange(m) / n; o = np.asarray(o, float); P = np.array([[o + V(np.sin(a) * r, y + (jag * ((j % 2) - .5) if i == len(prof) - 1 else 0), np.cos(a) * r * e) for j, a in enumerate(A)] for i, (r, y) in enumerate(prof)]); v = P.reshape(-1, 3); f = []
        for i in range(len(prof) - 1):
            for j in range(n): a, b = i * m + j, i * m + (j + 1) % m; f += [[a, a + m, b + m], [a, b + m, b]]
        t = np.repeat(np.linspace(0, 1, len(prof)), m); C = np.array([c(x) for x in t]) if callable(c) else np.repeat([hx(x) for x in c], m, 0) if isinstance(c, list) else c
        W = w(t, v) if callable(w) else w; f = np.array(f); g = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); s = np.einsum('ij,ij->i', g, (v[f].mean(1) - o - V(0, np.mean([p[1] for p in prof]), 0))); 
        if s.sum() < 0: f = f[:, ::-1]
        return self.mesh(v, f, C, W, flow(t) if callable(flow) else flow, two)

    # ── 거리장 → 그물
    def field(self, p):
        d = np.full(p.shape[:-1], 1e3)
        for f, lo, hi, w, c, k in self.prims:
            e = f(p); h = np.clip(k - np.abs(d - e), 0, None) / max(k, 1e-6); d = np.minimum(d, e) - h * h * k * .25
        return d + (self.rough(p) if self.rough else 0)
    def body(self):
        if not self.prims: return
        lo = np.min([p[1] for p in self.prims], 0) - .05; hi = np.max([p[2] for p in self.prims], 0) + .05; s = (hi - lo).max() / self.res; n = np.ceil((hi - lo) / s).astype(int) + 1; D = np.full(n, 1e2, np.float32); ax = [lo[i] + np.arange(n[i]) * s for i in range(3)]
        for f, a, b, w, c, k in self.prims:
            i0 = np.clip(np.floor((a - k - 3 * s - lo) / s).astype(int), 0, n - 1); i1 = np.clip(np.ceil((b + k + 3 * s - lo) / s).astype(int) + 1, 1, n); g = np.stack(np.meshgrid(*[ax[i][i0[i]:i1[i]] for i in range(3)], indexing='ij'), -1); e = f(g); S = tuple(slice(i0[i], i1[i]) for i in range(3)); d = D[S]; h = np.clip(k - np.abs(d - e), 0, None) / max(k, 1e-6); D[S] = np.minimum(d, e) - h * h * k * .25
        if self.rough: m = np.abs(D) < s * 4 + .08; g = np.stack(np.meshgrid(*ax, indexing='ij'), -1); D[m] += self.rough(g[m])
        v, f, _, _ = marching_cubes(D, 0); f = f[:, ::-1]; v = v * s + lo; k = len(f)
        if any(callable(p[4]) for p in self.prims):   # 무늬가 있는 곳은 아주 얕게 돋워, 그물을 성기게 줄여도 무늬의 점이 남게 한다
            i = np.concatenate([np.argmin(np.stack([p[0](q) for p in self.prims], 1), 1) for q in np.array_split(v, 8)]); l = np.zeros(len(v))
            for j, p in enumerate(self.prims):
                m = i == j
                if m.any() and callable(p[4]): l[m] = p[4](v[m]) @ V(.3, .6, .1) - .4
            g = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); N = np.zeros_like(v); [np.add.at(N, f[:, a], g) for a in range(3)]; N = unit(N); d = unit(np.stack([self.field(v[:200] + e) - self.field(v[:200] - e) for e in np.eye(3) * s], -1)); N = N if (N[:200] * d).sum() > 0 else -N; v = v + N * (l * .022 * self.h / 1.8)[:, None]
        if k > self.tris: v, f = fast_simplification.simplify(v.astype(np.float32), f.astype(np.int32), 1 - self.tris / k, agg=4)
        v = np.asarray(v, float); e = s * .5; N = unit(np.stack([self.field(v + d) - self.field(v - d) for d in np.eye(3) * e], -1)); g = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]])
        if np.einsum('ij,ij->i', g, N[f[:, 0]]).sum() < 0: f = f[:, ::-1]
        E = np.stack([p[0](v) for p in self.prims], 1); m = E.min(1, keepdims=True); wc = np.exp(-(E - m) / (.012 * self.h / 1.8)); wc /= wc.sum(1, keepdims=True); wb = np.exp(-(E - m) / (self.blend * self.h / 1.8)); wb /= wb.sum(1, keepdims=True)
        C = sum(wc[:, i, None] * (p[4](v) if callable(p[4]) else p[4]) for i, p in enumerate(self.prims)); W = np.zeros((len(v), 160))
        for i, p in enumerate(self.prims):
            for nm, x in p[3]: W[:, self.b(nm)] += wb[:, i] * (x(v) if callable(x) else x)
        a = np.ones(len(v))
        for t in (.03, .07, .14): q = t * self.h / 1.8; a -= .30 * np.clip((q - self.field(v + N * q)) / q, 0, 1)
        C = C * (1 - self.ao * (1 - np.clip(a, .35, 1)))[:, None] * (.93 + .07 * np.clip(N[:, 1:2], -1, 1))
        if self.flat: v2, f2 = v[f].reshape(-1, 3), np.arange(f.size).reshape(-1, 3); g = unit(np.cross(v2[1::3] - v2[0::3], v2[2::3] - v2[0::3])); n2 = unit(mix(N[f].reshape(-1, 3), np.repeat(g, 3, 0), self.flat)); C2 = np.repeat(C[f].mean(1), 3, 0); self.parts.insert(0, (v2, f2, n2, mix(C[f].reshape(-1, 3), C2, .6), W[f].reshape(-1, 160), np.zeros(len(v2)))); return
        self.parts.insert(0, (v, f, N, C, W, np.zeros(len(v))))

    # ── 동작. fn(t 0..1) -> (뿌리 옮김, 뿌리 회전, {뼈: 안쪽 회전}, {뼈: (바깥 회전, 자리)})
    def clip(self, name, dur, fn, loop=False, fps=15):
        n = max(2, round(dur * fps)); self.clips[name] = dict(f=len(self.frames), n=n, d=round(n / fps, 3), loop=loop)
        for i in range(n): self.frames.append(self.fk(*fn(i / n if loop else i / (n - 1))))
        return self
    def fk(self, T, R0, loc, world=None):
        world = world or {}; nb = len(self.bones); M = np.zeros((nb, 3, 4)); R, P = [None] * nb, [None] * nb
        for i in range(nb):
            n, q = self.bones[i], self.par[i]
            if n in world: R[i], P[i] = world[n]; R[i] = np.asarray(R[i]); P[i] = P[q] + R[q] @ (self.pos[i] - self.pos[q]) if P[i] is None else P[i]
            elif q < 0: R[i] = R0 @ loc.get(n, np.eye(3)); P[i] = self.pos[i] + T
            else: R[i] = R[q] @ loc.get(n, np.eye(3)); P[i] = P[q] + R[q] @ (self.pos[i] - self.pos[q])
            M[i, :, :3] = R[i]; M[i, :, 3] = P[i] - R[i] @ self.pos[i]
        return M

    # ── 묶기
    def save(self, out=None):
        self.body(); v, f, N, C, W, F, k = [], [], [], [], [], [], 0
        for a, b, c, d, e, g in self.parts: v.append(a); f.append(np.asarray(b) + k); N.append(c); C.append(d); W.append(e); F.append(g); k += len(a)
        v, f, N, C, W, F = map(np.concatenate, (v, f, N, C, W, F)); C = self.tone(v, C) if self.tone else C
        if len(v) > 65000: raise SystemExit(f'{self.name}: 점이 너무 많다 {len(v)}')
        o = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, o, 1); w /= np.maximum(w.sum(1, keepdims=True), 1e-9); q = np.round(w * 255).astype(int); q[:, 0] += 255 - q.sum(1)
        A = dict(pos=v.astype(np.float32).ravel(), nor=np.pad(np.round(np.clip(N, -1, 1) * 127), ((0, 0), (0, 1))).astype(np.int8).ravel(), col=np.round(np.clip(np.column_stack([C, F]), 0, 1) * 255).astype(np.uint8).ravel(), si=o.astype(np.uint8).ravel(), sw=q.astype(np.uint8).ravel(), idx=f.astype(np.uint16).ravel(), anim=np.array(self.frames).astype(np.float16).view(np.uint16).ravel())
        T = dict(float32='Float32Array', int8='Int8Array', uint8='Uint8Array', uint16='Uint16Array'); head = dict(bones=self.bones, clips=self.clips, frames=len(self.frames), h=self.h, a={}); off = 0
        for n, a in A.items(): off = (off + 3) & ~3; head['a'][n] = [off, len(a), T[str(a.dtype)]]; off += a.nbytes
        j = json.dumps(head, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4); u = bytearray(4 + len(j) + off); u[:4] = struct.pack('<I', len(j)); u[4:4 + len(j)] = j
        for n, a in A.items(): s = 4 + len(j) + head['a'][n][0]; u[s:s + a.nbytes] = a.tobytes()
        p = pathlib.Path(out or ROOT / 'public/m') / f'{self.name}.bin'; p.write_bytes(u); print(f'{self.name:14s} 점 {len(v):6d} 면 {len(f):6d} 뼈 {len(self.bones):2d} 프레임 {len(self.frames):3d} {len(u) // 1024} KB', flush=True); return self


def unpack(name):
    b = (ROOT / f'public/m/{name}.bin').read_bytes(); n = struct.unpack('<I', b[:4])[0]; h = json.loads(b[4:4 + n]); T = dict(Float32Array=np.float32, Int8Array=np.int8, Uint8Array=np.uint8, Uint16Array=np.uint16)
    return h, {k: np.frombuffer(b, T[t], l, 4 + n + o) for k, (o, l, t) in h['a'].items()}
