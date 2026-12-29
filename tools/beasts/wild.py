"""네 발 짐승, 용과 뱀, 새와 물고기, 그 밖의 괴이."""
from cast import *


# ── 머리들 (모두 +z 를 본다)
def dhead(b, o, R, w='Head', j='Jaw', c=0x3a6a5a, m=None, eye=0xffc030, horn=1, wh=0, beard=0, L=1.5, crest=None, jawc=None, hc=(0x5a4630, 0xf0e0b0), brow=.10, eyer=.17, fang=1, tongue=0xd03040, hornL=1.8):
    """용과 뱀의 머리"""
    o = np.asarray(o, float); m = m if m is not None else c; jawc = jawc if jawc is not None else m; b.hc, b.hr, b.k, b.sk = o, R, R / .105, c; k = R * .45
    b.ell(o, V(.82, .74, .98) * R, w, c, k); b.cap(o + V(0, -.02, .5) * R, o + V(0, -.14, L) * R, .52 * R, .36 * R, w, m, k); b.ell(o + V(0, .0, L + .12) * R, V(.36, .24, .24) * R, w, m, .2 * R)
    b.cap(o + V(0, -.42, .1) * R, o + V(0, -.56, L * .95) * R, .34 * R, .22 * R, j, jawc, .06 * R)
    for q in (1, -1):
        b.cap(o + V(.32 * q, .42, .72) * R, o + V(.70 * q, .52, .1) * R, brow * R, brow * 1.6 * R, w, c, .12 * R); b.eye(onto(b, o + V(.50 * q, .20, .5) * R, (.8 * q, .15, .6), .3 * eyer * R), eyer * R, w, eye, 0x140a04, (.8 * q, .1, .55), .3); b.ball(o + V(.17 * q, .10, L + .28) * R, .06 * R, w, 0x120a0a, 6)
        if fang:
            for i in range(5): z = L * (.45 + .13 * i) + .1; e = .34 if i == 4 else .20; b.horn(o + V(q * (.40 - .05 * i), -.32, z) * R, (0, -1, .05), e * R, .06 * R, w, (0xe8dcc0, 0xffffff), n=3); b.horn(o + V(q * (.30 - .04 * i), -.42, z - .06) * R, (0, 1, 0), .2 * R, .05 * R, j, (0xe8dcc0, 0xffffff), n=3)
        if horn == 1: b.horn(o + V(.42 * q, .55, -.25) * R, (.45 * q, .8, -1), hornL * R, .17 * R, w, hc, (0, .35, .1), 8)
        if horn == 3: P = [o + V(.40 * q, .55, -.2) * R, o + V(.6 * q, 1.0, -.75) * R, o + V(.75 * q, 1.7, -1.1) * R, o + V(.7 * q, 2.3, -1.5) * R]; b.tube(P, V(.14, .12, .09, .01) * R, w, hc, 6); b.horn(P[1], (.8 * q, .7, .5), .7 * R, .08 * R, w, hc, n=4); b.horn(P[2], (.8 * q, .3, .8), .55 * R, .07 * R, w, hc, n=4)   # 사슴뿔
        if wh: b.tube([o + V(q * (.3 + .55 * t), -.05 + .45 * S(t * 3.0) - .5 * t, L + .2 + .5 * S(t * 2.4) - 1.2 * t * t) * R for t in np.linspace(0, 1.5, 9)], np.linspace(.055, .008, 9) * R, w, mix(hx(c), V(1, 1, .8), .4), 5)
        if horn: b.horn(o + V(.72 * q, .0, -.3) * R, (1 * q, .25, -.8), .75 * R, .15 * R, w, (hx(c), mix(hx(c), V(1, .9, .6), .5)), (0, .2, 0), 5, 4, .35)
    if tongue is not None: b.tube([o + V(0, -.40, .4) * R, o + V(0, -.38, L) * R], V(.13, .07) * R, j, tongue, 5, flat=.4)
    if beard: [b.horn(o + V(x * .22, -.70, L * (.55 + .1 * abs(x))) * R, (x * .3, -1, -.35), (.8 - .2 * abs(x)) * R, .09 * R, j, (mix(hx(c), V(1, 1, 1), .3), 0xffffff), (0, -.1, -.4), 5, 4, .5) for x in (-1.4, -.7, 0, .7, 1.4)]
    if crest is not None: [b.horn(o + V(0, .70 - .15 * i, -.1 - .32 * i) * R, (0, 1, -.8), (.9 - .1 * i) * R, .16 * R, w, crest, (0, -.2, -.3), 5, 4, .3) for i in range(4)]
    return b


def cathead(b, R, c, m, eye, o=None, w='Head', j='Jaw', stripe=None, ear=1, saber=.35, nosec=0x8a4a4a, L=.95):
    o = b.J(w) + V(0, .02, .02) if o is None else np.asarray(o, float); b.hc, b.hr, b.k, b.sk = o, R, R / .105, c; k = .35 * R
    b.ell(o, V(.95, .86, .95) * R, w, c, k); b.ell(o + V(0, -.22, L * .72) * R, V(.52, .40, .48) * R, w, m, k); b.cap(o + V(0, .12, .7) * R, o + V(0, -.02, L + .12) * R, .26 * R, .22 * R, w, c, .2 * R); b.ell(o + V(0, -.62, L * .55) * R, V(.42, .24, .52) * R, j, m, .1 * R); b.ball(o + V(0, -.02, L + .30) * R, V(.17, .11, .10) * R, w, nosec, 8)
    for q in (1, -1):
        b.ell(o + V(.24 * q, -.28, L + .02) * R, V(.27, .22, .26) * R, w, m, .1 * R); b.cap(o + V(.25 * q, .36, .84) * R, o + V(.62 * q, .46, .56) * R, .09 * R, .09 * R, w, c, .1 * R); b.eye(onto(b, o + V(.43 * q, .20, .7) * R, (.35 * q, .1, 1), .05 * R), .15 * R, w, eye, 0x100a04, (.35 * q, .05, 1), .35); b.horn(o + V(.26 * q, -.42, L + .16) * R, (0, -1, .05), saber * R, .075 * R, w, (0xf0e8d0, 0xffffff), n=4); b.horn(o + V(.20 * q, -.62, L + .02) * R, (0, 1, .05), .25 * R, .06 * R, j, (0xf0e8d0, 0xffffff), n=3)
        if ear: P = [[o + V(q * (.52 + .24 * S(a)), .62 + .5 * C(a) * t, .05 - .08 * t) * R for t in (0, .6, 1)] for a in np.linspace(-1.4, 1.4, 6)]; b.sheet(np.array(P)[::q], lambda x, y: mix(hx(0xc89090), hx(c) if not callable(c) else V(.3, .25, .2), y > .8), w)
        for i in range(3): b.tube([o + V(.4 * q, -.25 - .08 * i, L + .05) * R, o + V(1.25 * q, -.15 - .22 * i, L - .1) * R], V(.014, .003) * R, w, 0xf0f0f0, 3)
    b.tube([o + V(0, -.42, .5) * R, o + V(0, -.42, L + .05) * R], V(.16, .10) * R, j, 0xc85060, 5, flat=.35); return b


def manface(b, R, c, eye, o=None, w='Head', j='Jaw', beard=None, grin=.55, nosec=None):
    """사람 낯을 한 짐승의 얼굴"""
    o = b.J(w) + V(0, .02, .03) if o is None else np.asarray(o, float); b.hc, b.hr, b.k, b.sk = o, R, R / .105, c; b.ell(o, V(.84, 1.08, .86) * R, w, c, .2 * R); b.ell(o + V(0, -.68, .28) * R, V(.55, .34, .52) * R, j, c, .1 * R); b.cap(o + V(0, .15, .78) * R, o + V(0, -.18, 1.02) * R, .12 * R, .17 * R, w, nosec or c, .12 * R)
    for q in (1, -1): b.ell(o + V(.42 * q, -.2, .62) * R, V(.24, .18, .2) * R, w, c, .15 * R); b.cap(o + V(.12 * q, .30, .84) * R, o + V(.58 * q, .46, .62) * R, .08 * R, .07 * R, w, c, .08 * R); b.eye(onto(b, o + V(.34 * q, .13, .7) * R, (.15 * q, 0, 1), .06 * R), .15 * R, w, eye, 0x140804, (.12 * q, 0, 1), .45); b.tube([o + V(.10 * q, .36, .97) * R, o + V(.35 * q, .50, .90) * R, o + V(.66 * q, .56, .62) * R], V(.05, .07, .01) * R, w, 0x241410, 5)
    P = [onto(b, o + V(x * grin, -.50 + .16 * x * x, .7) * R, (x * .5, 0, 1)) for x in np.linspace(-1, 1, 9)]; b.tube(P, V(.01, .06, .09, .1, .11, .1, .09, .06, .01) * R, w, 0x4a0c10, 6); [b.horn(P[i] + V(0, .06, .05) * R, (0, -1, .05), (.26 if i in (2, 6) else .13) * R, .05 * R, w, (0xf0e8d0, 0xffffff), n=3) for i in range(1, 8)]; return b


def catbody(b, f, s, belly=None): wolfbody(b, f, s); return b
stripes = lambda c, d, fr=7., th=.35: (lambda p: mix(hx(c), hx(d), sm(th, th + .25, S(p[:, 2] * fr * 2 + 2.2 * noise(p, 3) + 5 * np.abs(p[:, 0]) * 2))[:, None] * sm(.0, .2, p[:, 1])[:, None]))
def under(f, bel, y0, y1): return lambda p: mix(f(p), hx(bel), sm(y1, y0, p[:, 1])[:, None])
def mane(b, w, o, r, c, n=60, L=.4, t=.06, w2='Chest'): fur(b, w, o, r, n, L, t, c, w2, y0=-.9, y1=.95)
def spine(b, pts, w, L, t, c, d=(0, 1, -.6)): [b.horn(p, d, L * (.7 + .3 * S(np.pi * i / max(1, len(pts) - 1))), t, w[i] if isinstance(w, list) else w, c, (0, 0, -.3), 4, 4, .35) for i, p in enumerate(pts)]


@make
def baekho():
    b = quad('baekho', 2.3, 2.2, .26, 1.12, (0, .30, .40), (0, .1, .1), gait='gallop', tailn=7, tailL=1.5, taild=(0, -.2, -1), tailcurl=(0, .75, 0), knee=(-.08, .14), tris=11000, res=150, blend=.05); f = under(stripes(0xf4f6fa, 0x20242e, 7), 0xffffff, .55, .85); wolfbody(b, f, 1.22, .42); cathead(b, .30, stripes(0xf8f8fa, 0x20242e, 10), 0xffffff, 0x5ac8ff); J = b.J; mane(b, 'Neck', J('Neck') + V(0, .08, .1), .30, (0xd8e0ec, 0xffffff), 44, .30, .05)
    b.tube([J('Head') + V((x - .5) * .16, .27 - .05 * abs(x - .5), .22) for x in (0, .5, 1)], .014, 'Head', 0x20242e, 4); spine(b, [V(0, 1.42 - .05 * abs(z), z) for z in np.linspace(.6, -1.0, 9)], ['Chest', 'Chest', 'Chest', 'Mid', 'Mid', 'Mid', 'Back', 'Back', 'Back'], .28, .05, (0x9ac8f0, 0xffffff)); gaitclips(b, 1, .6, .58, .2); b.save()

def tails9(b, n, base, L, r, c, tip, spread=1.0, up=.5):
    """부채처럼 펼친 여러 꼬리"""
    b.tl = {}; 
    for j in range(n):
        a = (j - (n - 1) / 2) / max(1, (n - 1) / 2) * spread; d = V(S(a) * .9, up + .45 * C(a), -.8); N, P = [], [base + V(S(a) * r * .8, 0, 0) + (unit(d) * t + V(S(a) * .15, .25, .05) * t * t) * L for t in np.linspace(0, 1, 6)]
        for i in range(5): N.append(b.bone(f'T{j}_{i}', 'Back', P[i]) if i == 0 else b.bone(f'T{j}_{i}', N[-1], P[i]))
        col = (lambda p, P=P: mix(hx(c), hx(tip), sm(L * .55, L * .95, np.linalg.norm(p - P[0], axis=1))[:, None])); b.path(P, V(.35, .8, 1.15, 1.1, .7, .06) * r, N, col, r * .3); b.tl[f'T{j}'] = (N, P)
    return lambda c_, t: {k: v for j in range(n) for k, v in sway(b.tl[f'T{j}'][0], t, .10 if c_ != 'run' else .16, 1, .7, ph=j * .8).items()}

@make
def gumiho_fox():
    b = quad('gumiho_fox', 1.7, 1.45, .17, .82, (0, .26, .28), (0, .08, .1), tailn=0, knee=(-.06, .11), tris=9500, res=150, blend=.04); f = under(lambda p: mix(hx(0xf4e4d4), hx(0xf0a860), (.5 + .5 * noise(p, 4))[:, None]), 0xffffff, .3, .6); b.ext = tails9(b, 9, b.J('Back') + V(0, .08, -.14), 1.25, .10, 0xf6e0cc, 0xe0482a, 1.35, .75); b.want = 0; wolfbody(b, f, .82); wolfhead(b, 0xf4d8b8, 0xffffff, .165, 0xff5a3a); mane(b, 'Neck', b.J('Neck') + V(0, .02, .06), .18, (0xf0c8a0, 0xffffff), 34, .2, .035)
    for q in (1, -1): b.tube([b.hc + V(.3 * q, .5, .8) * b.hr, b.hc + V(.75 * q, .38, .55) * b.hr], V(.05, .01) * b.hr, 'Head', 0xd8283a, 4)
    b.ball(b.hc + V(0, .62, .75) * b.hr, .10 * b.hr, 'Head', 0xd8283a, 6); b.ball(b.J('Head') + V(0, .62, .25), .07, 'Head', 0xa0f0ff, 10); [b.horn(b.J('Head') + V(S(a) * .07, .62 + C(a) * .07, .25), (S(a), C(a), -.3), .10, .03, 'Head', (0x5ac8ff, 0xffffff), n=4) for a in np.arange(6)]; gaitclips(b, 1, .55, .58, .22); b.save()

@make
def samdu():
    b = quad('samdu', 2.2, 1.9, .24, 1.0, (0, .34, .36), (0, .1, .1), tailn=0, knee=(-.08, .14), tris=12000, res=160, blend=.045); J = b.J; f = under(lambda p: mix(hx(0x8a3a28), hx(0x3a1814), (.5 + .5 * noise(p * V(1, 1, .4), 8))[:, None]), 0xc89058, .4, .8)
    for i, q in (('L', 1), ('R', -1)): b.bone('Nk' + i, 'Chest', J('Neck') + V(.17 * q, -.02, -.04)); b.bone('Hd' + i, 'Nk' + i, J('Neck') + V(.44 * q, .26, .30)); b.bone('Jw' + i, 'Hd' + i, J('Neck') + V(.44 * q, .23, .32))
    e = tails9(b, 9, J('Back') + V(0, .1, -.18), 1.35, .10, 0x7a3020, 0xf0c060, 1.4, .7); b.ext = lambda c, t: {**e(c, t), **{'Nk' + i: rot(x=(-.35 * bump(t, 0, .32, .5) + .4 * bump(t, .36, .54, .95) if c in ('attack', 'slash') else .05 * S(TAU * t + q)), y=.08 * S(TAU * t + 2 * q)) for i, q in (('L', 1), ('R', -1))}, **{'Jw' + i: rot(x=.12 + (.6 * bump(t, .3, .5, .9) if c == 'attack' else 0) + (.5 if c == 'raise' else 0)) for i in 'LR'}}
    wolfbody(b, f, 1.05); 
    for i in 'LR': b.cap(J('Nk' + i), J('Hd' + i), .19, .13, 'Nk' + i, f, .12)
    face = 0xe8c8a0; manface(b, .215, face, 0xffd030); [manface(b, .19, face, 0xffd030, J('Hd' + i) + V(0, .02, .03), 'Hd' + i, 'Jw' + i) for i in 'LR']
    for w, r in (('Head', .215), ('HdL', .19), ('HdR', .19)): o = J(w) + V(0, .02, .03); fur(b, w, o + V(0, .02, -.06), r * .95, 26, r * 1.3, r * .18, (0x3a1814, 0xc85a30), down=-.6, y0=-.5); [b.horn(o + V(.45 * q, .85, .1) * r, (.5 * q, 1, 0), r * .9, r * .16, w, (0x4a3020, 0xf0d8a0), (0, 0, -.4), 5) for q in (1, -1)]
    gaitclips(b, 1, .62, .55, .2); b.save()

@make
def cerberus():
    b = quad('cerberus', 2.6, 2.2, .28, 1.22, (0, .36, .44), (0, .1, .14), gait='gallop', tailn=6, tailL=1.2, taild=(0, .1, -1), tailcurl=(0, .4, 0), knee=(-.10, .16), tris=13000, res=165, blend=.05); J = b.J; f = lambda p: mix(hx(0x2a2024), hx(0x100c10), (.5 + .5 * noise(p, 9))[:, None])
    for i, q in (('L', 1), ('R', -1)): b.bone('Nk' + i, 'Chest', J('Neck') + V(.20 * q, -.04, -.04)); b.bone('Hd' + i, 'Nk' + i, J('Neck') + V(.56 * q, .22, .36)); b.bone('Jw' + i, 'Hd' + i, J('Neck') + V(.56 * q, .19, .38))
    b.ext = lambda c, t: {**{'Nk' + i: rot(x=(-.35 * bump(t, .05, .36, .55) + .4 * bump(t, .4, .58, .97) if c in ('attack', 'slash') else -.4 * float(sm(0, .3, t) * (1 - sm(.8, 1, t))) if c == 'raise' else .05 * S(TAU * t + q)), y=.10 * S(TAU * t + 2 * q)) for i, q in (('L', 1), ('R', -1))}, **{'Jw' + i: rot(x=.12 + (.7 * bump(t, .34, .54, .92) if c == 'attack' else 0) + (.6 if c == 'raise' else 0)) for i in 'LR'}}
    wolfbody(b, f, 1.28, .35)
    for i, q in (('L', 1), ('R', -1)): b.cap(J('Nk' + i), J('Hd' + i) + V(0, -.02, -.04), .24, .155, 'Nk' + i, f, .15)
    H = [J('Head'), J('HdL'), J('HdR')]; wolfhead(b, 0x2a2024, 0x4a3a38, .245, 0xff5a1a)
    for i in 'LR': doghead2(b, J('Hd' + i), .225, 'Hd' + i, 'Jw' + i, 0x2a2024, 0x4a3a38, 0xff5a1a)
    for w, o in zip(('Neck', 'NkL', 'NkR'), H): e = mix(J(w), o, .55); b.lathe([(.245, -.035), (.26, 0), (.245, .035)], w, [0x5a5a62, 0xc89a40, 0x5a5a62], 16, e, 1.0, two=True); [b.horn(e + V(S(a) * .25, 0, C(a) * .25), (S(a), .1, C(a)), .13, .03, w, (0x5a5a62, 0xe0e4ea), n=4) for a in np.arange(8) * TAU / 8]
    spine(b, [V(0, 1.55, z) for z in np.linspace(.6, -1.0, 9)], ['Chest', 'Chest', 'Chest', 'Mid', 'Mid', 'Mid', 'Back', 'Back', 'Back'], .32, .055, (0xd83a10, 0xffc040)); gaitclips(b, 1, .6, .58, .2); b.save()

def doghead2(b, h, R, w, j, c, m, eye):
    o = h + V(0, .02, .04); b.hc, b.hr, b.k, b.sk = o, R, R / .105, c; b.ell(o, V(.9, .9, .95) * R, w, c, .3 * R); b.cap(o + V(0, -.25, .5) * R, o + V(0, -.36, 1.75) * R, .44 * R, .32 * R, w, m, .3 * R); b.cap(o + V(0, -.70, .3) * R, o + V(0, -.78, 1.45) * R, .27 * R, .20 * R, j, m, .15 * R); b.ball(o + V(0, -.20, 2.06) * R, V(.18, .13, .13) * R, w, 0x101014)
    for q in (1, -1):
        b.cap(o + V(.12 * q, .3, .8) * R, o + V(.6 * q, .4, .5) * R, .16 * R, .12 * R, w, c, .1 * R); b.eye(onto(b, o + V(.42 * q, .14, .7) * R, (.6 * q, .1, .8), .03 * R), .13 * R, w, eye, 0x140804, (.55 * q, .1, .8), .35); b.sheet(np.array([[o + V(q * (.5 + .28 * x * (1 - t) + .15 * t), .6 + 1.15 * t, -.1 - .15 * t) * R for x in (-1, 1)] for t in (0, .4, .8, 1)])[:, ::q], lambda x, y: mix(hx(c), hx(0x6a4048), .5), w)
        for i in range(5): b.horn(o + V(q * (.30 - .02 * i), -.50, .75 + i * .23) * R, (0, -1, 0), (.42 if i == 4 else .22) * R, .06 * R, w, (0xe8dcc0, 0xffffff), n=3); b.horn(o + V(q * (.24 - .02 * i), -.62, .72 + i * .22) * R, (0, 1, 0), .24 * R, .05 * R, j, (0xe8dcc0, 0xffffff), n=3)

@make
def chimera():
    b = quad('chimera', 2.4, 2.1, .26, 1.12, (0, .28, .40), (0, .1, .1), tailn=8, tailL=1.7, taild=(0, .4, -1), tailcurl=(0, .75, .75), knee=(-.08, .14), tris=13000, res=165, blend=.05); J = b.J; b.bone('Nk', 'Mid', J('Mid') + V(0, .20, .16)); b.bone('Hd', 'Nk', J('Mid') + V(0, .74, .46)); b.bone('Jw', 'Hd', J('Mid') + V(0, .70, .50)); N, P = b.tl['Tail']; b.bone('SJ', N[-1], P[-1])
    b.ext = lambda c, t: {'Nk': rot(x=(.5 * bump(t, .35, .55, .95) - .3 * bump(t, 0, .3, .5) if c == 'attack' else .06 * S(TAU * t + 2)), z=.08 * S(TAU * t)), 'Jw': rot(x=.1 + .15 * S(TAU * t) ** 2), 'SJ': rot(x=-.25 - .25 * S(TAU * t))}
    f = under(lambda p: mix(hx(0xc88a40), hx(0x9a5a28), (.5 + .5 * noise(p, 7))[:, None]), 0xe8c890, .5, .85); wolfbody(b, f, 1.2, 0.); b.prims = [p for p in b.prims if not p[3][0][0].startswith('Tail')]; b.path(P, [.11, .11, .105, .10, .09, .08, .07, .062, .055], N, lambda p: mix(hx(0x4a7a3a), hx(0x24401c), sm(.1, .5, cells(p, 16))[:, None]), .08); e = P[-1]
    dhead(b, e + V(0, .02, .05), .105, N[-1], 'SJ', 0x4a7a3a, 0x6a9a4a, 0xffe040, 0, L=1.2); cathead(b, .29, 0xc88a40, 0xf0d8a8, 0xffb020); mane(b, 'Neck', J('Neck') + V(0, .14, .16), .30, (0x5a2414, 0xc85a20), 90, .42, .07)
    g = 0x6a645c; b.cap(J('Nk'), J('Hd'), .15, .11, 'Nk', g, .12); o = J('Hd') + V(0, .03, .03); R = .15; b.ell(o, V(.75, .9, .9) * R, 'Hd', g, .05); b.cap(o + V(0, -.2, .5) * R, o + V(0, -.6, 1.5) * R, .42 * R, .32 * R, 'Hd', 0x8a8478, .05); b.cap(o + V(0, -.75, .3) * R, o + V(0, -1.05, 1.25) * R, .25 * R, .2 * R, 'Jw', 0x8a8478, .02)
    for q in (1, -1): b.eye(onto(b, o + V(.45 * q, .2, .5) * R, (1 * q, .1, .5), .02), .16 * R, 'Hd', 0xffd040, 0x100804, (q, .1, .5), .6); b.tube([o + V(q * (.35 + .25 * t), .8 + 1.5 * S(t * 2.6), -.2 - 1.6 * t + .5 * t * t) * R for t in np.linspace(0, 1.3, 9)], np.linspace(.24, .03, 9) * R, 'Hd', (0x3a3028, 0xc8b890), 6); b.horn(o + V(.7 * q, .2, -.2) * R, (q, -.2, -.3), .7 * R, .18 * R, 'Hd', (g, 0xb08a80), n=5, flat=.4)
    b.horn(o + V(0, -1.1, 1.1) * R, (0, -1, -.2), 1.1 * R, .2 * R, 'Jw', (0x8a8478, 0xe8e4d8), n=5); gaitclips(b, 1, .62, .55, .2); b.save()

@make
def manticore():
    b = quad('manticore', 2.3, 2.0, .25, 1.08, (0, .30, .38), (0, .1, .1), tailn=8, tailL=1.5, taild=(0, .5, -1), tailcurl=(0, 1.1, .9), knee=(-.08, .14), tris=11500, res=155, blend=.05); J = b.J; wings(b, 1.25, par='Chest', at=(.16, .22, -.05), c=0x7a1c1c, bone=0x3a1010, tip=0xd86a2a, rise=.5); b.ext = lambda c, t: flap(t, .3, 1, .1, fold=.25 if c != 'raise' else 0)
    f = under(lambda p: mix(hx(0xb03a24), hx(0x7a1c18), (.5 + .5 * noise(p, 7))[:, None]), 0xe0a070, .45, .8); wolfbody(b, f, 1.14, 0.); b.prims = [p for p in b.prims if not p[3][0][0].startswith('Tail')]; N, P = b.tl['Tail']
    b.path(P, [.075, .07, .065, .06, .055, .05, .05, .05, .06], N, 0x2a0a0a, .03)
    for i in range(8): b.ell(mix(P[i], P[i + 1], .5), V(.11 - .004 * i, .10, .125), N[i], 0x4a1614, .015, between(V(0, 0, 1), P[i + 1] - P[i]))
    b.ell(P[-1], V(.13, .13, .16), N[-1], 0x6a1c18, .03); b.horn(P[-1], unit(P[-1] - P[-2]) + V(0, -.5, .4), .36, .06, N[-1], (0x2a0a0a, 0xffd060), (0, -.7, .1), 7)
    manface(b, .24, 0xd89a78, 0x6ad8ff, beard=1, grin=.62); mane(b, 'Neck', J('Head') + V(0, .02, -.08), .24, (0x3a0c0c, 0xd8401c), 80, .36, .06, 'Head'); [b.horn(b.hc + V((i - 2) * .16, -.95, .45) * b.hr, ((i - 2) * .15, -1, .2), .26, .04, 'Jaw', (0x3a0c0c, 0xd8401c), n=5) for i in range(5)]; gaitclips(b, 1, .6, .56, .2); b.save()

@make
def gunggi():
    b = quad('gunggi', 2.5, 2.2, .27, 1.16, (0, .30, .42), (0, .1, .1), tailn=7, tailL=1.3, taild=(0, .1, -1), tailcurl=(0, .5, 0), knee=(-.08, .14), tris=12000, res=160, blend=.05); J = b.J; wings(b, 1.5, par='Chest', at=(.18, .24, -.06), c=[0x3a2a4a, 0x5a3a6a, 0xb06a3a], tip=0xb06a3a, kind='bird', rise=.55); b.ext = lambda c, t: flap(t, .32, 1, .12, fold=.2)
    f = under(stripes(0xd8842a, 0x1a1014, 6.5), 0xe8c890, .5, .85); wolfbody(b, f, 1.24, .4); cathead(b, .30, stripes(0xd8842a, 0x1a1014, 10), 0xf0d8b0, 0xff3a2a, saber=.7); [b.horn(b.hc + V(.5 * q, .65, 0) * b.hr, (.8 * q, .8, .2), .5, .07, 'Head', (0x2a1a1a, 0xe0c890), (-.4 * q, .6, .2), 8) for q in (1, -1)]
    fur(b, 'Neck', J('Neck') + V(0, .1, .1), .30, 60, .40, .035, (0x1a1014, 0x8a4a2a), 'Chest'); spine(b, [V(0, 1.45, z) for z in np.linspace(.3, -1.0, 8)], ['Chest', 'Mid', 'Mid', 'Mid', 'Mid', 'Back', 'Back', 'Back'], .30, .045, (0x1a1014, 0xb06a3a)); gaitclips(b, 1, .6, .58, .2); b.save()

@make
def dool():
    b = quad('dool', 2.4, 2.1, .28, 1.10, (0, .32, .40), (0, .1, .1), tailn=9, tailL=2.6, taild=(0, .0, -1), tailcurl=(0, .35, 0), knee=(-.08, .14), tris=11500, res=165, blend=.05); J = b.J; f = lambda p: mix(hx(0x5a4a3a), hx(0x241a16), (.5 + .5 * S(p[:, 2] * 11 + 2 * noise(p, 3)))[:, None]); wolfbody(b, f, 1.22, .3); manface(b, .26, 0xb0846a, 0xff4a2a, grin=.6)
    for q in (1, -1): b.horn(b.hc + V(.40 * q, -.62, .8) * b.hr, (.6 * q, .4, 1), .42, .06, 'Jaw', (0x8a7a5a, 0xfff0d0), (0, 1.0, -.2), 8)
    fur(b, 'Head', b.hc + V(0, .1, -.12), .26, 40, .34, .05, (0x1a1210, 0x6a4a30), 'Neck', down=-.5, y0=-.3); fur(b, 'Chest', J('Chest') + V(0, .12, -.1), .34, 50, .42, .05, (0x241a16, 0x8a6a4a), 'Mid', y0=.0); fur(b, 'Back', J('Back') + V(0, .1, .1), .30, 30, .36, .05, (0x241a16, 0x8a6a4a), 'Mid', y0=.1); gaitclips(b, 1, .62, .55, .2); b.save()

@make
def docheol():
    b = quad('docheol', 2.5, 1.7, .36, .98, (0, .14, .30), (0, .06, .1), gait='trot', tailn=5, tailL=.6, taild=(0, -.4, -1), tailcurl=(0, .2, 0), knee=(-.08, .12), tris=11000, res=155, blend=.05); J = b.J; f = lambda p: mix(hx(0x3a5a4e), hx(0x1c2e2a), sm(.03, .16, np.abs(S(p[:, 1] * 9 + noise(p, 2)) * S(p[:, 2] * 8)))[:, None]); s = 1.3
    b.hr = .3; b.ell(J('Mid') + V(0, .02, 0), V(.52, .52, .80), 'Mid', f, .2); b.ell(J('Chest') + V(0, .06, .02), V(.46, .50, .46), 'Chest', f, .2); b.ell(J('Back') + V(0, 0, .15), V(.42, .44, .40), 'Back', f, .2); b.cap(J('Neck'), J('Head'), .34, .30, 'Neck', f, .2)
    for n, par, a, k, t, kn in b.legs: b.ell(mix(a, k, .2), V(.15, .26, .17), 'Up' + n, f, .1); b.cap(a, k, .15, .10, 'Up' + n, f, .1); b.cap(k, t, .10, .085, 'Lo' + n, f, .05); b.lathe([(.085, .05), (.12, -.03), (.13, -.058)], 'Ft' + n, 0x14100e, 10, t + V(0, 0, .03), 1.2); b.ball(t + V(0, -.05, .03), V(.125, .02, .15), 'Ft' + n, 0x14100e); p = onto(b, a + V(.0, .22, 0), (1 if a[0] > 0 else -1, .1, .3)); b.eye(p, .085, par, 0xffd040, 0x4a0a00, (1 if a[0] > 0 else -1, .1, .3), .5)   # 겨드랑이의 눈
    N, P = b.tl['Tail']; b.path(P, [.07, .06, .05, .05, .06, .02], N, f, .05); o = J('Head') + V(0, .02, .12); b.ell(o, V(.40, .40, .36), 'Head', 0x5a7a68, .1); b.ell(o + V(0, -.30, .06), V(.36, .15, .34), 'Jaw', 0x5a7a68, .03); b.hc, b.hr, b.sk = o, .36, 0x5a7a68; b.ball(o + V(0, -.16, .27), V(.34, .12, .10), 'Head', 0x3a0608, 12)
    for i in range(9): x = (i / 8 - .5) * 2; b.horn(o + V(x * .33, -.09, .36 - .12 * x * x), (0, -1, .1), .17 if i % 2 == 0 else .11, .035, 'Head', (0xd8c890, 0xfff8e0), n=4); b.horn(o + V(x * .31, -.27, .34 - .11 * x * x), (0, 1, .1), .13, .032, 'Jaw', (0xd8c890, 0xfff8e0), n=4)
    for q in (1, -1): b.tube([o + V(q * (.26 + .36 * S(t * 2.6)), .26 + .20 * S(t * 3.4), -.02 - .10 * t + .32 * (1 - C(t * 2.8)) * .6) for t in np.linspace(0, 1.6, 12)], np.linspace(.11, .015, 12), 'Head', (0x2a2018, 0xd8b878), 7); b.tube([o + V(.08 * q, .10, .36), o + V(.2 * q, .19, .33), o + V(.34 * q, .15, .2)], V(.03, .045, .01), 'Head', 0xc8a040, 6); b.tube([o + V(.07 * q, .02, .38), o + V(.14 * q, .05, .37), o + V(.26 * q, .02, .30)], V(.01, .018, .006), 'Head', 0xc8a040, 5)
    b.cap(o + V(0, .1, .34), o + V(0, -.03, .42), .05, .08, 'Head', 0xc8a040, .03); fur(b, 'Neck', J('Neck') + V(0, .12, .0), .40, 50, .3, .06, (0x1c2e2a, 0xb08a40), 'Chest', y0=-.2); gaitclips(b, 1, .7, .5, .16); b.save()

@make
def hondon():
    b = quad('hondon', 2.4, 1.3, .38, .72, (0, .3, .2), (0, .1, .1), gait='trot', tailn=0, knee=(-.04, .06), jaw=0, tris=9000, res=140, blend=.06); J = b.J; f = lambda p: mix(mix(hx(0xf0a030), hx(0xd03a1a), sm(.4, 1.8, p[:, 1])[:, None]), hx(0xffd878), sm(.4, .9, noise(p, 3))[:, None])
    for i, q in (('L', 1), ('R', -1)): a = V(.46 * q, .66, 0); k = V(.50 * q, .36, .05); t = V(.50 * q, .06, 0); b.bone('UpM' + i, 'Mid', a); b.bone('LoM' + i, 'UpM' + i, k); b.bone('FtM' + i, 'LoM' + i, t); b.legs.append(('M' + i, 'Mid', a, k, t, .05))
    b.ell(J('Mid') + V(0, .52, 0), V(.72, .80, .82), 'Mid', f, .2); b.ell(J('Mid') + V(0, 1.15, .10), V(.48, .40, .50), 'Mid', f, .25); b.ell(J('Chest') + V(0, .30, .1), V(.50, .50, .40), 'Chest', f, .25); b.ell(J('Back') + V(0, .30, -.1), V(.48, .48, .40), 'Back', f, .25); b.ell(J('Neck') + V(0, .30, .02), V(.22, .22, .2), 'Neck', f, .2)
    for n, par, a, k, t, kn in b.legs: b.cap(a, k, .17, .12, 'Up' + n, f, .1); b.cap(k, t, .12, .10, 'Lo' + n, f, .06); b.ell(t + V(0, -.0, .05), V(.12, .06, .15), 'Ft' + n, 0xb02a14, .04); b.claws(t + V(0, -.02, .17), (0, -.2, 1), 'Ft' + n, 3, .08, .02, .06)
    b.tl = {}; b2 = b.k; b.k = 1.; wings(b, 1.0, par='Chest', at=(.42, .70, -.05), c=[0xd03a1a, 0xf08a2a, 0xffe08a], tip=0xffe08a, kind='bird', rise=.35, name='Wa'); wings(b, .8, par='Back', at=(.42, .60, .05), c=[0xd03a1a, 0xf08a2a, 0xffe08a], tip=0xffe08a, kind='bird', rise=.25, name='Wb')
    b.ext = lambda c, t: {**flap(t, .45, 2 if c in ('run', 'raise') else 1, .15, 'Wa'), **flap(t + .25, .45, 2 if c in ('run', 'raise') else 1, .1, 'Wb')}
    for i in range(5): a = i * TAU / 5; b.ball(J('Mid') + V(S(a) * .2, .95 + C(a) * .2, .80), V(.05, .05, .03), 'Mid', 0xffe8a0, 6)   # 얼굴 없는 몸의 빛나는 자국
    ph = dict(FL=0, FR=.5, HL=0, HR=.5, ML=.5, MR=0); b.gait6 = ph; gaitclips(b, 1, .7, .42, .2); b.save()

@make
def bulgasari():
    b = quad('bulgasari', 2.6, 1.9, .34, 1.05, (0, .16, .34), (0, .08, .12), gait='trot', tailn=6, tailL=1.0, taild=(0, .0, -1), tailcurl=(0, .5, 0), knee=(-.08, .12), tris=11000, res=150, blend=.05); J = b.J; st = lambda p: mix(hx(0x5a626c), hx(0x2c3038), sm(.02, .10, cells(p, 6))[:, None] * -1 + 1) * (1 + .15 * noise(p, 14)[:, None]); N = [b.bone(f'Tr{i}', 'Head' if i == 0 else f'Tr{i - 1}', J('Head') + V(0, -.04 - .10 * i - .02 * i * i, .34 + .16 * i - .012 * i * i)) for i in range(6)]
    b.ext = lambda c, t: {**{n: rot(x=(-.28 * bump(t, .05, .35, .6) + .10 * bump(t, .4, .6, .95) if c in ('attack', 'slash') else -.30 * float(sm(0, .3, t) * (1 - sm(.8, 1, t))) if c == 'raise' else .05 * S(TAU * t - i * .7)), y=.10 * S(TAU * t - i * .6)) for i, n in enumerate(N)}}
    b.ell(J('Mid') + V(0, .04, 0), V(.44, .46, .72), 'Mid', st, .2); b.ell(J('Chest') + V(0, .06, 0), V(.42, .48, .44), 'Chest', st, .2); b.ell(J('Back') + V(0, .02, .12), V(.38, .42, .38), 'Back', st, .2); b.cap(J('Neck'), J('Head'), .32, .26, 'Neck', st, .2); o = J('Head') + V(0, .02, .08); b.ell(o, V(.29, .29, .32), 'Head', st, .1); T = [J(n) for n in N] + [J(N[-1]) + V(0, -.10, .10)]; b.path(T, [.15, .125, .105, .09, .08, .07, .065], N, st, .05); b.ell(o + V(0, -.20, .10), V(.16, .09, .20), 'Jaw', st, .04); b.hc, b.hr, b.sk = o, .28, 0x5a626c
    for n, par, a, k, t, kn in b.legs: fr = n[0] == 'F'; b.ell(mix(a, k, .2), V(.16, .27, .19), 'Up' + n, st, .1); b.cap(a, k, .16, .12, 'Up' + n, st, .1); b.cap(k, t, .115, .10, 'Lo' + n, st, .05); b.ell(t + V(0, 0, .04), V(.12, .06, .15), 'Ft' + n, st, .04); b.claws(t + V(0, -.02, .16), (0, -.2, 1), 'Ft' + n, 4, .10, .025, .055, c=(0x2a2c30, 0xe0e4ea)); [b.tube([mix(k, t, .3 + .3 * i) + V(S(x) * .125, 0, C(x) * .125) for x in np.linspace(0, TAU, 9)], .018, 'Lo' + n, 0xc8963a, 5, cap=False) for i in (0, 1)]
    for q in (1, -1): b.eye(onto(b, o + V(.2 * q, .08, .2), (.6 * q, .1, 1), .01), .055, 'Head', 0xffb020, 0x200800, (.5 * q, 0, 1), .5); b.horn(o + V(.12 * q, -.16, .28), (.35 * q, -.1, 1), .52, .05, 'Head', (0xb8bcc4, 0xffffff), (0, .7, 0), 8); b.sheet(np.array([[o + V(q * (.24 + .30 * S(a) * t), .10 + .28 * C(a) * t, -.08 - .10 * t) for t in (0, .6, 1)] for a in np.linspace(.0, 2.6, 7)])[::q], lambda x, y: mix(hx(0x7a6a68), hx(0x3a4048), y), 'Head')
    N, P = b.tl['Tail']; b.path(P, [.10, .075, .06, .055, .06, .08, .02], N, st, .04); [b.horn(P[-2] + V(0, 0, 0), (S(a) * .5, C(a) * .5, -1), .24, .04, N[-1], (0x5a626c, 0xd8dce4), n=4) for a in np.arange(6)]
    for z, w in zip(np.linspace(.75, -.95, 9), ['Chest'] * 3 + ['Mid'] * 3 + ['Back'] * 3):
        for q in (-1, 0, 1): b.horn(V(q * .20, 1.05 + .46 - .05 * q * q - .06 * abs(z), z), (q * .5, 1, -.35), .30 - .08 * abs(q), .05, w, (0x3a4048, 0xe0e6ee), n=4)
    gaitclips(b, 1, .72, .48, .16); b.save()

@make
def basilisk():
    b = quad('basilisk', 1.5, 2.2, .34, .56, (0, .20, .42), (0, .08, .16), gait='trot', tailn=8, tailL=1.9, taild=(0, -.12, -1), tailcurl=(0, .02, 0), knee=(.03, -.05), tris=9500, res=170, blend=.05); J = b.J; f = under(lambda p: mix(hx(0x6a7a3a), hx(0x2c3a1c), sm(.10, .45, cells(p, 9))[:, None]), 0xd8c888, .25, .5)
    for z, p, n in ((.12, 'Mid', 'M'),):
        for i, q in (('L', 1), ('R', -1)): a, k, t = V(.32 * q, .50, z), V(.46 * q, .34, z), V(.46 * q, .06, z + .02); b.bone('Up' + n + i, p, a); b.bone('Lo' + n + i, 'Up' + n + i, k); b.bone('Ft' + n + i, 'Lo' + n + i, t); b.legs.append((n + i, p, a, k, t, .03))
    b.ell(J('Mid'), V(.38, .28, .80), 'Mid', f, .2); b.ell(J('Chest') + V(0, .02, 0), V(.36, .30, .5), 'Chest', f, .2); b.ell(J('Back') + V(0, 0, .15), V(.30, .25, .46), 'Back', f, .2); b.cap(J('Neck') + V(0, 0, -.1), J('Head'), .24, .18, 'Neck', f, .15); N, P = b.tl['Tail']; b.path(P, [.21, .19, .16, .135, .11, .085, .06, .04, .012], N, f, .1); dhead(b, J('Head') + V(0, .02, .08), .21, c=0x6a7a3a, m=0x8a9a4a, eye=0xff3a5a, horn=0, L=1.25, eyer=.24)
    for n, par, a, k, t, kn in b.legs: b.cap(a, k, .12, .09, 'Up' + n, f, .08); b.cap(k, t, .085, .065, 'Lo' + n, f, .05); b.ell(t + V(0, -.01, .06), V(.09, .04, .13), 'Ft' + n, f, .03); b.claws(t + V(0, -.02, .16), (0, -.15, 1), 'Ft' + n, 4, .11, .022, .045)
    o = b.hc   # 닭 볏 왕관과 등지느러미
    for i in range(7): b.horn(o + V(0, .12, .22 - i * .075), (0, 1, -.3 - i * .08), .20 + .07 * S(i * 1.1), .05, 'Head', (0xb01c2a, 0xff6a4a), n=4, flat=.4)
    pts = [V(0, .56 + .27, z) for z in np.linspace(.8, -1.0, 12)]; b.sheet(np.array([[p - V(0, .06, 0), p + V(0, .34 * S(np.pi * (i + 1) / 14) + (.07 if i % 2 else 0), -.08)] for i, p in enumerate(pts)]), lambda x, y: mix(hx(0x5a1c2a), hx(0xff8a3a), y), lambda I, K: [('Chest', np.clip(1 - I * 2.2, 0, 1)), ('Mid', 1 - np.clip(1 - I * 2.2, 0, 1) - np.clip(I * 2.2 - 1.2, 0, 1)), ('Back', np.clip(I * 2.2 - 1.2, 0, 1))]); gaitclips(b, 1, .55, .55, .35); b.save()

@make
def hyeonmu():
    b = quad('hyeonmu', 2.4, 1.7, .52, .62, (0, .14, .46), (0, .12, .22), gait='walk', tailn=5, tailL=.8, taild=(0, -.1, -1), tailcurl=(0, -.05, 0), knee=(.02, -.04), tris=13000, res=165, blend=.05); J = b.J; sk = lambda p: mix(hx(0x3a4a5a), hx(0x1c2630), sm(.1, .45, cells(p, 8))[:, None]); sh = lambda p: mix(hx(0xc8a040), mix(hx(0x1c3038), hx(0x2c5a5a), sm(.9, 1.6, p[:, 1])[:, None]), sm(.05, .12, cells(p * V(1, .6, 1), 3.3))[:, None])
    b.ell(V(0, .92, -.05), V(.92, .62, 1.12), 'Mid', sh, .02); b.ell(V(0, .62, -.02), V(.80, .26, 1.0), 'Mid', 0xb09a5a, .04); b.cap(J('Neck') + V(0, -.04, -.3), J('Head'), .24, .17, 'Neck', sk, .1); dhead(b, J('Head') + V(0, .03, .05), .21, c=0x3a4a5a, m=0x5a6a72, eye=0x5affc8, horn=1, L=1.05, beard=1, hornL=1.2); N, P = b.tl['Tail']; b.path(P, [.14, .11, .08, .06, .04, .01], N, sk, .05)
    for n, par, a, k, t, kn in b.legs: a2 = a + V(.12 * np.sign(a[0]), 0, 0); b.cap(a2, k + V(.1 * np.sign(a[0]), 0, 0), .20, .16, 'Up' + n, sk, .08); b.cap(k + V(.1 * np.sign(a[0]), 0, 0), t + V(.08 * np.sign(a[0]), 0, 0), .16, .14, 'Lo' + n, sk, .05); b.ell(t + V(.08 * np.sign(a[0]), 0, .05), V(.16, .07, .18), 'Ft' + n, sk, .04); b.claws(t + V(.08 * np.sign(a[0]), -.02, .2), (0, -.15, 1), 'Ft' + n, 4, .11, .03, .07)
    pts = [V(S(a) * (1.0 - .10 * i), .75 + .11 * i, C(a) * (1.18 - .12 * i) - .05) for i, a in enumerate(np.linspace(2.4, 2.4 - 6.6, 11) )]; pts += [V(.12, 1.95, .15), V(.05, 2.30, .42), V(0, 2.42, .72)]; n = len(pts); W = [b.bone(f'Sk{i}', 'Mid' if i in (0,) else f'Sk{i - 1}', pts[i]) for i in range(n - 1)]; b.bone('SkJ', W[-1], pts[-1]); g = lambda p: mix(hx(0x2a6a5a), hx(0x123028), sm(.1, .5, cells(p, 14))[:, None])   # 등을 감은 뱀
    b.path(pts, [.03, .06, .085, .10, .11, .115, .12, .12, .12, .12, .12, .115, .105, .10], W, g, .04); keep = (b.k,); dhead(b, pts[-1] + V(0, .02, .06), .135, W[-1], 'SkJ', 0x2a6a5a, 0x4a9a7a, 0xff4a3a, 0, L=1.3); b.k = keep[0]
    b.ext = lambda c, t: {**{W[i]: rot(y=.12 * S(TAU * t - i * .6), x=(.22 * bump(t, .3, .5, .9) if c == 'attack' else 0)) for i in range(10, n - 1)}, 'SkJ': rot(x=.1 + .3 * max(0, S(TAU * t)))}; b.side = .5; gaitclips(b, 1, 1.0, .36, .16); b.save()


# ── 용과 뱀: 놓인 꼴 그대로 뼈를 심고 물결을 태운다
def serp(name, h, front, back, r, c, par0=None, taper=.9, rn=.8, **kw):
    """front 는 몸 가운데에서 머리로, back 은 꼬리로 가는 점들. r 은 가장 굵은 곳"""
    b = Beast(name, h, **kw); b.k = 1.; F = [V(*p) for p in front]; B = [V(*p) for p in back]; b.bone('Root', None, F[0]); NF, NB = [], []
    for i in range(len(F) - 1): NF.append(b.bone(f'F{i}', 'Root' if i == 0 else NF[-1], F[i]))
    b.bone('Head', NF[-1], F[-1]); b.bone('Jaw', 'Head', F[-1] + V(0, -.03, .02))
    for i in range(len(B) - 1): NB.append(b.bone(f'B{i}', 'Root' if i == 0 else NB[-1], B[i]))
    n = len(F); m = len(B); b.path(F, [r * mix(1, rn, (i / (n - 1))) for i in range(n)], NF, c, r * .6); b.path(B, [r * (1 - taper * (i / (m - 1)) ** 1.4) for i in range(m)], NB, c, r * .6); b.NF, b.NB, b.F, b.B, b.r = NF, NB, F, B, r; b.ext = lambda c, t: {}; b.necks = [(NF, 'Head', 'Jaw', 0.)]; return b

def snakeclips(b, boss=0, fly=0, dur=.9, tails=None, reach=1., amp=.13, body=None):
    """목(여럿일 수 있다)은 뒤로 젖혔다 내리꽂고, 꼬리는 물결친다"""
    tails = tails if tails is not None else [(b.NB, 0.)]; J0 = b.J('Root')[1]
    def pose(name, t):
        o, T, R = dict(b.ext(name, t)), V(0, 0, 0), np.eye(3); f = 2 if name == 'run' and not b.clips else 1; a = amp * (1.7 if name == 'run' else 1.); lie = float(ease(sm(.1, .7, t))) if name == 'death' else 0
        for N, ph in tails: o.update({n: rot(y=a * (1 - lie) * S(TAU * t - i * .75 + ph), x=(.5 * a * S(TAU * t - i * .75 + 1 + ph) if fly else 0) * (1 - lie)) for i, n in enumerate(N)})
        for NF, H, Jw, ph in b.necks:
            n = len(NF); lag = .05 * S(ph * 7); u = t - lag; X = np.zeros(n); Y = np.zeros(n); hx_, jw = 0., .06; low = np.arange(n) < max(1, n * .55)
            if name in ('idle', 'run'): X = .05 * S(TAU * t - np.arange(n) * .7 + ph); Y = a * .8 * S(TAU * t - np.arange(n) * .75 + ph + 1); jw = .08 + .08 * S(TAU * t + ph)
            elif name in ('attack', 'slash'): p, q = bump(u, 0, .34, .5), bump(u, .36, .55, .95); X = np.where(low, -.62 * p + .95 * q, .62 * p - .50 * q) * reach / max(1, n * .5); Y = np.full(n, (.5 * p - .7 * q) / n * (1 if name == 'slash' else 0)); jw = .3 * p + .75 * q
            elif name == 'slam': p, q = bump(u, .02, .42, .58), bump(u, .52, .64, .95); X = np.where(low, -.9 * p + 1.25 * q, .9 * p - .55 * q) * reach / max(1, n * .5); jw = .5 * p + .5 * q; T = V(0, .12 * p, 0) * b.r * 3
            elif name == 'raise': p = float(sm(0, .3, t) * (1 - sm(.8, 1, t))); X = np.where(low, -.5 * p, .15 * p) * reach / max(1, n * .5); Y = .10 * p * S(TAU * 3 * t - np.arange(n) * .6 + ph); jw = .85 * p
            elif name == 'hit': p = bump(t, 0, .3, 1); X = np.full(n, -.45 * p / n); Y = np.full(n, .4 * p / n * (1 if S(ph + 1) > 0 else -1)); jw = .5 * p
            elif name == 'death': X = np.where(low, 1.25 * lie - .5 * bump(t, 0, .15, .4), -.35 * lie) * b.fall / max(1, n * .5); Y = np.full(n, .5 * lie * (1 if S(ph + 1) >= 0 else -1) / n); jw = .5 * lie
            for i, m in enumerate(NF): o[m] = rot(x=X[i], y=Y[i])
            o[H] = rot(x=-X.sum() * (.85 if name != 'death' else .7), y=-Y.sum() * .9); o[Jw] = rot(x=max(0, jw))
        if fly: T = T + V(0, .05 * S(TAU * t) * (1 - lie), 0) + V(0, -(J0 - b.r) * lie, 0); R = rot(z=.9 * lie)
        if body: T, R, o = body(name, t, T, R, o)
        return T, R, o, {}
    b.fall = getattr(b, 'fall', 1.); b.clip('idle', 2.6, lambda t: pose('idle', t), True, 8); b.clip('run', dur, lambda t: pose('run', t), True, 16); b.clip('attack', 1.0, lambda t: pose('attack', t)); b.clip('hit', .4, lambda t: pose('hit', t)); b.clip('death', 1.2, lambda t: pose('death', t), False, 13)
    if boss: b.clip('slam', 1.3, lambda t: pose('slam', t), False, 13); b.clip('raise', 1.6, lambda t: pose('raise', t), False, 12); b.clip('slash', 1.1, lambda t: pose('slash', t), False, 13)
    return b

def scale(c, d, bel, f, axis=None, ribs=22): return lambda p: mix(hx(c), mix(hx(c), hx(d), .75), sm(.10, .5, cells(p, f * 1.8))[:, None])

def belly(col, P, r, bel):
    """길을 따라 아래(서 있는 목은 앞)를 배 빛깔로, 가로 주름을 넣어 칠한다"""
    D, _ = dense(P, 80); T = unit(np.gradient(D, axis=0)); G = V(0, -1, .0) - T * (T @ V(0, -1, .0))[:, None]; G = G + V(0, 0, 1) * np.abs(T[:, 1:2]) * 1.4; G = unit(G - T * np.einsum('ij,ij->i', G, T)[:, None])
    def f(p):
        o = np.zeros((len(p), 3))
        for k in np.array_split(np.arange(len(p)), max(1, len(p) // 4000)): d = np.linalg.norm(p[k, None] - D[None], axis=2); j = d.argmin(1); q = np.einsum('ij,ij->i', p[k] - D[j], G[j]) / r; s = j + np.einsum('ij,ij->i', p[k] - D[j], T[j]) / np.linalg.norm(D[1] - D[0]); o[k] = mix(col(p[k]), hx(bel) * (.72 + .28 * sm(-.5, .3, S(s * 2.2)))[:, None], sm(.35, .6, q)[:, None])
        return o
    return f

def finrow(b, pts, w, L, c, r, up=None, lean=-.6):
    for i, p in enumerate(pts):
        k = S(np.pi * (.12 + .82 * i / max(1, len(pts) - 1))); d = unit(pts[min(i + 1, len(pts) - 1)] - pts[max(0, i - 1)]); u = unit(V(0, 1, 0) - d * d[1]) if up is None else up(i); u = u if np.linalg.norm(u) > .1 else V(0, 1, 0); b.horn(p + u * r * .8, u + d * lean * (1 if True else 0), L * k, L * .26, w[min(i, len(w) - 1)], c, (0, 0, 0), 4, 4, .3)

def dense(P, n):
    P = np.array(P, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; t = np.linspace(0, d[-1], n); return np.stack([np.interp(t, d, P[:, i]) for i in range(3)], 1), np.interp(t, d, np.arange(len(P)))

def leg3(b, par, at, q, s, c, claw=(0x3a2a20, 0xf0e0b0), n=4, name=''):
    """용의 짧은 다리와 발톱"""
    A, k, f = V(*at), V(*at) + V(.24 * q, -.16, -.10) * s, V(*at) + V(.32 * q, -.42, .10) * s; u = b.bone('Lg' + name, par, A); v = b.bone('Lf' + name, u, k); b.cap(A, k, .10 * s, .07 * s, u, c, .06 * s); b.cap(k, f, .07 * s, .05 * s, v, c, .04 * s); b.ell(f, V(.07, .05, .08) * s, v, c, .02 * s)
    for i in range(n): a = (i - (n - 1) / 2) * .5; b.horn(f + V(S(a) * .05, -.02, C(a) * .05) * s, (S(a), -.25, C(a)), .17 * s, .026 * s, v, claw, (0, -.7, 0), 5, 5)

SKY = lambda y, x=.55: ([(0, y, 0), (.30 * x / .55, y + .12, .34), (.18, y + .42, .66), (-.16, y + .74, .74), (-.22, y + 1.06, .86), (0, y + 1.26, 1.14)], [(0, y, 0), (-.42, y - .10, -.26), (-.80, y + .06, -.58), (-.62, y + .28, -1.05), (.0, y + .30, -1.32), (.62, y + .14, -1.42), (.98, y - .02, -1.80), (.70, y + .10, -2.28), (.16, y + .34, -2.46)])

def eastdragon(name, h, y, r, c, d, bel, fin, eye, head, legs=1, s=1., tris=12500, orb=None, fl=1, extra=None):
    F, B = SKY(y); F = [V(*p) * V(s, 1, s) + V(0, 0, 0) for p in F]; B = [V(*p) * V(s, 1, s) for p in B]; col = belly(scale(c, d, bel, 8), np.array(B[::-1] + F[1:]), r * .9, bel); b = serp(name, h, F, B, r, col, tris=tris, res=200, blend=.05, rn=.82); P = np.array(B[::-1] + F[1:]); D, W = dense(P, 34); nb = len(B) - 1; w = [(b.NB[max(0, nb - 1 - int(x))] if x < nb else b.NF[min(len(b.NF) - 1, int(x) - nb)]) for x in W]; finrow(b, list(D), w, .30 * s, fin, r * .7)
    dhead(b, F[-1] + V(0, .04, .10), r * 1.22, c=c, m=bel, eye=eye, **head); b.k = 1.
    if legs: [leg3(b, n, b.J(n) + V(.08 * q, -.04, 0), q, 1.0 * s, col, name=n + 'LR'[q < 0]) for n in ('F1', 'B1') for q in (1, -1)]; b.ext = lambda c_, t: {'Lg' + n + i: rot(x=.25 * S(TAU * t + (0 if i == 'L' else 2) + (1 if n == 'F1' else 0)) - (.7 * bump(t, .1, .5, .9) if c_ == 'attack' and n == 'F1' else 0)) for n in ('F1', 'B1') for i in 'LR'}
    t_ = B[-1]; [b.horn(t_, unit(B[-1] - B[-2]) + V(S(a) * .7, C(a) * .7, 0), .34 * s, .05 * s, b.NB[-1], fin, n=5, flat=.4) for a in np.arange(6)]
    fur(b, 'Head', F[-1] + V(0, .06, -.06), r * 1.05, 30, r * 2.6, r * .28, fin, b.NF[-1], down=-.1, y0=-.4)
    if orb is not None: o = F[-1] + V(.42, -.25, .62) * s; b.ball(o, .12 * s, 'Head', orb, 12); [b.horn(o + V(S(a) * .1, C(a) * .1, 0) * s, (S(a), C(a), -.4), .18 * s, .05 * s, 'Head', (orb, 0xffffff), (C(a) * .4, .5, 0), 5, 4, .5) for a in np.arange(5) * 1.256]
    if extra: extra(b)
    snakeclips(b, 1, fly=fl, dur=.9); b.save()

@make
def cheongryong(): eastdragon('cheongryong', 2.9, 1.15, .19, 0x2a8ac8, 0x124a8a, 0xf0e8c0, (0x1c7a8a, 0xa0f0e0), 0xffd040, dict(horn=3, wh=1, beard=1), orb=0x7ae8ff)
@make
def gangcheol(): eastdragon('gangcheol', 2.8, 1.05, .20, 0x3a2a2a, 0x1a1214, 0xe85a18, (0xd83a08, 0xffd050), 0xffe060, dict(horn=1, wh=0, L=1.6, hc=(0x1a1214, 0xff8a30)), extra=lambda b: [b.horn(p + V(0, .1, 0), (S(i), 1, C(i) - .4), .42, .07, w, [(0xff5a10, 0xffe070), (0x4a4040, 0x1a1616)][i % 3 == 0], (0, .3, -.5), 6, 4, .6) for i, (p, w) in enumerate([(b.J(n) + V(S(k * 2.1) * .1, .05, C(k * 2.1) * .1), n) for n in b.NF + b.NB for k in range(3)])])
@make
def dokgak(): eastdragon('dokgak', 2.7, .95, .185, 0x4a5a9a, 0x24305e, 0xd8d8f0, (0x5a4aa8, 0xc8c0ff), 0x9affea, dict(horn=0, wh=1, beard=1, L=1.45), extra=lambda b: (b.horn(b.J('Head') + V(0, .20, .18), (0, 1, .35), .62, .055, 'Head', (0xd8c890, 0xffffff), (0, 0, -.5), 9), b.ball(b.J('Head') + V(0, .20, .18), .07, 'Head', 0xc8a040, 8)))
@make
def quetzal():
    def wing(b): b.bone('Chest', 'F1', b.J('F1')); wings(b, 1.25, par='Chest', at=(.12, .10, 0), c=[0x18a878, 0x2ad8a0, 0xf04a3a], tip=0xf04a3a, kind='bird', rise=.45); b.ext = lambda c, t: flap(t, .4, 2 if c == 'run' else 1, .1)
    eastdragon('quetzal', 2.9, 1.25, .18, 0x18a070, 0x0c5a4a, 0xffe08a, (0x18b888, 0xf0503a), 0xffd040, dict(horn=0, wh=0, L=1.55, crest=(0xf0503a, 0xffe080)), legs=0, extra=wing)

def ground(name, h, r, c, d, bel, eye, head, fin=None, s=1., rise=1.3, tris=9500, boss=1, extra=None, wide=1.):
    """땅을 기는 큰 뱀: 앞은 들고 뒤는 굽이친다"""
    F = [V(0, r, 0), V(.0, r * 1.05, .34 * s), V(0, r + .30 * rise * s, .60 * s), V(0, r + .70 * rise * s, .56 * s), V(0, r + 1.04 * rise * s, .50 * s), V(0, r + 1.24 * rise * s, .72 * s)]; B = [V(0, r, 0)] + [V(S(i * .85) * .62 * wide * s, r * (1 - .06 * i), -.30 * i * s) for i in range(1, 11)]; r = r * 1.18; col = belly(scale(c, d, bel, 7 / s), np.array(B[::-1] + F[1:]), r * .88, bel); b = serp(name, h, F, B, r, col, tris=tris, res=190, blend=.05, rn=.78); b.fall = 1.15; dhead(b, F[-1] + V(0, .03, .08) * s, r * 1.12, c=c, m=bel if head.pop('pale', 0) else c, eye=eye, **head); b.k = 1.
    pass
    if fin: D, W = dense(B, 26); finrow(b, list(D), [b.NB[min(len(b.NB) - 1, int(x))] for x in W], .24 * s, fin, r * .7); D, W = dense(F[1:], 12); finrow(b, list(D), [b.NF[min(len(b.NF) - 1, 1 + int(x))] for x in W], .26 * s, fin, r * .7, up=lambda i: V(0, .4, -1) if i > 2 else V(0, 1, 0), lean=0)
    if extra: extra(b)
    snakeclips(b, boss, dur=.8, amp=.10); b.save()

@make
def imugi(): ground('imugi', 2.4, .20, 0x3a4a3a, 0x18241c, 0xc8b878, 0xffb020, dict(horn=1, hornL=.7, wh=1, pale=1, L=1.45), (0x2a5a4a, 0x8ac8a0), 1.25)
@make
def apophis(): ground('apophis', 3.0, .25, 0x5a1c28, 0x1a0a14, 0xd8a040, 0xff3a1a, dict(horn=0, pale=0, L=1.4, eyer=.2, crest=(0x1a0a14, 0xd8a040)), None, 1.5, 1.35, extra=lambda b: (hood(b, 1.5), [b.lathe([(.29, -.05), (.31, 0), (.29, .05)], n, [0xd8a040, 0x1c4a9a, 0xd8a040], 14, b.J(n) + V(0, .12, 0), two=True) for n in ('F3',)]))
def hood(b, s):
    n = b.J('F3'); P = [[V(q * w, y, .50 * s - .16 * abs(q * w) + dz) for q in np.linspace(-1, 1, 9)] for y, w, dz in ((n[1] - .45, .20, .1), (n[1] - .1, .52, .05), (n[1] + .25, .62, .05), (n[1] + .55, .42, .12), (n[1] + .72, .16, .2))]; b.sheet(np.array(P)[:, ::-1], lambda x, y: mix(hx(0x7a2430), hx(0xd8a040), (abs(y - .5) * 2) ** 3) if abs(S(x * 14)) > .3 else hx(0x2a0c18), [('F3', .6), ('F4', .4)])
@make
def jormungandr(): ground('jormungandr', 4.2, .36, 0x1c5a6a, 0x0c2434, 0x9ad8c8, 0x7affd8, dict(horn=1, pale=1, L=1.6, beard=1, eyer=.15), (0x2a8a9a, 0xb0ffe8), 2.1, 1.3, 13000, extra=lambda b: [b.horn(b.J('Head') + V(q * .3, .1 - .16 * i, -.05), (q, .4 - .5 * i, -.5), .75 - .1 * i, .14, 'Head', (0x1c5a6a, 0xa0f0e0), (0, .3, -.2), 6, 4, .3) for q in (1, -1) for i in range(3)])
@make
def tiamat():
    def ex(b): b.bone('Chest', 'F2', b.J('F2')); wings(b, 1.9, par='Chest', at=(.18, .1, -.12), c=0x2a3a7a, bone=0x18204a, tip=0x3ac8c8, rise=.5); col = scale(0x3a4a9a, 0x1a2050, 0, 5); [leg3(b, 'F1', b.J('F1') + V(.22 * q, .1, .1), q, 1.9, col, name='LR'[q < 0]) for q in (1, -1)]; b.ext = lambda c, t: {**flap(t, .3, 1, .1), **{'Lg' + i: rot(x=-.8 * bump(t, .1, .5, .9) if c == 'attack' else .1 * S(TAU * t)) for i in 'LR'}}; [b.horn(b.J('Head') + V(S(a) * .2, .28, -.05 + C(a) * .1), (S(a) * .9, 1, -.5), .65 - .15 * abs(S(a)), .07, 'Head', (0xc8a040, 0xfff0b0), (0, .2, -.3), 7) for a in np.linspace(-1.2, 1.2, 7)]
    ground('tiamat', 4.4, .38, 0x3a4a9a, 0x1a2050, 0xc8e0f0, 0xffd040, dict(horn=1, pale=1, L=1.55, wh=1, hornL=2.4, hc=(0x4a3a7a, 0xf0e0ff)), (0x3a8ac8, 0xc0fff8), 2.1, 1.35, 15000, extra=ex)

def many(name, h, n, r, c, d, bel, eye, head, spread, L, s=1., tails=1, legs=1, tris=16000, fin=None, tl=2.2, cs=None):
    """머리 여럿 달린 용: 네 발 몸통에서 목이 부채로 갈라진다"""
    b = Beast(name, h, tris=tris, res=200, blend=.05); col = scale(c, d, bel, 6 / s); b.k = 1.; y = .85 * s; b.bone('Root', None, (0, y, 0)); b.ell(V(0, y, 0), V(.52, .44, .85) * s, 'Root', col, .25 * s); b.ell(V(0, y + .08 * s, .45 * s), V(.50, .42, .42) * s, 'Root', col, .25 * s); b.ell(V(0, y - .16 * s, .1 * s), V(.40, .34, .8) * s, 'Root', bel, .05 * s); b.necks = []; b.r = r; tn = []; b.ext = lambda c_, t: {}
    for j in range(n):
        x = (j - (n - 1) / 2) / max(1, (n - 1) / 2); up = C(x * 1.2); alt = (j % 2) * .16; P = [V(x * .34 * s, y + .22 * s, (.55 - .12 * abs(x)) * s)]
        for i in range(1, 6): t = i / 5; P.append(P[0] + V(x * spread * (t ** 1.1) * s, (L * (.75 * S(t * 1.75)) * (.72 + .38 * up - alt)) * s, (.38 * S(t * 3.1) * .5 + .62 * t * t * (.6 + .4 * up) + alt * .6 * t) * s))
        N = [b.bone(f'N{j}_{i}', 'Root' if i == 0 else f'N{j}_{i - 1}', P[i]) for i in range(5)]; b.bone(f'H{j}', N[-1], P[-1]); b.bone(f'J{j}', f'H{j}', P[-1] + V(0, -.02, .02)); cc = cs[j % len(cs)] if cs else c; nc = scale(cc, mix(hx(cc), V(0, 0, 0), .55), bel, 8 / s); b.path(P, V(1.5, 1.2, 1.0, .9, .85, .82) * r, N, nc, r * .7); dhead(b, P[-1] + V(0, .03, .06) * s, r * 1.15, f'H{j}', f'J{j}', cc, None, eye, tongue=None, **head); b.necks.append((N, f'H{j}', f'J{j}', j * 1.7))
        if fin: finrow(b, P[1:], N[1:], r * 1.8, fin, r * .6, up=lambda i: V(0, .5, -1), lean=0)
    for j in range(tails): x = (j - (tails - 1) / 2) / max(1, (tails - 1) / 2) if tails > 1 else 0; P = [V(x * .2 * s, y, -.6 * s)] + [V((x * .9 * t + .25 * S(t * 4 + j) * t) * s, (y / s * (1 - t) ** 1.6 + .10 + (.35 * (abs(x) < .6) * (tails > 1)) * S(t * 2.6)) * s, (-.6 - tl * t * (1 - .3 * abs(x))) * s) for t in np.linspace(.17, 1, 6)]; N = [b.bone(f'T{j}_{i}', 'Root' if i == 0 else f'T{j}_{i - 1}', P[i]) for i in range(6)]; q = 1.6 if tails == 1 else .85; b.path(P, V(1.5, 1.3, 1.05, .8, .5, .3, .05) * r * q, N, col, r * .7); tn.append((N, j * .9))
    b.lg = []
    for z, nm in ((.50, 'F'), (-.48, 'H')):
        for i, q in (('L', 1), ('R', -1)): a, k, f = V(.40 * q, .78, z) * s, V(.62 * q, .46, z + .08) * s, V(.60 * q, .07, z + .02) * s; b.bone('U' + nm + i, 'Root', a); b.bone('D' + nm + i, 'U' + nm + i, k); b.cap(a, k, .24 * s, .16 * s, 'U' + nm + i, col, .15 * s); b.cap(k, f, .15 * s, .11 * s, 'D' + nm + i, col, .08 * s); b.ell(f + V(0, -.01, .06) * s, V(.16, .06, .19) * s, 'D' + nm + i, col, .04 * s); b.claws(f + V(0, -.02, .22) * s, (0, -.1, 1), 'D' + nm + i, 4, .14 * s, .03 * s, .075 * s); b.lg.append((nm + i, 0 if (nm + i) in ('FL', 'HR') else .5))
    def body(name_, t, T, R, o):
        if name_ == 'run':
            for n_, p in b.lg: g = S(TAU * (t + p)); o['U' + n_] = rot(x=-.42 * g); o['D' + n_] = rot(x=.42 * g + .35 * max(0, C(TAU * (t + p))))
            T = V(0, .04 * abs(S(TAU * t)) * s, 0)
        elif name_ == 'death': l = float(ease(sm(.15, .7, t))); T = V(0, -.50 * l * s, 0); [o.update({'U' + n_: rot(z=(.9 if n_[1] == 'L' else -.9) * l), 'D' + n_: rot(z=(.3 if n_[1] == 'L' else -.3) * l)}) for n_, p in b.lg]
        elif name_ == 'slam': p = bump(t, .02, .42, .58); R = rot(x=-.25 * p); T = V(0, .15 * p * s, 0)
        else: T = V(0, -.012 * s * S(TAU * t), 0) if name_ == 'idle' else T
        return T, R, o
    b.fall = .9; snakeclips(b, 1, dur=.8, tails=tn, amp=.09, body=body); b.save()

@make
def hydra(): many('hydra', 3.4, 7, .125, 0x3a7a4a, 0x16382a, 0xc8d890, 0xffc020, dict(horn=1, L=1.45, hornL=1.1, hc=(0x2a3a20, 0xd8d8a0)), 1.25, 1.75, 1.15, fin=(0x2a5a3a, 0xa0e070))
@make
def guyeong(): many('guyeong', 3.3, 9, .108, 0xc84a24, 0x6a1c14, 0xf0d8a0, 0xffffa0, dict(horn=1, L=1.4, hornL=1.0), 1.45, 1.7, 1.1, fin=None, cs=[0xc84a24, 0x2a7ab8], tris=17000)
@make
def yamata(): many('yamata', 3.8, 8, .13, 0x5a3a7a, 0x241438, 0xd8b8c8, 0xff3a2a, dict(horn=3, L=1.5, wh=0), 1.45, 1.7, 1.3, tails=8, fin=(0x8a2a5a, 0xffa0b0), tris=20000, tl=2.0)

@make
def wyvern():
    b = quad('wyvern', 2.8, 1.5, .24, 1.05, (0, .55, .45), (0, .22, .2), tailn=7, tailL=1.9, taild=(0, -.15, -1), tailcurl=(0, .25, 0), knee=(-.08, .22), gait='trot', tris=11000, res=170, blend=.05); J = b.J; col = scale(0x7a3a2a, 0x3a1818, 0, 8); b.legs = [x for x in b.legs if x[0][0] == 'H']; b.legs = [(n, p, a + V(0, 0, .55), k + V(0, 0, .55), t + V(0, 0, .62), kn) for n, p, a, k, t, kn in b.legs]
    for n, p, a, k, t, kn in b.legs: b.pos[b.b('Up' + n)] = a; b.pos[b.b('Lo' + n)] = k; b.pos[b.b('Ft' + n)] = t
    b.ell(J('Mid') + V(0, .05, -.05), V(.32, .34, .58), 'Mid', col, .2); b.ell(J('Chest') + V(0, .12, 0), V(.32, .36, .36), 'Chest', col, .2); b.cap(J('Chest') + V(0, .2, .1), J('Neck') + V(0, .1, 0), .24, .18, 'Chest', col, .15); b.path([J('Neck') + V(0, .1, 0), mix(J('Neck'), J('Head'), .55) + V(0, .1, -.03), J('Head')], [.18, .145, .125], ['Neck', 'Neck'], col, .1); N, P = b.tl['Tail']; b.path(P, [.20, .15, .12, .095, .07, .05, .04, .02], N, col, .1); b.horn(P[-1], unit(P[-1] - P[-2]), .42, .12, N[-1], (0x3a1818, 0xe0a060), n=5, flat=.3)
    for n, p, a, k, t, kn in b.legs: b.ell(mix(a, k, .25), V(.17, .30, .20), 'Up' + n, col, .1); b.cap(a, k, .17, .10, 'Up' + n, col, .1); b.cap(k, t, .09, .06, 'Lo' + n, col, .05); b.ell(t + V(0, -.01, .06), V(.10, .05, .13), 'Ft' + n, col, .03); b.claws(t + V(0, -.02, .16), (0, -.15, 1), 'Ft' + n, 3, .16, .032, .07); b.horn(t + V(0, 0, -.06), (0, -.1, -1), .14, .03, 'Ft' + n, n=4)
    dhead(b, J('Head') + V(0, .03, .08), .165, c=0x7a3a2a, m=0xb0704a, eye=0xffd030, horn=1, L=1.7, hornL=2.0); b.k = 1.; wings(b, 1.95, at=(.22, .30, .02), c=0x9a4a2a, bone=0x4a2018, tip=0xe0904a, rise=.42, sweep=.2); finrow(b, [V(0, 1.42, z) for z in np.linspace(.4, -.6, 8)], ['Chest', 'Chest', 'Mid', 'Mid', 'Mid', 'Mid', 'Back', 'Back'], .22, (0x3a1818, 0xe0a060), 0, up=lambda i: V(0, 1, -.4), lean=0); b.ext = lambda c, t: flap(t, .55, 2 if c == 'run' else 1, .1); gaitclips(b, 1, .9, .3, .3); b.save()

@make
def jujak():
    b = Beast('jujak', 2.8, tris=8000, res=160, blend=.05); b.k = 1.; b.bone('Root', None, (0, 1.35, 0)); b.bone('Chest', 'Root', (0, 1.42, .2)); b.bone('Neck', 'Chest', (0, 1.56, .42)); b.bone('Nk2', 'Neck', (0, 1.92, .55)); b.bone('Head', 'Nk2', (0, 2.20, .62)); b.bone('Jaw', 'Head', (0, 2.17, .66)); J = b.J; f = lambda p: mix(hx(0xd8261c), hx(0xff8a2a), (.5 + .5 * S(p[:, 1] * 28 + 3 * noise(p, 6)))[:, None] * .7)
    b.ell(J('Root'), V(.26, .27, .46), 'Root', f, .15); b.ell(J('Chest') + V(0, .02, .05), V(.25, .29, .30), 'Chest', f, .15); b.path([J('Neck'), J('Nk2'), J('Head')], [.18, .115, .10], ['Neck', 'Nk2'], f, .12); o = J('Head') + V(0, .04, .03); R = .135; b.hc, b.hr, b.sk = o, R, 0xd8261c; b.ell(o, V(.85, .9, 1.0) * R, 'Head', 0xe8361c, .05); b.horn(o + V(0, -.05, .8) * R, (0, -.15, 1), .24, .065, 'Head', (0xe8a020, 0xffe890), (0, -.5, 0), 7); b.horn(o + V(0, -.42, .75) * R, (0, -.2, 1), .15, .04, 'Jaw', (0xe8a020, 0xffe890), (0, .1, 0), 5); eyes(b, .5, .15, .6, .2, 0xffe860, look=(.8, 0, .6), slit=.5)
    for i in range(7): t = i / 6; b.tube([o + V(0, .8 - .2 * t, .2 - .6 * t) * R + V((i % 3 - 1) * .05 * x, .42 * x * (1 - .3 * t), -.42 * x * x - .12 * t * x) for x in np.linspace(0, 1, 6)], V(.018, .014, .012, .01, .016, .035), 'Head', (0xe8361c, 0xffd850), 5); 
    b.tl = {}
    for j in range(7):
        x = (j - 3) / 3; P = [V(x * .12, 1.34, -.38)] + [V((x * .85 * t + .12 * S(t * 5 + j)), 1.34 - .30 * S(t * 2.4) - .30 * t + .10 * (1 - abs(x)), -.38 - 1.9 * t * (1 - .18 * abs(x))) for t in np.linspace(.2, 1, 5)]; N = [b.bone(f'T{j}_{i}', 'Root' if i == 0 else f'T{j}_{i - 1}', P[i]) for i in range(5)]; b.tl[f'T{j}'] = (N, P); w = V(.05, .07, .085, .10, .14, .02); b.sheet(np.array([[p + V(-w[i], 0, 0), p + V(0, .03, 0), p + V(w[i], 0, 0)] for i, p in enumerate(P)]), lambda u, v: mix(hx(0xc81c1c), hx(0xffc040), u ** 1.5) * (1.1 if .3 < v < .7 else .9), lambda I, K, N=N: [(n, np.clip(1 - np.abs(I * 5 - i - .3), 0, 1) + 1e-6) for i, n in enumerate(N)], lambda I, K: I * .2); e = P[-2]; b.ball(e + V(0, .03, 0), V(.09, .02, .13), N[-1], 0xffe880, 10); b.ball(e + V(0, .04, 0), V(.05, .025, .075), N[-1], 0x18a0b0, 10)
    wings(b, 1.75, at=(.18, .14, 0), c=[0xc81c1c, 0xf0641c, 0xffc840], tip=0xffc840, kind='bird', rise=.40, sweep=.15)
    for i, q in (('L', 1), ('R', -1)):
        a, k, t = V(.13 * q, 1.18, -.05), V(.14 * q, .92, .06), V(.14 * q, .66, -.06); b.bone('Up' + i, 'Root', a); b.bone('Lo' + i, 'Up' + i, k); b.cap(a, k, .11, .05, 'Up' + i, f, .08); b.tube([k, t], .026, 'Lo' + i, 0xe8a020, 6); [b.horn(t, (S(x), -.5, C(x)), .17, .022, 'Lo' + i, (0xe8a020, 0x3a2418), (0, -.5, 0), 5) for x in (-.5, 0, .5, np.pi)]
    fur(b, 'Chest', J('Neck') + V(0, -.02, 0), .20, 34, .28, .05, (0xe83a1c, 0xffd050), 'Neck', down=-.8, y0=-.8)
    def pose(n, t):
        o = {}; T, R = V(0, .05 * S(TAU * t), 0), np.eye(3); [o.update(sway(N, t, .12, 1, .7, ph=j * .5)) for j, (N, P) in enumerate(b.tl.values())]; o.update(flap(t, .5 if n in ('idle', 'run') else .35, 1, .10)); o['Neck'] = rot(x=.05 * S(TAU * t))
        if n == 'run': R = rot(x=.18); o['Neck'] = rot(x=-.1); T = V(0, .08 * S(TAU * t + 1), 0)
        if n in ('attack', 'slash'): p, q = bump(t, 0, .34, .5), bump(t, .36, .55, .95); R = rot(x=-.35 * p + .35 * q, y=(.4 * p - .6 * q) if n == 'slash' else 0); T = V(0, .25 * p - .2 * q, -.2 * p + .4 * q); o['Neck'] = rot(x=-.5 * p + .6 * q); o['Jaw'] = rot(x=.3 * p + .4 * q); o.update(flap(0, 0, 1, .7 * p - .5 * q)); o['UpL'] = o['UpR'] = rot(x=-.9 * q)
        if n == 'slam': p, q = bump(t, .02, .42, .56), bump(t, .5, .62, .95); T = V(0, .55 * p - .55 * q, 0); o.update(flap(0, 0, 1, .9 * p - .8 * q)); R = rot(x=-.2 * p + .2 * q)
        if n == 'raise': p = float(sm(0, .3, t) * (1 - sm(.8, 1, t))); o.update(flap(t, .2, 4, .75 * p)); o['Neck'] = rot(x=-.35 * p); o['Jaw'] = rot(x=.6 * p); R = rot(x=-.25 * p); T = V(0, .2 * p, 0)
        if n == 'hit': p = bump(t, 0, .3, 1); R = rot(x=-.3 * p); T = V(0, .05, -.2) * p
        if n == 'death': l = float(ease(sm(.1, .7, t))); T = V(0, -1.05 * l, 0); R = rot(z=.5 * l, x=.15 * l); o.update(flap(0, 0, 1, -.45 * l + .5 * bump(t, 0, .15, .4))); o['Neck'] = rot(x=.9 * l); o['UpL'] = o['UpR'] = rot(x=1.2 * l)
        return T, R, o, {}
    for n, d, l, f_ in (('idle', 1.6, 1, 10), ('run', .8, 1, 16), ('attack', 1.0, 0, 15), ('hit', .4, 0, 15), ('death', 1.2, 0, 13), ('slam', 1.3, 0, 13), ('raise', 1.6, 0, 12), ('slash', 1.1, 0, 13)): b.clip(n, d, lambda t, n=n: pose(n, t), bool(l), f_)
    b.save()

@make
def hwari():
    b = Beast('hwari', 2.3, tris=8500, res=160, blend=.05); b.k = 1.; y = 1.25; b.bone('Root', None, (0, y, 0)); b.bone('Head', 'Root', (0, y, .38)); b.bone('Jaw', 'Head', (0, y - .12, .62)); b.bone('T0', 'Root', (0, y, -.30)); b.bone('T1', 'T0', (0, y, -.72)); b.bone('T2', 'T1', (0, y, -1.10)); b.bone('T3', 'T2', (0, y, -1.4)); f = lambda p: mix(mix(hx(0xffb020), hx(0xe83a14), sm(-.1, .5, noise(p, 2.6))[:, None]), hx(0xfff0c0), sm(.0, .14, cells(p * V(.6, 1, 1), 7))[:, None] * -.35 + .35) 
    b.ell(V(0, y, .10), V(.34, .48, .70), 'Root', f, .15); b.ell(V(0, y - .02, .50), V(.30, .38, .42), 'Head', f, .15); b.path([V(0, y, -.30), V(0, y, -.72), V(0, y, -1.12)], [.32, .20, .11], ['T0', 'T1'], f, .15); b.ell(V(0, y + .10, .84), V(.15, .10, .14), 'Head', 0xffd890, .05); b.ell(V(0, y - .10, .82), V(.14, .07, .14), 'Jaw', 0xffd890, .03); b.hc, b.hr, b.sk = V(0, y + .05, .55), .3, 0xffb020
    for q in (1, -1):
        b.eye(onto(b, V(.2 * q, y + .15, .62), (1 * q, .2, .4), .02), .075, 'Head', 0xffe860, 0x1a0a04, (q, .1, .5), .8); [b.tube([V(.10 * q, y + .06 - .1 * i, .92) + V(q * (.45 * t), -.1 * t + .22 * S(t * 3) - .2 * i * t, .30 * S(t * 2.6) - .5 * t * t) for t in np.linspace(0, 1.3, 8)], np.linspace(.024, .003, 8), 'Head', 0xffd060, 5) for i in (0, 1)]; b.tube([V(q * .315 * S(a) * 1.0, y + .36 * C(a), .36 - .06 * C(a) ** 2 + .05 * S(a)) for a in np.linspace(.35, 2.6, 9)], .016, 'Head', 0xc8501c, 5)
        fr = 'FnL' if q > 0 else 'FnR'; b.bone(fr, 'Root', (.28 * q, y - .22, .25)); b.sheet(np.array([[V(.28 * q, y - .22, .25 - .10 * u) + V(q * .62 * t, -.12 * t - .28 * t * u, -.12 * t - .45 * u * t) for u in np.linspace(0, 1, 4)] for t in np.linspace(0, 1, 5)])[::q], lambda u, v: mix(hx(0xe84a14), hx(0xffe890), u), fr, lambda I, K: I * .25)
    b.sheet(np.array([[V(0, y + .40 - .10 * abs(z), z), V(0, y + .75 + .12 * S((z + 1) * 3), z - .12), V(0, y + 1.0 + .1 * S((z + 1) * 3), z - .30)] for z in np.linspace(.42, -.62, 9)]), lambda u, v: mix(hx(0xd83010), hx(0xffd860), v) * (1 if int(u * 16) % 2 else .85), lambda I, K: [('Root', 1 - I * .5), ('T0', I * .5)], lambda I, K: K * .3)
    for sgn in (1, -1): b.sheet(np.array([[V(0, y + sgn * (.05 + .62 * t * (.4 + .6 * v) * (1 if sgn > 0 else .85)), -1.05 - .85 * t * (1.05 - .55 * (1 - v))) + V(.05 * S(t * 4 + v * 3), 0, 0) for v in np.linspace(0, 1, 5)] for t in np.linspace(0, 1, 7)]), lambda u, v: mix(hx(0xe03812), hx(0xffeca0), u ** 1.3) * (1 if int(v * 8) % 2 else .88), lambda I, K: [('T2', 1 - I), ('T3', I)], lambda I, K: I * .35)
    b.horn(V(0, y + .38, .62), (0, 1, .1), .22, .05, 'Head', (0xffc040, 0xffffd0), n=5); b.ball(V(0, y + .02, 1.12), .085, 'Jaw', 0xfff0a0, 12)   # 입에 문 만년 내단
    for i in range(14): a = i * 2.4; b.horn(V(S(a) * .30, y + C(a) * .42, -.05 - i * .07), (S(a), C(a) + .3, -1.1), .30, .05, 'Root' if i < 5 else 'T0', (0xff7a1c, 0xffee90), (0, .5, -.4), 5, 4, .5)
    def pose(n, t):
        f_ = 1; a = {'idle': .16, 'run': .30}.get(n, .2); o = {f'T{i}': rot(y=a * S(TAU * t - i * .9)) for i in range(4)}; o['Head'] = rot(y=-.08 * S(TAU * t + .6)); o['FnL'] = rot(z=.35 * S(TAU * t)); o['FnR'] = rot(z=-.35 * S(TAU * t)); T, R = V(0, .05 * S(TAU * t), 0), rot(y=.05 * S(TAU * t)); o['Jaw'] = rot(x=.12 + .1 * S(TAU * t))
        if n in ('attack', 'slash'): p, q = bump(t, 0, .34, .5), bump(t, .36, .55, .95); T = V(0, .15 * p, -.35 * p + .65 * q); R = rot(x=-.35 * p + .3 * q, y=(TAU * float(sm(.35, .85, t)) if n == 'slash' else 0)); o['Jaw'] = rot(x=.5 * q)
        if n == 'slam': p, q = bump(t, .02, .42, .56), bump(t, .5, .62, .95); T = V(0, .7 * p - .55 * q, 0); R = rot(x=-.5 * p + .15 * q)
        if n == 'raise': p = float(sm(0, .3, t) * (1 - sm(.8, 1, t))); T = V(0, .3 * p, 0); R = rot(x=-.9 * p); o['Jaw'] = rot(x=.5 * p)
        if n == 'hit': p = bump(t, 0, .3, 1); R = rot(y=.4 * p, z=.2 * p); T = V(0, 0, -.2 * p)
        if n == 'death': l = float(ease(sm(.1, .7, t))); T = V(0, -(y - .32) * l, 0); R = rot(z=1.45 * l); o = {f'T{i}': rot(y=.3 * (1 - t) * S(TAU * 3 * t)) for i in range(4)}
        return T, R, o, {}
    for n, d, l, f_ in (('idle', 2.0, 1, 9), ('run', .8, 1, 16), ('attack', 1.0, 0, 15), ('hit', .4, 0, 15), ('death', 1.2, 0, 13), ('slam', 1.3, 0, 13), ('raise', 1.6, 0, 12), ('slash', 1.1, 0, 13)): b.clip(n, d, lambda t, n=n: pose(n, t), bool(l), f_)
    b.save()

@make
def inmyeon():
    b = Beast('inmyeon', 1.9, tris=9500, res=160, blend=.04); b.k = 1.; y = .78; b.bone('Root', None, (0, y, 0)); b.bone('Head', 'Root', (0, y + .06, .42)); b.bone('Jaw', 'Head', (0, y - .06, .5)); b.bone('Ab', 'Root', (0, y + .05, -.25)); J = b.J; f = lambda p: mix(hx(0x3a2430), hx(0x18101c), (.5 + .5 * noise(p, 10))[:, None]); ab = lambda p: mix(f(p), hx(0xe0b050), sm(.07, .0, np.abs(np.abs(p[:, 0]) - .12 - .10 * S(p[:, 2] * 7)))[:, None])
    b.ell(V(0, y, .08), V(.32, .22, .38), 'Root', f, .08); b.ell(V(0, y + .28, -.68), V(.50, .46, .62), 'Ab', ab, .06); manface(b, .225, 0xe8dcd0, 0xff2a3a, V(0, y + .12, .52), grin=.66)
    [b.eye(b.hc + V(x, yy, z) * b.hr, .06 * b.hr * 1.5, 'Head', 0xff2a3a, None, (0, 0, 1)) for x, yy, z in ((-.22, .62, .72), (.22, .62, .72), (-.5, .56, .58), (.5, .56, .58))]
    for q in (1, -1): b.horn(b.hc + V(.30 * q, -.80, .75) * b.hr, (.25 * q, -.6, .8), .28, .05, 'Jaw', (0x18101c, 0xd8a050), (-.5 * q, -.5, 0), 7)
    fur(b, 'Head', b.hc + V(0, .06, -.08), .21, 44, .42, .035, (0x100c14, 0x3a2c44), 'Root', down=-.9, y0=-.1); b.lg = []
    for i in range(4):
        for s_, q in (('L', 1), ('R', -1)):
            a = V(.24 * q, y, .28 - .17 * i); an = .55 - .50 * i; d = V(q * C(an), 0, S(an)); k1 = a + d * .52 + V(0, .52, 0); k2 = a + d * 1.02 + V(0, .04, 0); t = V(a[0], .02, a[2]) + d * 1.32; n = f'{i}{s_}'; b.bone('A' + n, 'Root', a); b.bone('B' + n, 'A' + n, k1); b.bone('C' + n, 'B' + n, k2); b.cap(a, k1, .075, .055, 'A' + n, f, .04); b.cap(k1, k2, .055, .042, 'B' + n, 0x4a3040, .03); b.tube([k2, mix(k2, t, .5), t], V(.042, .03, .008), 'C' + n, (0x4a3040, 0xd8a050), 6); b.ball(k1, .066, 'A' + n, 0xe0b050, 7); [b.horn(mix(k1, k2, x), d * .5 + V(0, 1, 0), .11, .014, 'B' + n, (0x18101c, 0x8a6a70), n=3) for x in (.25, .5, .75)]; b.lg.append((n, q, i, (i + (q > 0)) % 2 * .5))
    def pose(n, t):
        T, R, o = V(0, .02 * S(TAU * t), 0), np.eye(3), {}; o['Ab'] = rot(x=.05 * S(TAU * t)); o['Jaw'] = rot(x=.1 + .1 * S(TAU * t)); o['Head'] = rot(y=.15 * S(TAU * t), z=.08 * S(TAU * t + 1))
        L = lambda sw, up: [o.update({'A' + m: rot(y=q * sw(i, p, q), z=q * up(i, p, q)), 'B' + m: rot(z=-q * up(i, p, q) * .6)}) for m, q, i, p in b.lg]
        if n == 'run': L(lambda i, p, q: .30 * S(TAU * (t + p)) * (1), lambda i, p, q: .28 * max(0, C(TAU * (t + p)))); T = V(0, .03 * abs(S(TAU * t)), 0)
        else: L(lambda i, p, q: 0, lambda i, p, q: .02 * S(TAU * t + i))
        if n in ('attack', 'slash'): p_, r_ = bump(t, 0, .34, .5), bump(t, .36, .55, .95); T = V(0, .15 * p_, -.2 * p_ + .45 * r_); R = rot(x=-.35 * p_ + .2 * r_); L(lambda i, p, q: 0, lambda i, p, q: (.8 * p_ - .3 * r_) if i == 0 else 0); o['Jaw'] = rot(x=.3 * p_ + .7 * r_)
        if n == 'slam': p_, r_ = bump(t, .02, .42, .56), bump(t, .5, .62, .95); T = V(0, .8 * p_ - .25 * r_, 0); L(lambda i, p, q: 0, lambda i, p, q: -.5 * p_ + .35 * r_)
        if n == 'raise': p_ = float(sm(0, .3, t) * (1 - sm(.8, 1, t))); R = rot(x=-.5 * p_); T = V(0, .15 * p_, 0); o['Ab'] = rot(x=.9 * p_); L(lambda i, p, q: 0, lambda i, p, q: (.9 if i < 2 else 0) * p_); o['Jaw'] = rot(x=.8 * p_)
        if n == 'hit': p_ = bump(t, 0, .3, 1); T = V(0, .05, -.2) * p_; R = rot(x=-.15 * p_)
        if n == 'death': l = float(ease(sm(.1, .7, t))); T = V(0, (.1 - .45) * l + .4 * bump(t, .0, .25, .6), 0); R = rot(z=np.pi * l); L(lambda i, p, q: 0, lambda i, p, q: 1.1 * l)
        return T, R, o, {}
    for n, d, l, f_ in (('idle', 2.0, 1, 8), ('run', .5, 1, 20), ('attack', .95, 0, 15), ('hit', .4, 0, 15), ('death', 1.1, 0, 14), ('slam', 1.3, 0, 13), ('raise', 1.6, 0, 12), ('slash', 1.1, 0, 13)): b.clip(n, d, lambda t, n=n: pose(n, t), bool(l), f_)
    b.save()

@make
def slime():
    b = Beast('slime', 1.1, tris=1700, res=60, blend=.16); b.k = 1.; b.bone('Root', None, (0, 0, 0)); b.bone('Mid', 'Root', (0, .35, 0)); b.bone('Top', 'Mid', (0, .72, 0)); f = lambda p: mix(mix(hx(0x1c8a5a), hx(0x5ae88a), sm(.0, .6, p[:, 1])[:, None]), hx(0xd0ffd8), sm(.72, .95, p[:, 1])[:, None]); b.ell(V(0, .22, 0), V(.62, .26, .60), 'Root', f, .15); b.ell(V(0, .45, 0), V(.50, .42, .48), 'Mid', f, .15); b.ell(V(0, .80, 0), V(.24, .22, .23), 'Top', f, .2); b.ell(V(.02, .98, -.02), V(.10, .13, .10), 'Top', f, .12); b.hr = .3
    [b.ell(V(S(a) * .56, .09, C(a) * .55), V(.17, .10, .17), 'Root', f, .08) for a in np.arange(7) * .9]
    for q in (1, -1): p = onto(b, V(.17 * q, .50, .3), (.2 * q, 0, 1), .01); b.ball(p, V(.075, .11, .04), 'Mid', 0x0c2a1c, 10); b.ball(p + V(-.02, .045, .035), .024, 'Mid', 0xffffff, 6)
    b.tube([onto(b, V(x * .12, .33 + .05 * x * x, .3), (0, 0, 1), -.005) for x in np.linspace(-1, 1, 7)], V(.004, .018, .028, .032, .028, .018, .004), 'Mid', 0x0c2a1c, 5); [b.ball(V(S(i * 2.3) * .36, .25 + .1 * (i % 4), C(i * 2.3) * .34) * V(1.25, 1, 1.25), .04 + .012 * (i % 3), 'Mid' if i % 2 else 'Root', 0xc8ffd8, 7) for i in range(7)]
    def pose(sx, sy, lean=0., up=0., z=0.):   # 눌리고 늘어나는 몸
        o = {}; A = np.diag([sx, sy, sx]); G = np.diag([1 / sx, 1 / sy, 1 / sx]); W = {'Root': (A, V(0, up, z)), 'Mid': (rot(x=lean * .6) @ A, V(0, up + .35 * sy, z + .12 * lean)), 'Top': (rot(x=lean * 1.3) @ A, V(0, up + .72 * sy, z + .36 * lean))}; return V(0, 0, 0), np.eye(3), o, W
    b.clip('idle', 1.4, lambda t: pose(1 + .05 * S(TAU * t), 1 - .07 * S(TAU * t), .06 * S(TAU * t + 1)), True, 10); b.clip('run', .7, lambda t: (lambda u, q: pose(1 - .16 * u + .28 * q, 1 + .22 * u - .34 * q, .25 * u, .42 * u))(max(0, S(TAU * t)), max(0, -S(TAU * t)) ** 2), True, 18); b.clip('attack', .9, lambda t: (lambda p, q: pose(1 + .35 * p - .18 * q, 1 - .42 * p + .30 * q, -.3 * p + .9 * q, .35 * q, .45 * q))(bump(t, 0, .32, .48), bump(t, .36, .55, .9))); b.clip('hit', .4, lambda t: (lambda p: pose(1 - .2 * p, 1 + .1 * p, -.7 * p))(bump(t, 0, .3, 1))); b.clip('death', .9, lambda t: (lambda l: pose(1 + 1.0 * l, 1 - .9 * l))(float(ease(sm(0, .7, t))))); b.save()

@make
def mimic():
    b = Beast('mimic', 1.5, tris=3000, res=70, blend=.02); b.k = 1.; b.bone('Root', None, (0, .16, 0)); b.bone('Lid', 'Root', (0, .62, -.34)); b.bone('Tg0', 'Root', (0, .50, .05)); b.bone('Tg1', 'Tg0', (0, .58, .35)); b.bone('Tg2', 'Tg1', (0, .46, .68)); wood = lambda p: mix(hx(0x7a4a24), hx(0x4a2a14), sm(-.1, .5, noise(p * V(.4, 6, 3), 3))[:, None]); gold = 0xd8a840; s = V(.58, .23, .36)
    b.box(V(0, .38, 0), s, 'Root', wood, .005, .03); n = 11; P = []
    for i in range(n): a = np.pi * i / (n - 1); P.append([V(x, .62 + .30 * S(a), -C(a) * .36) for x in np.linspace(-.58, .58, 5)])
    P = np.array(P); b.sheet(P[:, ::-1], lambda x, y: mix(hx(0x7a4a24), hx(0x4a2a14), .5 + .5 * S(x * 40)), 'Lid'); [b.mesh(np.vstack([[V(q * .58, .62, 0)], P[:, 0 if q < 0 else -1]]), np.array([[0, i + 1, i + 2] if q > 0 else [0, i + 2, i + 1] for i in range(n - 1)]), 0x5a3418, 'Lid', two=True) for q in (1, -1)]
    for x in (-.50, 0, .50): b.tube([V(x, .62 + .31 * S(a), -C(a) * .37) for a in np.linspace(0, np.pi, 11)], .038, 'Lid', gold, 5, flat=.6); b.tube([V(x, .17, .37), V(x, .60, .37)], .038, 'Root', gold, 5, flat=.6)
    b.box(V(0, .61, .355), V(.60, .028, .03), 'Root', gold, .003, .01); b.box(V(0, .61, -.35), V(.60, .028, .03), 'Root', gold, .003, .01); b.ball(V(0, .615, 0), V(.54, .05, .32), 'Root', 0x3a0a14, 12); b.ball(V(0, .66, 0), V(.52, .22, .31), 'Lid', 0x5a1020, 12)
    for i in range(9): x = (i / 8 - .5) * 1.06; b.horn(V(x, .60, .33), (0, 1, .1), .17 if i % 2 else .24, .045, 'Root', (0xd8c890, 0xfff8e0), n=4); b.horn(V(x + .05, .64, .33), (0, -1, .1), .15 if i % 2 else .22, .045, 'Lid', (0xd8c890, 0xfff8e0), n=4)
    b.path([V(0, .50, .05), V(0, .60, .35), V(0, .46, .68), V(.05, .22, .92)], [.13, .12, .10, .05], ['Tg0', 'Tg1', 'Tg2'], 0xd0386a, .05); [b.eye(V(.22 * q, .76, .20), .095, 'Lid', 0xffe040, 0x2a0a04, (.1 * q, .1, 1), .4) for q in (1, -1)]
    for i, (x, z) in enumerate(((.46, .28), (-.46, .28), (.46, -.28), (-.46, -.28))): b.ell(V(x, .10, z), V(.12, .11, .14), 'Root', 0x8a5a3a, .04); b.claws(V(x, .05, z + .12), (0, -.2, 1), 'Root', 3, .10, .025, .06)
    [b.ball(V(S(i * 2.4) * .4, .66, C(i * 2.4) * .22), V(.05, .02, .05), 'Root', 0xffd860, 8) for i in range(10)]
    def pose(op, tg=0., y=0., z=0., rx=0., wag=0.): return V(0, y, z), rot(x=rx), {'Lid': rot(x=-op), 'Tg0': rot(x=-.25 * tg, y=wag), 'Tg1': rot(x=.3 - .45 * tg, y=wag), 'Tg2': rot(x=.3 - .5 * tg, y=wag * 1.4)}, {}
    b.clip('idle', 1.8, lambda t: pose(.38 + .12 * S(TAU * t), 0, wag=.22 * S(TAU * t)), True, 10); b.clip('run', .6, lambda t: pose(.45 + .35 * S(TAU * t + 2), .4, .32 * abs(S(np.pi * t)), 0, -.15 * C(TAU * t), .2 * S(TAU * t)), True, 18); b.clip('attack', .95, lambda t: (lambda p, q: pose(.4 + 1.0 * p - .38 * q, 1.2 * q, .15 * p + .1 * q, -.2 * p + .5 * q, -.25 * p + .3 * q))(bump(t, 0, .34, .5), bump(t, .40, .56, .95))); b.clip('hit', .4, lambda t: (lambda p: pose(.4 + .5 * p, 0, .05 * p, -.15 * p, -.3 * p))(bump(t, 0, .3, 1))); b.clip('death', 1.0, lambda t: (lambda l: pose(.4 + 1.5 * l, 0, .3 * bump(t, 0, .2, .45) - .06 * l, 0, 0))(float(ease(sm(.2, .8, t))))); b.save()
