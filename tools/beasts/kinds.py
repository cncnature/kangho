"""뼈대 네 갈래: 두 발(사람 동작을 옮겨 쓴다), 네 발, 긴 몸, 그 밖. 살붙이기 도우미도 여기 있다."""
import numpy as np
from lib import *

B20 = ['Hips', 'Abdomen', 'Torso', 'Chest', 'Neck', 'Head', 'ShoulderL', 'UpperArmL', 'LowerArmL', 'HandL', 'ShoulderR', 'UpperArmR', 'LowerArmR', 'HandR', 'UpperLegL', 'LowerLegL', 'FootL', 'UpperLegR', 'LowerLegR', 'FootR']
PAR = dict(Hips=None, Abdomen='Hips', Torso='Abdomen', Chest='Torso', Neck='Chest', Head='Neck')
for _s in 'LR': PAR.update({'Shoulder' + _s: 'Chest', 'UpperArm' + _s: 'Shoulder' + _s, 'LowerArm' + _s: 'UpperArm' + _s, 'Hand' + _s: 'LowerArm' + _s, 'UpperLeg' + _s: 'Hips', 'LowerLeg' + _s: 'UpperLeg' + _s, 'Foot' + _s: 'LowerLeg' + _s})
_h, _a = unpack('anim_m'); SRC = _a['anim'].view(np.float16).astype(float).reshape(_h['frames'], 20, 3, 4); CL = _h['clips']
REST = dict(Hips=(0, .96, .045), Abdomen=(0, 1.0, .045), Torso=(0, 1.16, .038), Chest=(0, 1.377, .041), Neck=(0, 1.511, .043), Head=(0, 1.587, .043), ShoulderL=(.099, 1.395, .064), UpperArmL=(.152, 1.432, .06), LowerArmL=(.334, 1.432, .056), HandL=(.568, 1.432, .085), UpperLegL=(.121, .964, .045), LowerLegL=(.121, .533, .087), FootL=(.121, .06, .062))
_HR = np.array(REST['Hips'])
ease = lambda t: t * t * (3 - 2 * t)
bump = lambda t, a, b, c: float(sm(a, b, t) * (1 - sm(b, c, t)))   # a 에서 올라 b 에 꼭대기, c 에서 0
S, C = np.sin, np.cos


def human(name, h=1.8, leg=1., arm=1., tor=1., wide=1., hip=1., head=1., lean=0., clips=None, boss=0, attack='chop', idle='guard', run='run', ext=None, squat=0, **kw):
    """사람 동작을 쓰는 몸. 키와 비율은 자유롭다"""
    b = Beast(name, h, **kw); k = h / 1.8; J = {}
    for n, p in REST.items():
        x, y, z = p; low = min(y, .96) * leg + max(0, min(y, 1.52) - .96) * tor + max(0, y - 1.52)
        if n.startswith('UpperLeg'): x *= hip
        if n.startswith('LowerLeg') or n.startswith('Foot'): x *= hip
        if n in ('ShoulderL', 'UpperArmL'): x *= wide
        if n in ('LowerArmL', 'HandL'): x = .152 * wide + (x - .152) * arm
        J[n] = V(x, low, z) * k
        if n[-1] == 'L' and n != 'L': J[n[:-1] + 'R'] = J[n] * V(-1, 1, 1)
    for n in B20: b.bone(n, PAR[n], J[n])
    b.k, b.ext, b.lean, b.leg, b.ang = k, ext or (lambda c, t: {}), lean, leg, (attack, idle, run); b.want = clips; b.boss, b.squat = boss, squat
    return b


def act(b, only=None):
    """사람 동작을 이 몸의 길이에 맞게 옮겨 굽는다. 덧붙은 뼈는 b.ext(동작, 때) 가 움직인다"""
    atk, idle, run = b.ang; L = [('idle', idle, 1, 1), ('run', run, 1, 1), ('attack', atk, 0, 1), ('hit', 'hit', 0, 1), ('death', 'death', 0, .7)] + ([('raise', 'raise', 0, .8), ('slam', 'slam', 0, .8), ('slash', 'sliceH', 0, .8)] if b.boss else [])
    ln, up = rot(x=b.lean), ('Abdomen', 'Torso', 'Chest', 'Neck', 'Head', 'Shoulder', 'UpperArm', 'LowerArm', 'Hand')
    for name, src, loop, q in L:
        c = CL[src]; n = max(4, round(c['n'] * .62 * q)); b.clips[name] = dict(f=len(b.frames), n=n, d=c['d'], loop=bool(loop))
        for i in range(n):
            x = i / n * c['n'] if loop else i / (n - 1) * (c['n'] - 1); a = int(x); e = (a + 1) % c['n'] if loop else min(a + 1, c['n'] - 1); M = SRC[c['f'] + a] * (1 - x + a) + SRC[c['f'] + e] * (x - a); W = {}
            for j, bn in enumerate(B20):
                u, _, vt = np.linalg.svd(M[j, :, :3]); R = u @ vt
                if b.lean and bn.startswith(up): f = dict(Abdomen=.4, Torso=.8, Neck=.5, Head=.15).get(bn, 1.); R = rot(x=b.lean * f) @ R
                W[bn] = (R, None)
            T = (M[0, :, :3] @ _HR + M[0, :, 3] - _HR) * V(1, 1, 1) * b.k * b.leg; T[1] -= b.squat * b.k; W['Hips'] = (W['Hips'][0], b.J('Hips') + T); b.frames.append(b.fk(V(0, 0, 0), np.eye(3), b.ext(name, i / n if loop else i / (n - 1)), W))
    return b


# ── 살붙이기
def flesh(b, c, belly=None, chest=.16, waist=.125, pelvis=.135, uarm=.052, larm=.045, thigh=.082, shin=.055, hand=.05, foot=1., fat=0., neck=.05, deep=.72, digit=0, claw=None, musc=1., legc=None, armc=None, k=.05):
    """몸통과 팔다리. belly 는 배 쪽 색, fat 은 배 나온 정도"""
    s, J = b.k, b.J; belly = belly if belly is not None else c; legc = legc if legc is not None else c; armc = armc if armc is not None else c; hp, ab, to, ch = J('Hips'), J('Abdomen'), J('Torso'), J('Chest'); z = V(0, 0, 1)
    front = (lambda col, bel: lambda p: mix(hx(col), hx(bel), sm(.0, .09 * s, p[:, 2] - .05 * s)[:, None] * sm(.17 * s, .06 * s, np.abs(p[:, 0]))[:, None])) if belly is not c else (lambda col, bel: col); cc = front(c, belly) if not callable(c) else c
    b.ell(hp + V(0, .01, 0) * s, V(pelvis, .12, pelvis * deep) * s, 'Hips', cc, .07 * s); b.ell((ab + to) / 2 + V(0, 0, .02 + fat * .35) * s, V(waist + fat * .6, .16 + fat * .2, waist * deep + fat * .75) * s, [('Abdomen', .5), ('Torso', .5)], cc, .09 * s)
    b.ell(mix(to, ch, .7) + V(0, .0, .008) * s, V(chest, .175, chest * deep) * s, [('Chest', .75), ('Torso', .25)], cc, .08 * s); b.cap(ch + V(0, .02, -.01) * s, J('Head') + V(0, .02, 0) * s, neck * 1.25 * s, neck * s, 'Neck', c, .06 * s)
    for i, q in (('L', 1), ('R', -1)):
        m = V(q, 1, 1)
        if musc > .6: b.ell(ch + V(.07, -.02, .085 * deep / .72) * m * s, V(.075, .055, .035) * musc * s, 'Chest', cc, .05 * s)
        sh, ua, la, ha = (J(n + i) for n in ('Shoulder', 'UpperArm', 'LowerArm', 'Hand')); b.cap(sh, ua, .055 * s * musc, uarm * 1.25 * s, 'Shoulder' + i, armc, .06 * s); b.ell(mix(ua, la, .12), V(.075, uarm * 1.4, uarm * 1.35) * s, 'UpperArm' + i, armc, .04 * s)
        b.cap(ua, la, uarm * s, uarm * .86 * s, 'UpperArm' + i, armc, k * s); b.ell(mix(ua, la, .5) + V(0, 0, .015) * s, V(.085, uarm * 1.05, uarm * 1.1) * s * V(musc, 1, 1), 'UpperArm' + i, armc, .03 * s); b.cap(la, ha, larm * 1.12 * s, larm * .7 * s, 'LowerArm' + i, armc, k * s); b.ell(mix(la, ha, .28), V(.085, larm * 1.15, larm * 1.15) * s, 'LowerArm' + i, armc, .03 * s)
        if hand: fist(b, i, hand, armc, claw)
        ul, ll, ft = J('UpperLeg' + i), J('LowerLeg' + i), J('Foot' + i); b.cap(ul + V(0, .0, -.005) * s, ll, thigh * s, shin * 1.05 * s, 'UpperLeg' + i, legc, .06 * s); b.ell(mix(ul, ll, .3) + V(0, 0, .012) * s, V(thigh * 1.0, .16, thigh * 1.05) * s, 'UpperLeg' + i, legc, .04 * s)
        b.cap(ll, ft, shin * s, shin * .62 * s, 'LowerLeg' + i, legc, k * s); b.ell(mix(ll, ft, .28) + V(0, 0, -.018) * s, V(shin * .95, .11, shin * 1.05) * s, 'LowerLeg' + i, legc, .03 * s)
        f = foot * s
        if foot: b.cap(ft + V(0, -.012 * s, -.02 * f), ft + V(0, -.028 * s, .11 * f), .038 * f, .034 * f, 'Foot' + i, legc, .03 * s)
        if foot and claw is not None: b.claws(ft + V(0, -.036 * s, .13 * f), (0, -.1, 1), 'Foot' + i, 3, .06 * f, .013 * f, .026 * f, c=claw)
    return b


def fist(b, i, r, c, claw=None, open=0):
    """무기를 쥐는 주먹 (T자세에서 손가락은 -y 로 말린다)"""
    s, q = b.k, 1 if i == 'L' else -1; h = b.J('Hand' + i); n = 'Hand' + i
    b.ell(h + V(.045 * q, 0, 0) * s, V(.05, r * .62, r * .85) * s * V(1, 1, 1), n, c, .03 * s)
    for j in range(4): z = (j - 1.5) * r * .42; b.path([h + V(.075 * q, .008, z) * s, h + V(.115 * q, -.012, z) * s, h + V(.105 * q, -.048, z) * s], [.017 * s * r / .05] * 3, n, c, .008 * s)
    b.path([h + V(.03 * q, -.005, r * .8) * s, h + V(.07 * q, -.03, r * 1.0) * s, h + V(.095 * q, -.045, r * .7) * s], [.018 * s * r / .05] * 3, n, c, .012 * s)
    if claw is not None:
        for j in range(4): b.horn(h + V(.112 * q, -.035, (j - 1.5) * r * .42) * s, (.35 * q, -1, 0), .075 * s * r / .05, .013 * s * r / .05, n, claw, (-.35 * q, 0, 0), 5, 5)


def skull(b, c, r=.105, face=None, muzzle=0., mr=.05, jaw=.8, brow=0., drop=0., bone='Head', up=.095, k=.05, flat=.95, tall=1.12, jawc=None, wide=.86, snout=None):
    """머리뼈: 공 하나와 주둥이, 턱, 눈두덩"""
    s = b.k; o = b.J('Head') + V(0, up, .02) * s; R = r * s; b.hc, b.hr, b.sk = o, R, c; jawc = jawc if jawc is not None else c
    b.ell(o, V(wide, tall, flat) * R, bone, c, .05 * s)
    if muzzle: e = o + V(0, -.30 - drop, .45) * R; b.cap(e, e + V(0, -.12 - drop, muzzle) * R, mr * s * 1.25, mr * s, bone, snout if snout is not None else c, k * s); b.mz = e + V(0, -.12 - drop, muzzle) * R; b.mzr = mr * s
    j = bone if 'Jaw' not in b.bones else 'Jaw'
    if jaw: e = o + V(0, -.72, .18) * R; f = o + V(0, -.86 - drop * 1.3, max(.62, muzzle * .92 + .3)) * R; b.cap(e, f, .55 * R * jaw, .34 * R * jaw, j, jawc, .035 * s); b.jw = f
    if brow:
        for q in (1, -1): b.cap(o + V(.08 * q, .16, .86) * R, o + V(.62 * q, .30, .62) * R, brow * s, brow * s * .8, bone, c, .02 * s)
    return b


def onto(b, p, d, sink=0.):
    """p 를 지나 d 로 나가는 줄이 살갗과 만나는 자리"""
    d = unit(np.asarray(d, float)); R = 3 * b.hr; t = np.linspace(R, -R * .5, 160); P = p + d * t[:, None]; near = [q for q in b.prims if np.all(q[1] - R < p) and np.all(q[2] + R > p)]; keep, b.prims = b.prims, near; f = b.field(P); b.prims = keep; i = np.argmax(f < 0); return P[i] - d * sink if f[i] < 0 else p


def eyes(b, x=.38, y=.05, z=.84, r=.17, c=0xffe050, pupil=0x101010, look=(0, 0, 1), slit=.35, bone='Head', sink=.35):
    for q in (1, -1): l = unit(V(look[0] * q, look[1], look[2]) + V(.25 * q, 0, 0)); b.eye(onto(b, b.hc + V(x * q, y, z) * b.hr, l, r * b.hr * sink), r * b.hr, bone, c, pupil, l, slit)
    return b


def ears(b, L=1.2, r=.35, d=(1, .3, -.2), at=(.8, .1, 0), c=0x88aa55, inn=0xd8a080, bone='Head', curl=(0, .2, -.1)):
    """뾰족한 귀 (납작한 뿔 꼴)"""
    for q in (1, -1):
        m = V(q, 1, 1); a = b.hc + V(*at) * m * b.hr; u = unit(V(*d) * m); n = 6; P = []; up = unit(np.cross(u, V(0, 0, 1)) * q); 
        for i in range(n): t = i / (n - 1); w = r * b.hr * np.sin(np.pi * (.18 + .82 * t)) ** .8 * (1 if t < .99 else 0); p = a + (u * t + V(*curl) * m * t * t) * L * b.hr; P.append([p - up * w, p + V(0, 0, -.12 * b.hr), p + up * w])
        P = np.array(P); b.sheet(P if q > 0 else P[:, ::-1], lambda x, y: mix(hx(c), hx(inn), .75 * float(sm(.5, .1, abs(y - .5)))), bone)
    return b


def horns(b, d=(.5, 1, 0), L=1.4, r=.22, at=(.5, .75, 0), curl=(0, 0, -.6), c=(0x4a3a30, 0xe8dcc0), bone='Head', n=8):
    for q in (1, -1): b.horn(b.hc + V(*at) * V(q, 1, 1) * b.hr, V(*d) * V(q, 1, 1), L * b.hr, r * b.hr, bone, c, V(*curl) * V(q, 1, 1), n)
    return b


def tusks(b, at=(.28, -.72, .82), d=(.25, 1, .25), L=.5, r=.1, c=(0xc8b890, 0xfff6e0), bone='Head', curl=(0, 0, -.2)):
    for q in (1, -1): b.horn(b.hc + V(*at) * V(q, 1, 1) * b.hr, V(*d) * V(q, 1, 1), L * b.hr, r * b.hr, bone, c, V(*curl) * V(q, 1, 1), 5)
    return b


def fangs(b, y=-.62, z=.95, n=6, w=.55, L=.2, c=(0xe8dcc0, 0xffffff), bone='Head', down=1):
    for i in range(n): x = (i / (n - 1) - .5) * 2; b.horn(b.hc + V(x * w, y, z * (1 - .25 * x * x)) * b.hr, (0, -down, .05), L * b.hr * (1.3 if i in (0, n - 1) else .8), .05 * b.hr, bone, c, (0, 0, 0), 3, 4)
    return b


def nose(b, r=.16, L=.3, y=-.2, z=.95, c=None, bone='Head'): c = b.sk if c is None else c; b.cap(b.hc + V(0, y + .15, z - .1) * b.hr, b.hc + V(0, y, z + L) * b.hr, r * .7 * b.hr, r * b.hr, bone, c, .02 * b.k); return b


# ── 옷과 갑옷
LEGW = lambda b, y0, y1: (lambda t, v: [('Hips', 1 - .62 * t), ('UpperLegL', .62 * t * sm(-.05 * b.k, .05 * b.k, v[:, 0])), ('UpperLegR', .62 * t * (1 - sm(-.05 * b.k, .05 * b.k, v[:, 0])))])


def skirt(b, y0=1.02, y1=.62, r0=.15, r1=.22, c=0x5a4030, c2=None, jag=.05, n=16, e=.85, flow=.25, trim=None):
    s = b.k; H = b.J('Hips')[1] / .96; c2 = c2 if c2 is not None else c; P = [(r0 * s, y0 * H), (mix(r0, r1, .4) * s, mix(y0, y1, .35) * H), (mix(r0, r1, .75) * s, mix(y0, y1, .7) * H), (r1 * s, y1 * H)]
    return b.lathe(P, LEGW(b, y0, y1), (lambda t: mix(hx(c), hx(c2), t) if trim is None or t < .99 else hx(trim)), n, V(0, 0, .035 * s), e, lambda t: t * t * flow, True, jag * s)


def belt(b, y=1.0, r=.155, w=.05, c=0x4a3020, buckle=0xd0a040, e=.85, bone='Hips'):
    s = b.k; H = b.J('Hips')[1] / .96; b.lathe([(r * s, y * H - w * s / 2), (r * 1.06 * s, y * H - w * s / 3), (r * 1.06 * s, y * H + w * s / 3), (r * s, y * H + w * s / 2)], bone, c, 16, V(0, 0, .035 * s), e)
    if buckle is not None: b.ball(V(0, y * H, (.035 + r * 1.06 * e) * s), V(.035, .03, .015) * s, bone, buckle)
    return b


def pads(b, r=.085, c=0x606870, trim=0xc09040, spike=0, up=.03, e=.8):
    """어깨 갑옷"""
    s = b.k
    for i, q in (('L', 1), ('R', -1)):
        o = b.J('UpperArm' + i) + V(.0, up, 0) * s; b.ball(o, V(r * 1.1, r * e, r * 1.05) * s, 'UpperArm' + i, c, 12); b.ball(o + V(.045 * q, -.03, 0) * s, V(r * .95, r * .62, r * 1.1) * s, 'UpperArm' + i, trim, 12)
        for j in range(spike): a = (j / max(1, spike - 1) - .5) * 1.4; b.horn(o + V(S(a) * r * .3 * q, r * .7, S(a) * r * .8) * s, (S(a) * .2 + .35 * q, 1, S(a) * .7), .1 * s, .022 * s, 'UpperArm' + i, (0x3a3a40, 0xd8d8e0), n=4)
    return b


def cuffs(b, c=0x5a4030, r=.052, trim=None, legs=1, legr=.065):
    s = b.k
    for i, q in (('L', 1), ('R', -1)):
        A, H = b.J('LowerArm' + i), b.J('Hand' + i); b.tube([mix(A, H, .3), mix(A, H, .42), mix(A, H, .85), mix(A, H, .95)], V(r * .9, r * 1.08, r * .9, r * .8) * s, 'LowerArm' + i, c, 10)
        if trim is not None: b.tube([mix(A, H, .84), mix(A, H, .92)], V(r * 1.0, r * .98) * s, 'LowerArm' + i, trim, 10)
        if legs: A, H = b.J('LowerLeg' + i), b.J('Foot' + i); b.tube([mix(A, H, .1), mix(A, H, .25), mix(A, H, .75), mix(A, H, .98)], V(legr * .95, legr * 1.1, legr * .85, legr * .8) * s, 'LowerLeg' + i, c, 10); b.ball(A + V(0, 0, .045) * s, V(.045, .055, .03) * s, 'LowerLeg' + i, trim if trim is not None else c)
    return b


def cape(b, L=1.15, w0=.17, w1=.42, c=0x601020, c2=None, z=-.13, flow=.6, tatter=0, trim=None, y=1.47):
    s = b.k; c2 = c2 if c2 is not None else c; top = b.J('Neck')[1] - .02 * s; n, m = 9, 9; r = np.random.default_rng(5); P = np.zeros((n, m, 3)); bot = max(.05 * s, top - L * s)
    for i in range(n):
        for j in range(m): t, x = i / (n - 1), j / (m - 1) * 2 - 1; P[i, j] = V(x * mix(w0, w1, t) * s, mix(top, bot, t) + (r.random() * tatter * s if i == n - 1 else 0) - .02 * abs(x) * (1 - t) * s, (z - .10 * t + .05 * abs(x) ** 2 * (1 - t) + .018 * C(x * 11) * t) * s)
    return b.sheet(P[:, ::-1], lambda x, y: hx(trim) if trim is not None and (y < .06 or y > .94 or x > .95) else mix(hx(c), hx(c2), x), lambda I, J: [('Chest', 1 - .7 * I), ('Hips', .7 * I)], lambda I, J: I * I * flow)


def robe(b, c, c2=None, y0=1.36, y1=.03, r=(.17, .145, .19, .30), trim=None, e=.8, jag=.0, sleeve=.13, flow=.3, inner=None):
    """발목까지 오는 긴 옷과 넓은 소매"""
    s = b.k; H = b.J('Hips')[1]; T = b.J('Chest')[1]; c2 = c2 if c2 is not None else c; Y = [T + .05 * s, mix(T, H, .75), H - .1 * s, y1 * s]
    b.lathe([(r[0] * s, Y[0]), (r[1] * s, Y[1])], lambda t, v: [('Chest', 1 - t), ('Abdomen', t)], c, 18, V(0, 0, .035 * s), e, 0, True)
    P = [(r[1] * s, Y[1]), (r[2] * s, Y[2]), (mix(r[2], r[3], .5) * s, mix(Y[2], Y[3], .5)), (r[3] * s, Y[3])]; W = LEGW(b, 0, 0)
    b.lathe(P, lambda t, v: W(t ** .7 * .9, v), lambda t: hx(trim) if trim is not None and t > .99 else mix(hx(c), hx(c2), t), 18, V(0, 0, .035 * s), e, lambda t: t * t * flow, True, jag * s)
    if sleeve:
        for i, q in (('L', 1), ('R', -1)):
            A, L, D = b.J('UpperArm' + i), b.J('LowerArm' + i), b.J('Hand' + i); WS = (lambda v, a='UpperArm' + i, l='LowerArm' + i, x0=abs(L[0]), s=s: (lambda t: [(a, 1 - t), (l, t)])(sm(x0 - .05 * s, x0 + .05 * s, np.abs(v[:, 0])))); pts = [A - V(.02 * q, 0, 0) * s, mix(A, L, .5), L, mix(L, D, .5), mix(L, D, .95)]; b.tube(pts, V(.075, .07, .075, sleeve * .8, sleeve) * s, WS, (c, trim if trim is not None else c2), 12, .15, cap=False); b.tube([p for p in pts[::-1]], V(sleeve, sleeve * .8, .075, .07, .075) * s * .92, WS, mix(hx(c2), V(0, 0, 0), .4), 12, 0, cap=False)
    return b


def weapon(b, kind, i='R', c=None, L=1.):
    """손에 쥔 무기. 날은 앞(+z)으로 뻗는다"""
    s, q = b.k, 1 if i == 'L' else -1; h = b.J('Hand' + i) + V(.085 * q, -.030, 0) * s; w = 'Hand' + i; z = lambda *a: [h + V(0, 0, x * s * L) for x in a]; wood, iron, gold = 0x6a4a2c, 0xa8b0b8, 0xd8a840
    if kind == 'club': b.tube(z(-.15, .1, .45, .72, .8), V(.018, .022, .045, .06, .035) * s, w, (0x4a3018, 0x8a6238), 7); [b.horn(h + V(C(a) * .05, S(a) * .05, .48 + j * .055) * s * V(1, 1, L), (C(a), S(a), .1), .06 * s, .014 * s, w, (0x606468, 0xd0d4d8), n=4) for j, a in enumerate((0, 2, 4, 1, 3, 5))]
    if kind == 'mace': b.tube(z(-.2, .7), .018 * s, w, wood); b.ball(z(.78)[0], .085 * s, w, iron, 10); [b.horn(z(.78)[0] + d * .07 * s, d, .08 * s, .02 * s, w, (0x707880, 0xe8ecf0), n=4) for d in unit(np.array([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [.7, .7, .7], [-.7, .7, .7], [.7, -.7, .7], [-.7, -.7, .7], [0, 0, 1.]]))]
    if kind in ('sword', 'great', 'dagger', 'jag'):
        l, W, T = dict(sword=(.85, .032, .008), great=(1.35, .07, .014), dagger=(.42, .03, .008), jag=(.75, .045, .009))[kind]; col = hx(c if c is not None else 0xdfe6ee); b.tube(z(-.12, .06), .016 * s, w, 0x3a2820); b.ball(z(-.14)[0], .024 * s, w, gold); b.box; b.tube([h + V(0, -W * 2.2, .07) * s, h + V(0, W * 2.2, .07) * s], .016 * s, w, gold)
        n = 9; P = []
        for j in range(n): t = j / (n - 1); u = W * (1 - .15 * t if t < .8 else (1 - t) / .2 * .85 + .02) * (1 + (.28 * (j % 2) if kind == 'jag' else 0)); P.append([h + V(0, u, .08 + t * l) * s * V(1, 1, 1), h + V(T, 0, .08 + t * l) * s, h + V(0, -u, .08 + t * l) * s, h + V(-T, 0, .08 + t * l) * s, h + V(0, u, .08 + t * l) * s])
        b.sheet(np.array(P), lambda x, y: col * (.72 if .2 < y < .3 or .7 < y < .8 else 1), w, two=False); b.sheet(np.array(P)[:, ::-1], lambda x, y: col * (.72 if .2 < y < .3 or .7 < y < .8 else 1), w, two=False)
    if kind in ('spear', 'trident', 'halberd'):
        b.tube(z(-.8, .85), .017 * s, w, c if c is not None else wood, 7)
        if kind == 'trident':
            for x in (-1, 0, 1): b.tube([h + V(0, x * .02, .83) * s, h + V(0, x * .1, .93) * s, h + V(0, x * .1, 1.18 + (.08 if x == 0 else 0)) * s], V(.016, .02, .002) * s, w, iron, 6)
        else: b.tube(z(.82, .9, 1.0, 1.2), V(.02, .045, .038, .002) * s, w, iron, 4, flat=.3)
    if kind in ('axe', 'halberd', 'axe2'):
        if kind != 'halberd': b.tube(z(-.25, .78), .02 * s, w, wood, 7)
        for d in ((1, -1) if kind == 'axe2' else (1,)):
            P = [];
            for j in range(7): a = (j / 6 - .5) * 2.1; P.append([h + V(.012, d * .02, .62 + S(a) * .05) * s, h + V(.0, d * (.02 + C(a) * .19), .62 + S(a) * .19) * s, h + V(-.012, d * .02, .62 + S(a) * .05) * s])
            b.sheet(np.array(P), lambda x, y: hx(c if c is not None else 0xc0c8d0) * (1.1 if .3 < y < .7 else .7), w)
    if kind in ('staff', 'crook'): b.tube([h + V(S(x * 9) * .012, C(x * 7) * .012, x * L) * s for x in np.linspace(-.75, .8, 9)], V(.02, .018, .018, .02, .02, .018, .02, .024, .03) * s, w, wood, 7); b.ball(z(.92)[0], .055 * s, w, c if c is not None else 0x60e0ff, 10); [b.horn(z(.8)[0], (C(a) * .7, S(a) * .7, .8), .19 * s, .015 * s, w, (0x5a4028, 0x9a7a50), (-C(a) * .7, -S(a) * .7, 0), 6) for a in (0, 2.1, 4.2)]
    if kind == 'scythe': b.tube(z(-.8, .9), .018 * s, w, 0x2a2420, 7); P = [[h + V(.006, .02 - .62 * S(t * 1.5), .88 + .16 * S(t * 3.0) - .25 * t * t) * s, h + V(0, .0 - .62 * S(t * 1.5) * .98, .88 + .16 * S(t * 3.0) - .25 * t * t - .11 * (1 - t) - .004) * s] for t in np.linspace(0, 1, 8)]; b.sheet(np.array(P), lambda x, y: hx(0xc8d0dc) * (1 if y > .5 else .75), w)
    if kind == 'shield': pass
    return b


def shield(b, r=.26, c=0x6a4a2c, rim=0x9098a0, boss=0xd0a040, i='L', e=1.):
    s, q = b.k, 1 if i == 'L' else -1; L, H = b.J('LowerArm' + i), b.J('Hand' + i); o = mix(L, H, .65) + V(0, .075, 0) * s; P = [(0.001, .045), (r * .5, .038), (r * .92, .01), (r, 0.0), (r * .98, -.02)]
    b.lathe([(a * s, y * s) for a, y in P], 'LowerArm' + i, lambda t: hx(rim) if t > .55 else hx(c), 16, o, e, two=True); b.ball(o + V(0, .045, 0) * s, V(.05, .03, .05) * s, 'LowerArm' + i, boss); return b


# ── 덧뼈: 꼬리, 날개
def tail(b, n=6, at=None, d=(0, -.35, -1), L=.8, r=(.06, .012), c=0x88aa55, par='Hips', name='Tail', curl=(0, .5, 0), tip=None, k=.05, smooth=1):
    s = b.k; at = b.J(par) + V(0, .0, -.07) * s if at is None else at; d = unit(V(*d)); P = [np.asarray(at) + (d * t + V(*curl) * t * t) * L * s for t in np.linspace(0, 1, n + 1)]; N = [f'{name}{i}' for i in range(n)]
    for i in range(n): b.bone(N[i], par if i == 0 else N[i - 1], P[i])
    R = np.linspace(r[0], r[1], n + 1) * s
    if smooth: b.path(P, R, N, c, k * s)
    else: b.tube(P, R, N, c, 7)
    b.tl = getattr(b, 'tl', {}); b.tl[name] = (N, P); return b


def sway(N, t, a=.18, f=1, lag=.7, up=0., side=1., ph=0): return {n: rot(x=up + a * .35 * S(TAU * f * t - i * lag + 1 + ph), y=side * a * S(TAU * f * t - i * lag + ph)) for i, n in enumerate(N)}


def wings(b, span=1.1, par='Chest', at=(.07, .06, -.1), c=0x5a2030, bone=0x2a1a20, kind='bat', ribs=4, chord=.62, sweep=.25, rise=.35, tip=None, name='Wing', flow=0):
    """두 마디로 접히는 날개. bat 은 막, bird 는 깃"""
    s = b.k; O = b.J(par)
    for i, q in (('L', 1), ('R', -1)):
        m = V(q, 1, 1); a = O + V(*at) * m * s; e = a + V(.36 * span, rise * span * .8, -sweep * .4 * span) * m * s; t = a + V(span, rise * span * .9, -sweep * span) * m * s; A, B = name + 'A' + i, name + 'B' + i; b.bone(A, par, a); b.bone(B, A, e)
        if kind == 'bat':
            b.tube([a, mix(a, e, .5), e], V(.034, .026, .024) * s * (.7 + .3 * span), A, bone, 7); b.tube([e, mix(e, t, .5), t], V(.024, .018, .005) * s * (.7 + .3 * span), B, bone, 7); b.horn(e, (0, 1, .1), .09 * s, .016 * s, B, (bone, 0xd8c8b0), n=4)
            R = [a + V(.02, -chord * span * .9, -.02) * m * s] + [mix(e, t, x) + V(-.10 * span * x, -chord * span * (1 - .55 * x) + .0, -.04) * m * s for x in np.linspace(.0, .85, ribs)] + [t]
            for r in R[1:-1]: b.tube([e, mix(e, r, .5) + V(.03, .03, 0) * m * s, r], V(.016, .012, .003) * s, B, bone, 5)
            top = [a] + [mix(a, e, .6)] + [mix(e, t, x) for x in np.linspace(0, 1, 2 * ribs + 1)]; low = [R[0], mix(R[0], R[1], .5) + V(0, .1 * span, 0) * s] + sum([[R[j + 1]] + ([mix(R[j + 1], R[j + 2], .5) + V(0, .09 * span, 0) * s] if j < ribs else []) for j in range(ribs + 1)], []); low = low[:len(top)]
            P = np.array([[mix(u, l, y) for y in (0, .33, .66, 1)] for u, l in zip(top, low)]); W = lambda I, J, n=len(top): [(A, np.clip(1.5 - I * (n - 1), 0, 1)), (B, 1 - np.clip(1.5 - I * (n - 1), 0, 1))]
            b.sheet(P if q > 0 else P[:, ::-1], lambda x, y: mix(hx(c), hx(tip if tip is not None else c), y * .8) * (.85 + .15 * C(x * 20)), W, lambda I, J: J * J * flow)
        else:
            cols = c if isinstance(c, list) else [c, tip if tip is not None else c]; b.tube([a, mix(a, e, .5), e], V(.05, .045, .038) * s * span, A, cols[0], 7); b.tube([e, mix(e, t, .5), t], V(.038, .028, .01) * s * span, B, cols[0], 7)
            for layer, (ln, wd, off, cc) in enumerate(((1., .075, 0, cols[-1]), (.62, .07, .015, cols[len(cols) // 2]), (.34, .065, .03, cols[0]))):
                nf = 13
                for j in range(nf):
                    x = j / (nf - 1); u = mix(a, e, x / .38) if x < .38 else mix(e, t, (x - .38) / .62); g = unit(V(mix(-.05, .85, x ** 1.6), -1 + .75 * x ** 2.2, -.12) * m); l = chord * span * ln * (.72 + .5 * S(np.pi * min(1, x * .9 + .1))) * s; w2 = wd * span * s; sd = unit(np.cross(g, V(0, 0, 1))); F = []
                    for y in (0, .35, .75, 1): p = u + g * l * y + V(0, 0, off * s + .008 * j * s * (.2)); F.append([p - sd * w2 * (1, 1.15, .95, .15)[(0, .35, .75, 1).index(y)] * .6, p + sd * w2 * (1, 1.15, .95, .15)[(0, .35, .75, 1).index(y)] * .6])
                    b.sheet(np.array(F), lambda X, Y: mix(hx(cols[0]) if layer else mix(hx(cols[0]), hx(cc), .4), hx(cc), X), A if x < .38 else B, lambda I, J: I * .06)
    return b


def flap(t, a=.5, f=1, base=0., name='Wing', fold=0.):
    o = {}; w = S(TAU * f * t)
    for i, q in (('L', 1), ('R', -1)): o[name + 'A' + i] = rot(z=q * (base + a * w), y=q * fold); o[name + 'B' + i] = rot(z=q * (.1 + a * .7 * S(TAU * f * t - .9)), y=q * fold * .8)
    return o


# ── 네 발
def quad(name, h=1.2, L=1.2, hipw=.17, leg=.62, neck=(0, .22, .3), head=(0, .08, .12), up=(.5, .5), front=.42, back=-.5, tailn=6, tailL=.8, taild=(0, -.1, -1), tailcurl=(0, .2, 0), knee=(.06, -.09), jaw=1, gait='gallop', **kw):
    """네 발 짐승의 뼈. 등은 +z 를 본다. leg 는 엉덩이 높이, L 은 몸길이"""
    b = Beast(name, h, **kw); b.k = 1.; y = leg; b.bone('Root', None, (0, y, 0)); b.bone('Back', 'Root', (0, y, back * L)); b.bone('Mid', 'Root', (0, y * 1.02, 0)); b.bone('Chest', 'Mid', (0, y * 1.03, front * L * .72)); b.bone('Neck', 'Chest', (0, y * 1.10, front * L)); hd = b.J('Neck') + V(*neck); b.bone('Head', 'Neck', hd)
    if jaw: b.bone('Jaw', 'Head', hd + V(0, -.03, .02))
    b.legs = []
    for n, z, par, kn in (('F', front * L * .82, 'Chest', knee[0]), ('H', back * L * .92, 'Back', knee[1])):
        for i, q in (('L', 1), ('R', -1)):
            a = V(hipw * q, y * .92, z); k = V(hipw * q * 1.04, y * .5, z + kn * leg / .62); f = V(hipw * q * 1.04, .06 * h / 1.2, z + (.0 if n == 'F' else -.02)); b.bone('Up' + n + i, par, a); b.bone('Lo' + n + i, 'Up' + n + i, k); b.bone('Ft' + n + i, 'Lo' + n + i, f); b.legs.append((n + i, par, a, k, f, kn))
    if tailn: d = unit(V(*taild)); P = [b.J('Back') + V(0, .04, -.06) * h / 1.2 + (d * t + V(*tailcurl) * t * t) * tailL for t in np.linspace(0, 1, tailn + 1)]; N = [f'Tail{i}' for i in range(tailn)]; [b.bone(N[i], 'Back' if i == 0 else N[i - 1], P[i]) for i in range(tailn)]; b.tl = {'Tail': (N, P)}
    b.gait = gait; b.ext = lambda c, t: {}; b.L = L; return b


def ik(b, F, root, foot, lg, tip=0.):
    """발 자리에 맞춰 무릎을 굽힌다. F 는 이미 구한 몸의 (회전, 자리)"""
    n, par, a, k, f, kn = lg; Rp, Pp = F[par]; A = Pp + Rp @ (a - b.J(par)); d = foot - A; l1, l2 = np.linalg.norm(k - a), np.linalg.norm(f - k); D = min(np.linalg.norm(d), (l1 + l2) * .998); u = unit(d); x = (l1 * l1 - l2 * l2 + D * D) / (2 * D); hh = np.sqrt(max(0, l1 * l1 - x * x)); pole = root @ V(0, 0, 1. if kn >= 0 else -1.); pole = unit(pole - u * (pole @ u)); K = A + u * x + pole * hh; T = A + u * D
    return {'Up' + n: (between(k - a, K - A), A), 'Lo' + n: (between(f - k, T - K), K), 'Ft' + n: (root @ rot(x=tip), T)}


def gaitclips(b, boss=0, dur=.62, stride=.42, lift=.16, bob=.06, sleep=0, heavy=0):
    """네 발 동작 한 벌"""
    lg = b.leg if hasattr(b, 'leg') else b.J('Root')[1]; ph = dict(gallop=dict(FL=0, FR=.12, HL=.5, HR=.62), trot=dict(FL=0, HR=0, FR=.5, HL=.5), walk=dict(FL=0, HR=.25, FR=.5, HL=.75))[b.gait] | dict(ML=.5, MR=0); T = b.tl['Tail'][0] if getattr(b, 'tl', None) and 'Tail' in b.tl else []
    def pose(name, t):
        o, R, r = dict(b.ext(name, t)), np.eye(3), V(0, 0, 0); ft = {**{'FL': V(0, 0, 0), 'FR': V(0, 0, 0)}, **{x[0]: x[4] * 1. for x in b.legs}}; tip = {k_: 0. for k_ in ft}; w = S(TAU * t); add = lambda n, m: o.__setitem__(n, o.get(n, np.eye(3)) @ m) if n in b.bones else None
        if name == 'idle': r = V(0, -.012 * lg * (1 + w), 0); add('Mid', rot(x=.015 * w)); add('Neck', rot(x=.04 * w, y=.10 * S(TAU * t))); add('Head', rot(x=-.05 * w, y=.12 * S(TAU * t + .5))); add('Jaw', rot(x=.05 + .04 * w)); o.update({k: v for k, v in sway(T, t, .16, 1, .6).items() if k not in o})
        elif name == 'run':
            g = S(TAU * t); r = V(0, bob * lg * (.3 + (g if b.gait == 'gallop' else abs(g))), 0); R = rot(x=(.10 if b.gait == 'gallop' else .02) * C(TAU * t)); add('Back', rot(x=-.16 * g if b.gait == 'gallop' else 0)); add('Chest', rot(x=.12 * g if b.gait == 'gallop' else 0)); add('Neck', rot(x=-.10 * C(TAU * t))); add('Head', rot(x=.10 * C(TAU * t))); add('Jaw', rot(x=.15)); o.update({k: v for k, v in sway(T, t, .2, 1, .7, .03).items() if k not in o})
            for n in tip: p = (t + ph[n]) % 1; sw = p < .5; q = p * 2 if sw else (p - .5) * 2; z = mix(-1, 1, ease(q)) if sw else mix(1, -1, q); ft[n] = ft[n] + V(0, lift * lg * S(np.pi * q) if sw else 0, z * stride * lg); tip[n] = (.7 * S(np.pi * q) if sw else 0)
        elif name in ('attack', 'slash'):
            a, s = bump(t, 0, .32, .5), bump(t, .34, .52, .95); r = V(0, -.10 * a + .05 * s, -.18 * a + .34 * s) * lg; R = rot(x=.10 * a - .10 * s, y=(.25 * a - .35 * s) if name == 'slash' else 0); add('Neck', rot(x=-.45 * a + .40 * s)); add('Head', rot(x=.1 * a - .15 * s)); add('Jaw', rot(x=.35 * a + .65 * s)); o.update(sway(T, t, .25, 1, .5, .10 * a)); ft['FR'] = ft['FR'] + V(0, .55 * bump(t, .1, .38, .56), .6 * bump(t, .2, .5, .85)) * lg; tip['FR'] = -.5 * bump(t, .1, .38, .6)
            if name == 'slash': ft['FL'] = ft['FL'] + V(0, .35 * bump(t, .3, .55, .8), .4 * bump(t, .3, .6, .9)) * lg
        elif name == 'slam':
            u, s = bump(t, .02, .42, .58), bump(t, .52, .62, .95); R = rot(x=-.62 * u + .10 * s); r = V(0, .16 * u - .14 * s, -.12 * u) * lg; add('Neck', rot(x=.3 * u + .3 * s)); add('Jaw', rot(x=.5 * u + .4 * s)); o.update(sway(T, t, .2, 1, .5, .12 * u))
            for n in ('FL', 'FR'): ft[n] = ft[n] + V(0, 1.0 * u, .25 * u) * lg; tip[n] = .8 * u
        elif name == 'raise': u = float(sm(0, .3, t) * (1 - sm(.8, 1, t))); R = rot(x=-.10 * u); add('Neck', rot(x=-.45 * u, y=.10 * S(TAU * 3 * t) * u)); add('Head', rot(x=-.12 * u)); add('Jaw', rot(x=.75 * u)); add('Chest', rot(x=-.06 * u)); o.update(sway(T, t, .3, 2, .5, .15 * u))
        elif name == 'hit': u = bump(t, 0, .3, 1); r = V(0, -.08, -.18) * u * lg; R = rot(x=-.08 * u, z=.10 * u); add('Neck', rot(x=-.35 * u, y=.3 * u)); add('Jaw', rot(x=.4 * u))
        elif name == 'death':
            u, v = float(ease(sm(.1, .62, t))), bump(t, 0, .2, .5); R = rot(z=1.42 * u, x=-.12 * v); r = V(.25 * u, mix(0, -lg + b.side, u), 0) * V(lg, 1, 1); add('Neck', rot(x=-.3 * v + .15 * u, z=.15 * u)); add('Jaw', rot(x=.5 * v + .25 * u)); o.update({k: rot(x=.05 * u) for k in T})
        F = {}; base = b.fk(r, R, {k: v for k, v in o.items()})
        for i, n in enumerate(b.bones): F[n] = (base[i, :, :3], base[i, :, 3] + base[i, :, :3] @ b.pos[i])
        W = {}
        if name == 'death':
            u = float(ease(sm(.1, .62, t)))
            for x in b.legs: n = x[0]; q = R @ (x[4] - b.J('Root') + V(0, .1 * lg * u, (.22 if n[0] == 'F' else -.22) * lg * u)) + b.J('Root') + r; g = ft[n] + V(0, 0, 0); W.update(ik(b, F, R, mix(g, q, u), x))
        else:
            for x in b.legs: W.update(ik(b, F, rot(y=0), ft[x[0]], x, tip[x[0]]))
        return r, R, o, W
    b.side = getattr(b, 'side', .2)
    b.clip('idle', 2.4, lambda t: pose('idle', t), True, 8); b.clip('run', dur, lambda t: pose('run', t), True, 20); b.clip('attack', .95, lambda t: pose('attack', t)); b.clip('hit', .4, lambda t: pose('hit', t)); b.clip('death', 1.1, lambda t: pose('death', t))
    if boss: b.clip('slam', 1.3, lambda t: pose('slam', t), False, 13); b.clip('raise', 1.6, lambda t: pose('raise', t), False, 12); b.clip('slash', 1.1, lambda t: pose('slash', t), False, 13)
    return b


# ── 긴 몸: 자리의 줄로 움직인다
def chain(b, N, P, Q, up0=None):
    """쉴 때의 마디 P 가 Q 로 갔을 때 뼈마다의 (회전, 자리)"""
    o = {}; Q = np.asarray(Q, float); R = np.eye(3); prev = None
    for i, n in enumerate(N):
        d0 = P[min(i + 1, len(P) - 1)] - P[max(0, min(i, len(P) - 2))]; d1 = Q[min(i + 1, len(Q) - 1)] - Q[max(0, min(i, len(Q) - 2))]
        if prev is None: R = between(d0, d1)
        else: c = R @ d0; R = between(c, d1) @ R
        prev = 1; o[n] = (R.copy(), Q[i])
    return o
