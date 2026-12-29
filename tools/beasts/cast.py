"""괴물과 신의 생김새. `python3 cast.py 이름...` 으로 굽는다 (이름이 없으면 모두)."""
import sys
from kinds import *
MAKE = {}
def make(f): MAKE[f.__name__] = f; return f
BONEC = (0x8a7a60, 0xf0e6cc)
skin = lambda c, f=9, a=.10, d=None: (lambda p: hx(c) * (1 + a * noise(p, f)[:, None]) if d is None else mix(hx(c), hx(d), (.5 + .5 * noise(p, f))[:, None]))

# ── 던전의 무리
@make
def goblin():
    b = human('goblin', 1.25, leg=.86, arm=1.15, wide=1.05, lean=.28, attack='chop'); g = skin(0x6fa03c, d=0x8aba4e); s = b.k
    flesh(b, g, 0xb4c070, chest=.15, waist=.13, pelvis=.13, uarm=.045, larm=.045, thigh=.075, shin=.05, hand=.07, foot=1.35, fat=.06, claw=(0x3a3020, 0xc8b890)); skull(b, g, .165, muzzle=.25, mr=.05, jaw=.9, brow=.035, wide=1.0, tall=.92); nose(b, .20, .75, -.25, .85, 0x86a848)
    ears(b, 2.0, .42, (1, .30, -.25), (.8, .05, 0), 0x6fa03c, 0xd88a78); eyes(b, .38, .02, .78, .23, 0xffe23a, slit=.3); fangs(b, -.80, .86, 6, .46, .26, down=-1)
    skirt(b, 1.02, .66, .15, .21, 0x6a4a2a, 0x3e2a18, .06); belt(b, 1.02, .16, .05, 0x3a2618, 0xb08a3a); pads(b, .075, 0x5a4026, 0x7a5a34); cuffs(b, 0x5a4026, .055, 0x8a6a3a); weapon(b, 'jag', c=0xa8a89a); act(b).save()

@make
def goblin_elder():
    b = human('goblin_elder', 1.4, leg=.82, arm=1.15, lean=.30, attack='cast', idle='idle', boss=1, tris=7000, res=120); g = skin(0x5c8a4a, d=0x86a868)
    flesh(b, g, 0xa8b484, chest=.14, waist=.13, uarm=.04, larm=.04, hand=.065, foot=1.3, fat=.05, musc=.8, claw=(0x3a3020, 0xc8b890)); skull(b, g, .17, muzzle=.2, mr=.045, jaw=.85, brow=.045, wide=.98); nose(b, .20, 1.0, -.35, .85, 0x7a9a50)
    ears(b, 2.1, .40, (1, .12, -.3), (.8, 0, 0), 0x5c8a4a, 0xc88a78); eyes(b, .38, .02, .80, .2, 0xff9a2a, slit=.4); robe(b, 0x6a2c3a, 0x3a1826, trim=0xc09a4a, r=(.17, .16, .2, .3), jag=.05, sleeve=.10); belt(b, 1.02, .17, .06, 0x2a1a14, 0xe0b050)
    for i in range(9): a = (i / 8 - .5) * 2.6; b.horn(b.hc + V(S(a) * .95, .55, C(a) * .55) * b.hr, (S(a) * .8, 1.3, .1), .16 + .06 * C(a), .016, 'Head', [(0xc03028, 0xffb040), (0x2a7a8a, 0x9ae0d0), (0xe0d0b0, 0xffffff)][i % 3], n=5, flat=.4)
    b.tube([b.hc + V(q * .05, -1.0 - t * 1.6, .75 - t * .15) * b.hr for q, t in [(0, x) for x in np.linspace(0, 1, 6)]], V(.06, .055, .045, .03, .02, .002), 'Head', 0xd8d4c4, 8, .5)
    for i in range(7): a = (i / 6 - .5) * 2.4; b.ball(b.J('Chest') + V(S(a) * .13, .02 - C(a) * .09, .14) * b.k, .024, 'Chest', [0xf0e6cc, 0xc04030][i % 2], 6)
    weapon(b, 'staff', c=0x8aff5a, L=1.05); act(b).save()

@make
def kobold():
    b = human('kobold', 1.35, leg=.92, arm=1.05, lean=.30, attack='stab'); g = lambda p: mix(hx(0xb05a30), hx(0x7a3420), sm(.1, .5, cells(p, 26))[:, None]); tail(b, 6, L=.9, d=(0, -.45, -1), curl=(0, .5, 0), r=(.07, .012), c=g); b.ext = lambda c, t: sway(b.tl['Tail'][0], t, .25)
    flesh(b, g, 0xe0b070, chest=.13, waist=.11, pelvis=.12, uarm=.04, larm=.038, thigh=.075, shin=.045, hand=.055, foot=1.25, claw=(0x3a2a20, 0xe0d0b0)); skull(b, g, .125, muzzle=1.05, mr=.045, jaw=.75, brow=.028, drop=.05, wide=.85, tall=.9); horns(b, (.35, .55, -1), 1.3, .2, (.45, .7, -.2), (0, .5, 0)); eyes(b, .62, .12, .62, .22, 0xffd23a, look=(.8, .1, .6), slit=.28); fangs(b, -.62, 1.35, 6, .32, .22)
    for i in range(5): b.horn(b.hc + V(0, .95 - i * .28, -.35 - i * .22) * b.hr, (0, .7, -.8), .06, .014, 'Head', (0x5a2418, 0xe09050), n=4)
    skirt(b, 1.0, .68, .14, .19, 0x3e4a5a, 0x28303c, .05); belt(b, 1.0, .15, .05, 0x5a4026, 0xc0a050); pads(b, .06, 0x707a84, 0x4a5058); weapon(b, 'spear', L=.95); shield(b, .19, 0x6a4a2c, 0x808890); act(b).save()

@make
def kobold_elder():
    b = human('kobold_elder', 1.6, leg=.92, arm=1.08, lean=.26, attack='slam', boss=1, tris=8000, res=130); g = lambda p: mix(hx(0x9a3a34), hx(0x5a1c24), sm(.1, .5, cells(p, 24))[:, None]); tail(b, 7, L=1.0, d=(0, -.45, -1), curl=(0, .5, 0), r=(.08, .012), c=g); wings(b, .55, at=(.06, .05, -.09), c=0x8a3a2a, bone=0x4a1c20, tip=0xd87a3a); b.ext = lambda c, t: {**sway(b.tl['Tail'][0], t, .25), **flap(t, .18, 2 if c == 'run' else 1, .1)}
    flesh(b, g, 0xe0a870, chest=.145, waist=.12, uarm=.045, larm=.042, thigh=.08, shin=.05, hand=.058, foot=1.25, claw=(0x3a2a20, 0xe0d0b0)); skull(b, g, .13, muzzle=1.1, mr=.05, jaw=.8, brow=.03, drop=.05, tall=.9); horns(b, (.45, .8, -.9), 2.0, .24, (.45, .7, -.2), (0, .5, .3)); horns(b, (.9, .1, -.5), .8, .15, (.75, .1, -.1), (0, .3, 0)); eyes(b, .62, .12, .62, .22, 0x5affd0, look=(.8, .1, .6), slit=.25); fangs(b, -.62, 1.4, 6, .34, .22)
    skirt(b, 1.0, .5, .15, .23, 0x4a2a6a, 0x2a1840, .04, trim=0xe0b050); belt(b, 1.0, .16, .06, 0xc09040, 0x50e0c0); pads(b, .08, 0xc09040, 0x7a5a2a, 3); cuffs(b, 0xc09040, .05, 0x7a5a2a); weapon(b, 'staff', c=0xff7a3a, L=1.1); act(b).save()

@make
def orc():
    b = human('orc', 1.95, leg=.88, arm=1.12, wide=1.28, hip=1.1, lean=.12, attack='chop'); g = skin(0x5f7f3e, 7, d=0x768f4e); flesh(b, g, 0x8a9a60, chest=.215, waist=.165, pelvis=.165, uarm=.078, larm=.068, thigh=.108, shin=.075, hand=.075, foot=1.25, fat=.06, neck=.085, musc=1.35)
    skull(b, g, .125, muzzle=.12, mr=.06, jaw=1.15, brow=.034, wide=.95, tall=.95); nose(b, .2, .1, -.25, .95, 0x587238); tusks(b, (.36, -.78, .82), (.2, 1, .25), .62, .13); eyes(b, .36, .08, .84, .13, 0xffb02a, slit=.5); ears(b, .85, .3, (1, .4, -.3), (.9, .1, -.1), 0x5f7f3e, 0xb88070)
    b.sheet(np.array([[b.hc + V(x * .16, .85 + .55 * y * S(np.pi * (t * .9 + .1)) - max(0, t - .5) * 1.3, .55 - t * 1.7) * b.hr for x, y in ((-1, 0), (0, 1), (1, 0))] for t in np.linspace(0, 1, 8)]), 0x1c1a18, 'Head', two=True)
    skirt(b, 1.0, .58, .19, .27, 0x5a3a24, 0x2e1c12, .07); belt(b, 1.0, .2, .08, 0x3a2418, 0xb0b4b8); pads(b, .115, 0x5a5e64, 0x8a6a3a, 3); cuffs(b, 0x4a3424, .078, 0x8a8e94, legr=.085); weapon(b, 'axe', c=0xb0b8c0, L=1.15); act(b).save()

@make
def orc_elder():
    b = human('orc_elder', 2.2, leg=.88, arm=1.1, wide=1.32, hip=1.1, lean=.10, attack='slam', boss=1, tris=9000, res=130); g = skin(0x6a5a4a, 7, d=0x7e8058); flesh(b, g, 0x9a9070, chest=.225, waist=.18, pelvis=.17, uarm=.08, larm=.07, thigh=.11, shin=.078, hand=.078, foot=1.2, fat=.08, neck=.09, musc=1.4)
    skull(b, g, .125, muzzle=.12, mr=.06, jaw=1.15, brow=.036, wide=.95, tall=.95); nose(b, .2, .1, -.25, .95); tusks(b, (.36, -.78, .82), (.3, 1, .3), .95, .15); eyes(b, .36, .08, .84, .13, 0xff4a2a, slit=.5); ears(b, .85, .3, (1, .2, -.3), (.9, .1, -.1), 0x6a5a4a, 0xb88070)
    b.ell(b.hc + V(0, .55, -.35) * b.hr, V(1.05, .75, 1.0) * b.hr, 'Head', 0x5a4a3c, .02); horns(b, (1, .5, -.1), 2.0, .28, (.75, .6, -.2), (-.3, .8, .2)); 
    for q in (1, -1): b.tube([b.hc + V(q * .75, -.5 - t * 2.4, .3 + .3 * t) * b.hr for t in np.linspace(0, 1, 6)], V(.045, .05, .045, .04, .05, .004), 'Head', 0xd0ccc0, 7, .4)
    skirt(b, 1.0, .35, .2, .32, 0x7a2a20, 0x3a1410, .05, trim=0xd0a040); belt(b, 1.0, .21, .1, 0x3a2418, 0xd8a840); cape(b, 1.25, .26, .5, 0x4a3a2c, 0x2a1e16, z=-.18, tatter=.12); pads(b, .13, 0x4a4e54, 0xc09040, 4); cuffs(b, 0x5a4030, .08, 0xc09040, legr=.088); weapon(b, 'axe2', c=0xc8b070, L=1.2); act(b).save()

@make
def fenrir():
    b = quad('fenrir', 2.4, 2.3, .26, 1.25, (0, .42, .42), (0, .1, .2), gait='gallop', tailn=6, tailL=1.35, taild=(0, .05, -1), tailcurl=(0, -.35, 0), knee=(-.10, .16), tris=11000, res=150, blend=.06); f = lambda p: mix(mix(hx(0x2e3646), hx(0x8fa2b8), sm(1.15, .75, p[:, 1])[:, None]), hx(0x161a26), (.5 + .5 * noise(p * V(1, 1, .35), 11))[:, None] * .5); J = b.J
    wolfbody(b, f, 1.25); wolfhead(b, 0x39445a, 0x9db0c6, .26, 0x6ae4ff); fur(b, 'Neck', b.J('Neck') + V(0, .02, .05), .30, 46, .42, .06, (0x1c2230, 0x6a7c96), 'Chest'); chainlink(b, b.J('Neck') + V(0, .05, .12), .30, 'Neck'); gaitclips(b, 1, .6, .55, .2); b.save()

def fur(b, w, o, r, n, L, t, c, w2=None, down=-.5, y0=-.8, y1=1., squash=1.):
    """갈기: 공 겉을 덮는 납작한 털 다발"""
    for i in range(n): y = mix(y0, y1, (i + .5) / n); a = i * 2.39996; q = np.sqrt(max(0, 1 - y * y * .8)); d = V(S(a) * q, y, C(a) * q * squash); b.horn(o + d * r * .8, d + V(0, .1, -.9), L * (.8 + .4 * S(i * 7.7) ** 2), t, w if i % 3 or not w2 else w2, c, (0, down, 0), 5, 4, .45)

def chainlink(b, o, r, w, c=0x8a92a0, n=14, th=.022, tilt=.5):
    for i in range(n): a = i * TAU / n; p = o + V(S(a) * r, C(a) * r * tilt, C(a) * r * .8); d = unit(V(C(a), -S(a) * tilt, -S(a) * .8)); u = V(0, 1, 0) if i % 2 else unit(np.cross(d, V(0, 1, 0))); b.tube([p + (d * C(t) * 1.7 + u * S(t)) * th * 2 for t in np.linspace(0, TAU, 9)], th * .55, w, c, 4, cap=False)

def wolfbody(b, f, s, fluff=1., fur=None):
    J, w = b.J, s / 1.25; B, M, C_, N, H = J('Back'), J('Mid'), J('Chest'), J('Neck'), J('Head')
    b.ell(mix(B, M, .15), V(.24, .27, .36) * s * .85, 'Back', f, .2 * w); b.cap(mix(B, M, .25), mix(M, C_, .3), .235 * s, .23 * s, 'Mid', f, .2 * w); b.ell(C_ + V(0, -.02, 0) * s, V(.27, .37, .40) * s * .85, 'Chest', f, .2 * w); b.cap(N + V(0, 0, -.1) * s, H + V(0, -.02, -.04) * s, .24 * s, .15 * s, 'Neck', f, .15 * w); b.ell(mix(C_, N, .7) + V(0, -.12, .05) * s, V(.19, .25, .2) * s, [('Neck', .4), ('Chest', .6)], f, .15 * w)
    for n, par, a, k, t, kn in b.legs:
        fr = n[0] == 'F'; b.ell(mix(a, k, .15), V(.10, .24, .16 if fr else .20) * s, 'Up' + n, f, .1 * w); b.cap(a, k, .10 * s, .065 * s, 'Up' + n, f, .08 * w); b.cap(k, t, .062 * s, .045 * s, 'Lo' + n, f, .05 * w); b.ell(t + V(0, -.01, .05) * s, V(.062, .045, .095) * s, 'Ft' + n, f, .03 * w); b.claws(t + V(0, -.02, .13) * s, (0, -.2, 1), 'Ft' + n, 4, .06 * s, .014 * s, .028 * s)
    if 'Tail' in getattr(b, 'tl', {}): N_, P = b.tl['Tail']; m = len(P); b.path(P, [(.05 + .10 * S(np.pi * (i / (m - 1)) ** .8) * fluff) * s for i in range(m)], N_, f, .06 * w)

def wolfhead(b, c, muz, r, eye, jaw=1, horn=None):
    b.k = r / .105 ; k = b.k; skull(b, c, .105, muzzle=1.3, mr=.034, jaw=0, brow=.034, up=.01, wide=.92, tall=.92, k=.03, snout=muz); o, R = b.hc, b.hr
    j = 'Jaw' if 'Jaw' in b.bones else 'Head'; b.cap(o + V(0, -.70, .3) * R, o + V(0, -.78, 1.45) * R, .27 * R, .20 * R, j, muz, .02 * k); b.ball(o + V(0, -.18, 1.98) * R, V(.18, .13, .13) * R, 'Head', 0x101014); eyes(b, .44, .14, .74, .115, eye, look=(.5, .1, .8), slit=.35); ears(b, 1.15, .42, (.35, 1, -.15), (.52, .70, -.1), c, 0x6a5058, curl=(.1, 0, 0))
    for q in (1, -1):
        for i in range(5): b.horn(o + V(q * (.30 - .02 * i), -.50, .75 + i * .23) * R, (0, -1, 0), (.42 if i == 4 else .22) * R, .06 * R, 'Head', (0xe8dcc0, 0xffffff), n=3); b.horn(o + V(q * (.24 - .02 * i), -.62, .72 + i * .22) * R, (0, 1, 0), (.34 if i == 4 else .18) * R, .05 * R, j, (0xe8dcc0, 0xffffff), n=3)


# ── 사람 꼴의 괴물들
@make
def lizardman():
    b = human('lizardman', 1.85, leg=.92, arm=1.02, wide=1.12, lean=.24, attack='stab'); g = lambda p: mix(hx(0x4f7a58), hx(0x24402f), sm(.12, .5, cells(p, 20))[:, None]); tail(b, 7, L=1.15, d=(0, -.5, -1), curl=(0, .55, 0), r=(.115, .015), c=g); b.ext = lambda c, t: sway(b.tl['Tail'][0], t, .22)
    flesh(b, g, 0xc8c890, chest=.18, waist=.14, pelvis=.15, uarm=.06, larm=.055, thigh=.1, shin=.065, hand=.066, foot=1.35, neck=.075, musc=1.2, claw=(0x2a2a20, 0xe0d8b0)); skull(b, g, .125, muzzle=1.35, mr=.055, jaw=.85, brow=.03, drop=.04, wide=.9, tall=.85, snout=0x6f9a68); eyes(b, .66, .22, .5, .2, 0xffc02a, look=(.85, .1, .5), slit=.22); fangs(b, -.66, 1.6, 8, .4, .24)
    P = [b.hc + V(0, .8, -.2) * b.hr, b.hc + V(0, .3, -.95) * b.hr, b.J('Neck') + V(0, .02, -.1) * b.k, b.J('Chest') + V(0, -.02, -.15) * b.k]
    b.sheet(np.array([[p, p + V(0, .5, -.9) * h * b.k + V(0, 0, -.0)] for p, h in zip([mix(P[int(t)], P[min(3, int(t) + 1)], t % 1) for t in np.linspace(0, 3, 13)], [.05 + .13 * (i % 2 == 0) for i in range(13)])]), lambda x, y: mix(hx(0x2a5a40), hx(0xe07a3a), y), 'Neck')
    skirt(b, 1.0, .60, .175, .25, 0x7a5a34, 0x3e2c1a, .06); belt(b, 1.0, .185, .06, 0x3a2a1c, 0x60c0b0); pads(b, .085, 0xb8a888, 0x7a5a34); cuffs(b, 0x5a4630, .062, 0xb8a888, legs=0); weapon(b, 'trident', L=1.0); shield(b, .24, 0x4a6a5a, 0xc8b890, 0x60c0b0); act(b).save()

@make
def golem():
    b = human('golem', 2.6, leg=.72, arm=1.18, tor=1.1, wide=1.6, hip=1.35, lean=.12, attack='slam', boss=1, tris=5200, res=110, idle='guard'); s, J = b.k, b.J; b.flat = .85; r = lambda p: mix(hx(0x8a857a), hx(0x5e5a54), (.5 + .5 * noise(p, 5))[:, None]) * (1 - .25 * sm(.2, .8, noise(p, 9))[:, None]); m = lambda p: mix(r(p), hx(0x5a7a3a), sm(.1, .5, noise(p, 3, 4) + .6 * sm(1.6, 2.4, p[:, 1]))[:, None])
    b.box(J('Hips') + V(0, .02, 0) * s, V(.2, .11, .15) * s, 'Hips', r, .02, .05); b.box(J('Torso') + V(0, .0, 0) * s, V(.17, .1, .14) * s, 'Torso', r, .02, .05, rot(y=.3)); b.box(J('Chest') + V(0, .02, -.01) * s, V(.30, .19, .20) * s, 'Chest', m, .02, .07, rot(x=.1)); b.box(J('Head') + V(0, .04, .06) * s, V(.105, .11, .11) * s, 'Head', m, .02, .04)
    for i, q in (('L', 1), ('R', -1)):
        ua, la, ha = J('UpperArm' + i), J('LowerArm' + i), J('Hand' + i); b.box(ua + V(.03 * q, .05, 0) * s, V(.13, .13, .14) * s, 'UpperArm' + i, m, .02, .05, rot(z=.4 * q)); b.box(mix(ua, la, .65), V(.08, .075, .08) * s, 'UpperArm' + i, r, .02, .03, rot(x=.4)); b.box(mix(la, ha, .5), V(.14, .115, .125) * s, 'LowerArm' + i, m, .02, .05, rot(x=.2)); b.box(ha + V(.06 * q, -.02, 0) * s, V(.10, .11, .12) * s, 'Hand' + i, r, .02, .04, rot(y=.3))
        ul, ll, ft = J('UpperLeg' + i), J('LowerLeg' + i), J('Foot' + i); b.box(mix(ul, ll, .45), V(.10, .15, .11) * s, 'UpperLeg' + i, r, .02, .04, rot(y=.3)); b.box(mix(ll, ft, .45), V(.115, .15, .12) * s, 'LowerLeg' + i, m, .02, .04); b.box(ft + V(0, .0, .04) * s, V(.12, .055, .17) * s, 'Foot' + i, r, .01, .03)
        b.ball(J('Head') + V(.045 * q, .06, .165) * s, V(.024, .014, .014) * s, 'Head', 0x7afff0)
    b.ball(J('Chest') + V(0, .03, .19) * s, V(.06, .06, .035) * s, 'Chest', 0x7afff0, 6); b.rough = lambda p: .025 * sm(.10, 0, cells(p, 3.2 / s)) + .012 * noise(p, 8); 
    for a in range(5): b.tube([J('Chest') + V(S(a * TAU / 5) * .07, .03 + C(a * TAU / 5) * .07, .195) * s, J('Chest') + V(S(a * TAU / 5) * .14, .03 + C(a * TAU / 5) * .14, .19) * s], .008 * s, 'Chest', 0x4ad8d0, 4)
    act(b).save()

@make
def troll():
    b = human('troll', 2.7, leg=.78, arm=1.3, wide=1.35, hip=1.15, lean=.42, attack='slam', boss=1, tris=7500, res=130); g = skin(0x4f7480, 5, d=0x6f9088); flesh(b, g, 0x9ab0a0, chest=.21, waist=.18, pelvis=.17, uarm=.075, larm=.075, thigh=.11, shin=.08, hand=.09, foot=1.5, fat=.14, neck=.09, musc=1.2, claw=(0x2a2a28, 0xb8b090))
    skull(b, g, .115, muzzle=.25, mr=.07, jaw=1.25, brow=.04, wide=.95, tall=.88, drop=.05); nose(b, .30, .9, -.35, .9, 0x5f8088); eyes(b, .38, .12, .80, .11, 0xffe070, slit=.6); ears(b, 1.2, .4, (1, -.05, -.3), (.9, .0, -.1), 0x4f7480, 0xa08078); tusks(b, (.34, -.95, .92), (.2, 1, .1), .7, .14)
    for i in range(16): a = i * 2.4; r = .6 * np.sqrt(i / 16); b.horn(b.hc + V(S(a) * r, .82 - .3 * r, C(a) * r - .2) * b.hr, (S(a) * .8, 1.2, C(a) * .5 - .8), .15 * b.k, .014 * b.k, 'Head', (0x2a3a28, 0x5a6a3a), (0, -.9, 0), 5, 4)
    b.rough = lambda p: .016 * np.clip(noise(p, 7), .25, 1); skirt(b, 1.0, .55, .23, .30, 0x5a4a34, 0x2e2418, .09, e=1.0); belt(b, 1.01, .24, .05, 0x3a2c1c, 0xd8d0b8, e=1.0); weapon(b, 'club', L=1.15); act(b).save()

@make
def gargoyle():
    b = human('gargoyle', 1.95, leg=.88, arm=1.1, wide=1.15, lean=.30, attack='sliceD', tris=4200); st = lambda p: mix(hx(0x7a7e86), hx(0x4a4e58), (.5 + .5 * noise(p, 8))[:, None]) * (1 - .35 * sm(.09, 0, cells(p, 6))[:, None]); tail(b, 6, L=1.0, d=(0, -.4, -1), curl=(0, .6, 0), r=(.05, .012), c=st); wings(b, 1.15, c=0x5a5e6a, bone=0x3e424c, tip=0x7a7e8a, rise=.6); b.ext = lambda c, t: {**sway(b.tl['Tail'][0], t, .2), **flap(t, .35, 1, .15, fold=.35)}
    flesh(b, st, chest=.185, waist=.13, uarm=.06, larm=.055, thigh=.09, shin=.06, hand=.075, foot=1.3, musc=1.3, neck=.065, claw=(0x2a2c32, 0xb0b4bc)); skull(b, st, .115, muzzle=.45, mr=.055, jaw=1.0, brow=.036, wide=.95, tall=.9); horns(b, (.6, .9, -.2), 1.7, .24, (.5, .7, 0), (.2, 0, -.7), (0x3a3e48, 0x9a9ea8)); ears(b, 1.0, .35, (1, .35, -.3), (.85, .1, -.1), 0x6a6e78, 0x4a4e58); eyes(b, .38, .08, .84, .16, 0xff6a2a, None); fangs(b, -.7, 1.0, 6, .4, .3); skirt(b, .99, .62, .155, .2, 0x4a4e58, 0x3a3e48, .03); act(b).save()

@make
def werewolf():
    b = human('werewolf', 2.25, leg=.92, arm=1.2, wide=1.2, lean=.42, attack='sliceD', boss=1, tris=9000, res=140); f = lambda p: mix(hx(0x4a3e3a), hx(0x1e1a1c), (.5 + .5 * noise(p * V(1, .4, 1), 14))[:, None]); tail(b, 5, L=.7, d=(0, -.5, -1), curl=(0, .1, 0), r=(.05, .03), c=f); b.ext = lambda c, t: sway(b.tl['Tail'][0], t, .2)
    flesh(b, f, 0x8a7868, chest=.20, waist=.13, pelvis=.14, uarm=.066, larm=.062, thigh=.10, shin=.058, hand=.08, foot=1.45, neck=.09, musc=1.35, claw=(0x1a1a1a, 0xd8d0c0)); k = b.k; n, h = b.J('Neck'), b.J('Head'); b.ell(n + V(0, .02, -.03) * k, V(.14, .13, .13) * k, [('Neck', .5), ('Chest', .5)], f, .06)
    b.rough = lambda p: -.014 * np.clip(noise(p * V(1, .35, 1), 22), 0, 1); wolfhead(b, 0x463a36, 0x8a7a6c, .118 * k, 0xffd02a); b.k = k
    for i in range(26): a = i * 2.4; y = i / 26; b.horn(n + V(S(a) * .12, .10 - y * .16, C(a) * .10 - .03) * k, (S(a), -.9, C(a) * .7 - .3), .13 * k, .03 * k, 'Chest', (0x3a302e, 0x6a5a52), (0, -.5, 0), 4, 4, .5)
    skirt(b, .99, .58, .155, .19, 0x3a4a6a, 0x26324a, .10); belt(b, 1.0, .165, .04, 0x2a2018, 0x9a9a9a); act(b).save()

def bonebody(b, c=0xd8ccb0, d=0x9a8a6a):
    s, J = b.k, b.J; g = skin(c, 14, d=d); sp = [J('Hips'), J('Abdomen') + V(0, .05, -.02) * s, J('Torso') + V(0, .05, -.02) * s, J('Chest'), J('Neck'), J('Head')]; b.path(sp, V(.035, .028, .03, .032, .024, .02) * s, ['Hips', 'Abdomen', 'Torso', 'Chest', 'Neck'], g, .02); b.ell(J('Hips') + V(0, .02, 0) * s, V(.12, .055, .07) * s, 'Hips', g, .03)
    for i in range(6):
        for q in (1, -1): y = J('Chest')[1] + (.07 - i * .042) * s; w = (.10 + .035 * S((i + .6) * .5)) * s; b.path([V(0, y, -.02 * s + J('Chest')[2]), V(q * w, y - .015 * s, J('Chest')[2] + .0), V(q * w * .75, y - .035 * s, J('Chest')[2] + .085 * s), V(q * .015 * s, y - .04 * s, J('Chest')[2] + .105 * s)], V(.012, .013, .012, .011) * s, 'Chest', g, .008)
    for i, q in (('L', 1), ('R', -1)):
        A = [J('Shoulder' + i), J('UpperArm' + i), J('LowerArm' + i), J('Hand' + i)]; b.path(A, V(.018, .026, .024, .018) * s, ['Shoulder' + i, 'UpperArm' + i, 'LowerArm' + i], g, .015); L = [J('UpperLeg' + i), J('LowerLeg' + i), J('Foot' + i)]; b.path(L, V(.034, .03, .022) * s, ['UpperLeg' + i, 'LowerLeg' + i], g, .02); b.cap(L[2], L[2] + V(0, -.03, .12) * s, .026 * s, .022 * s, 'Foot' + i, g, .02); fist(b, i, .042, g)
    return g

def skullface(b, g, r=.115, eye=0x6affd0, teeth=1):
    skull(b, g, r, muzzle=.12, mr=.045, jaw=.75, wide=.88, tall=1.05); o, R = b.hc, b.hr
    for q in (1, -1): b.ball(o + V(.36 * q, .02, .74) * R, V(.25, .24, .22) * R, 'Head', 0x0c0a10, 8); b.ball(o + V(.36 * q, .02, .92) * R, .10 * R, 'Head', eye, 6)
    b.ball(o + V(0, -.32, .95) * R, V(.1, .14, .08) * R, 'Head', 0x14100e, 6)
    if teeth: fangs(b, -.62, .96, 8, .34, .16, (0xf0e8d0, 0xffffff)); fangs(b, -.92, .92, 8, .32, .16, (0xf0e8d0, 0xffffff), down=-1)

@make
def lich():
    b = human('lich', 2.1, arm=1.05, attack='cast', idle='idle', boss=1, tris=9000, res=150); g = bonebody(b); skullface(b, g, .12, 0x5affc8); robe(b, 0x33254e, 0x140e22, trim=0xb8923a, r=(.18, .15, .2, .36), jag=.06, sleeve=.15, flow=.4, inner=1); belt(b, 1.02, .165, .06, 0xb8923a, 0x5affc8); cape(b, 1.4, .22, .5, 0x241838, 0x0c0814, tatter=.2, trim=0xb8923a); pads(b, .09, 0x3a2c56, 0xb8923a, 3)
    for i in range(9): a = (i / 9) * TAU; b.horn(b.hc + V(S(a) * .84, .52, C(a) * .92) * b.hr, (S(a) * .3, 1, C(a) * .3), (.15 if i % 2 == 0 else .09) * b.k, .024 * b.k, 'Head', (0x9a7a30, 0xffe08a), n=4, flat=.5)
    b.lathe([(.86 * b.hr, .40 * b.hr), (.90 * b.hr, .62 * b.hr)], 'Head', 0xc8a040, 18, b.hc, 1.07, two=True); weapon(b, 'staff', c=0x5affc8, L=1.2)
    for i in range(3): b.ball(b.J('Chest') + V((i - 1) * .07, .06 - abs(i - 1) * -.02, .16) * b.k, .02 * b.k, 'Chest', 0x5affc8, 6)
    act(b).save()

def armor(b, c, trim, plate=1, helm=None, eye=0xff4a2a, crest=None, legs=1, scale=1.):
    """판갑 한 벌"""
    s, J = b.k, b.J; m = skin(c, 12, .12); flesh(b, m, chest=.185 * scale, waist=.145 * scale, pelvis=.15 * scale, uarm=.062, larm=.058, thigh=.092, shin=.068, hand=.062, foot=1.2, musc=1.1, neck=.06)
    H = J('Chest'); e = .76; r = .20 * scale; b.lathe([(r * .55 * s, .13 * s), (r * .95 * s, .09 * s), (r * 1.08 * s, 0), (r * .98 * s, -.12 * s), (r * .80 * s, -.22 * s)], 'Chest', [trim, c, c, c, trim], 18, H + V(0, .0, .0), e); b.tube([H + V(0, .1, r * e * .95) * s, H + V(0, -.02, r * e * 1.14) * s, H + V(0, -.2, r * e * .86) * s], V(.012, .02, .01) * s, 'Chest', trim, 6)
    for i in range(3): b.lathe([((.155 + .012 * i) * scale * s, 0), ((.175 + .016 * i) * scale * s, -.07 * s)], [('Hips', 1.)], [c, trim], 14, J('Hips') + V(0, .10 - i * .055, 0) * s, .85, two=True)
    pads(b, .105, c, trim, 0); cuffs(b, c, .068, trim, legs, .08); belt(b, 1.0, .17 * scale, .05, trim, eye)
    return b

@make
def deathknight():
    b = human('deathknight', 2.15, wide=1.1, attack='sliceD', boss=1, tris=6000, res=120); armor(b, 0x24262e, 0x6a7088); skull(b, 0x1c1e26, .125, jaw=.8, wide=.95); s, o, R = b.k, b.hc, b.hr
    b.lathe([(1.02 * R, -.75 * R), (1.10 * R, -.1 * R), (1.04 * R, .5 * R), (.7 * R, .98 * R), (.05 * R, 1.2 * R)], 'Head', [0x5a6078, 0x2c2f3a, 0x2c2f3a, 0x2c2f3a, 0x5a6078], 14, o, 1.08); b.tube([o + V(0, 1.15, .2) * R, o + V(0, .3, 1.16) * R, o + V(0, -.75, 1.22) * R], V(.02, .03, .015) * s, 'Head', 0x6a7088, 5)
    for q in (1, -1): b.ball(o + V(.40 * q, .02, 1.05) * R, V(.26, .085, .1) * R, 'Head', 0x5ac8ff, 8, rot(y=.35 * q, z=.25 * q)); b.horn(o + V(.9 * q, .5, 0) * R, (q, .5, -.2), .26 * s, .03 * s, 'Head', (0x2c2f3a, 0xa8b0c8), (-.3 * q, .8, 0)); [b.horn(b.J('UpperArm' + ('L' if q > 0 else 'R')) + V(.02 * q, .1, z) * s, (.4 * q, 1, z * 3), .13 * s, .022 * s, 'UpperArm' + ('L' if q > 0 else 'R'), (0x2c2f3a, 0xa8b0c8), n=4) for z in (-.06, 0, .06)]
    skirt(b, .98, .30, .17, .30, 0x2a3458, 0x10142a, .10); cape(b, 1.35, .24, .5, 0x1c2850, 0x0a0e20, tatter=.25); weapon(b, 'great', c=0x9ad8ff, L=1.1); act(b).save()

@make
def dullahan():
    b = human('dullahan', 2.1, wide=1.1, attack='sliceD', boss=1, tris=6000, res=120); armor(b, 0x2e2420, 0xa8843a, eye=0x7aff8a); s, J = b.k, b.J; n = J('Neck') + V(0, .05, 0) * s; b.lathe([(.085 * s, -.04 * s), (.075 * s, .03 * s), (.05 * s, .035 * s)], 'Neck', [0x2e2420, 0xa8843a, 0x0c1a10], 12, n)
    for i in range(9): a = i * TAU / 9; b.horn(n + V(S(a) * .035, .02, C(a) * .035) * s, (S(a) * .3, 1, C(a) * .3), (.22 + .1 * S(i * 2.3)) * s, .028 * s, 'Neck', (0x2ad86a, 0xd8ffc0), (S(a * 2) * .3, .2, -.4), 6, 5)
    h = J('HandL') + V(.05, -.17, .02) * s; R = .115 * s; b.ell(h, V(.86, 1.1, .95) * R, 'HandL', skin(0xa8b0a0, 9, d=0x8a9488), .02); b.cap(h + V(0, -.7, .25) * R, h + V(0, -.85, .55) * R, .5 * R, .34 * R, 'HandL', 0xa8b0a0, .03); b.hc, b.hr = h, R; eyes(b, .36, .05, .86, .17, 0x9affa0, 0x0a200e, bone='HandL'); b.ball(h + V(0, -.62, .98) * R, V(.4, .12, .1) * R, 'HandL', 0x1a0e0e, 8)
    for i in range(22): a = i * 2.4; r = .75; b.horn(h + V(S(a) * r, .55, C(a) * r - .15) * R, (S(a), .2, C(a) - .3), .17 * s, .022 * s, 'HandL', (0x2a1c16, 0x4a3426), (0, .5 if i % 3 else -1.4, 0), 5, 4)
    skirt(b, .98, .32, .17, .29, 0x3a1c1c, 0x180a0a, .08); cape(b, 1.3, .24, .5, 0x3a4a30, 0x141c10, tatter=.2); weapon(b, 'sword', c=0xc8ffb0, L=1.25); act(b).save()

@make
def minotaur():
    b = human('minotaur', 2.55, leg=.86, arm=1.1, wide=1.38, hip=1.1, lean=.16, attack='chop', boss=1, tris=8500, res=130); f = skin(0x5a3622, 9, d=0x74482c); fur = lambda p: hx(0x2c1a12) * (1 + .3 * noise(p * V(1, .3, 1), 20)[:, None]); tail(b, 6, L=.75, d=(0, -.6, -1), curl=(0, -.2, 0), r=(.025, .02), c=0x4a2c1c); b.ext = lambda c, t: sway(b.tl['Tail'][0], t, .25); s = b.k
    flesh(b, f, 0x9a6a48, chest=.225, waist=.155, pelvis=.16, uarm=.082, larm=.07, thigh=.12, shin=.07, hand=.078, foot=0, neck=.11, musc=1.4, legc=fur)
    for i in 'LR': t = b.J('Foot' + i); b.lathe([(.055 * s, .05 * s), (.07 * s, -.03 * s), (.08 * s, -.06 * s)], 'Foot' + i, 0x1a1412, 10, t + V(0, .0, .03) * s, 1.25); b.ball(t + V(0, -.045, .03) * s, V(.078, .02, .098) * s, 'Foot' + i, 0x1a1412)
    skull(b, f, .135, muzzle=.95, mr=.075, jaw=.8, brow=.03, wide=.85, tall=.95, drop=.18, snout=0x8a6248); horns(b, (1, .15, .1), 2.4, .30, (.72, .6, -.05), (-.25, 1.0, .35), (0x3a2c22, 0xe8dcc0), n=10); ears(b, .9, .35, (1, -.1, -.2), (.8, .25, -.2), 0x5a3622, 0xb88068); eyes(b, .62, .12, .62, .13, 0xff3a1a, slit=.6, look=(.7, 0, .7))
    a = b.mz + V(0, -.01, b.mzr * .9); b.tube([a + V(S(t) * .035, -C(t) * .035 - .02, .012) * s for t in np.linspace(-2.6, 2.6, 10)], .008 * s, 'Head', 0xd8b040, 5)
    for i in range(14): x = i * 2.4; b.horn(b.hc + V(S(x) * .3, .75, C(x) * .3 - .2) * b.hr, (S(x) * .5, .6, C(x) * .5 - .5), .12 * s, .02 * s, 'Head', (0x1c100a, 0x3a2418), (0, -1, 0), 4, 4)
    skirt(b, 1.0, .5, .18, .27, 0x6a2a1a, 0x34140c, .05, trim=0xc09a40); belt(b, 1.0, .19, .09, 0x4a3020, 0xd8a840); cuffs(b, 0x5a4a3a, .08, 0xc09a40, legs=0); pads(b, .11, 0x6a5a48, 0xc09a40); weapon(b, 'axe2', c=0xb8c0c8, L=1.2); act(b).save()

@make
def yeti2():
    b = human('baekwon', 2.3, leg=.80, arm=1.38, wide=1.3, hip=1.1, lean=.34, attack='slam', boss=1, tris=9000, res=140); f = lambda p: mix(hx(0xf2f6fa), hx(0xa8bccc), (.5 + .5 * noise(p * V(1, .35, 1), 15))[:, None]); s = b.k
    flesh(b, f, 0xc8d4dc, chest=.22, waist=.17, pelvis=.165, uarm=.085, larm=.085, thigh=.115, shin=.075, hand=.085, foot=1.4, neck=.1, fat=.06, musc=1.2); b.rough = lambda p: -.02 * np.clip(noise(p * V(1, .3, 1), 18), 0, 1)
    skull(b, f, .135, muzzle=.75, mr=.085, jaw=1.2, brow=.05, wide=.9, tall=.95, snout=0x5a6a80, jawc=0x5a6a80); b.ell(b.hc + V(0, -.1, .55) * b.hr, V(.66, .55, .45) * b.hr, 'Head', 0x5a6a80, .02); eyes(b, .32, .08, .98, .15, 0x6ad0ff, slit=.6); fangs(b, -.82, 1.2, 6, .36, .28); ears(b, .6, .4, (1, .1, -.2), (.95, 0, 0), 0x8a9aac, 0x5a6a80)
    for i in range(40): a = i * 2.4; y = i / 40; b.horn(b.J('Neck') + V(S(a) * (.12 + .1 * y), .12 - y * .22, C(a) * (.11 + .05 * y) - .04) * s, (S(a), -.8, C(a) * .8 - .3), .2 * s, .032 * s, 'Chest', (0xc8d8e4, 0xffffff), (0, -.7, 0), 4, 4, .5)
    for i in 'LR':
        for j in range(12): a = j * 2.4; t = .1 + .8 * j / 12; p = mix(b.J('LowerArm' + i), b.J('Hand' + i), t); b.horn(p + V(0, C(a) * .05, S(a) * .05) * s, (.5 if i == 'L' else -.5, C(a) - .6, S(a)), .16 * s, .026 * s, 'LowerArm' + i, (0xc8d8e4, 0xffffff), (0, -.5, 0), 4, 4, .5)
    act(b).save()

# ── 진짜 얼굴을 빌리는 이들 (우리 등장인물의 머리를 떼어 색을 바꾼다)
def borrow(b, model, tone=None, low=1.47, keep=.62, drop=None):
    h, a = unpack(model); p = a['pos'].reshape(-1, 3).astype(float); idx = a['idx'].reshape(-1, 3).astype(int); si, sw = a['si'].reshape(-1, 4), a['sw'].reshape(-1, 4); col = a['col'].reshape(-1, 4) / 255.; nor = a['nor'].reshape(-1, 4)[:, :3] / 127.; hd = (si[:, 0] == 5) & (sw[:, 0] > 150) | ((si[:, 0] == 4) & (p[:, 1] > low)); hd &= np.abs(p[:, 0]) < .22
    if drop: hd &= ~drop(p, col)
    f = idx[hd[idx].all(1)]; u, inv = np.unique(f, return_inverse=True); f = inv.reshape(-1, 3); q = p[u]; c = col[u, :3]; n = nor[u]; k = b.k; J = b.J('Head'); base = V(0, 1.587, .043); q = J + (q - base) * k; c = tone(p[u], c) if tone else c; W = np.zeros((len(u), 160)); W[:, b.b('Head')] = np.where(si[u, 0] == 5, 1, .2); W[:, b.b('Neck')] = 1 - W[:, b.b('Head')]
    b.parts.append((q, f, n, np.clip(c, 0, 1), W, col[u, 3] * .0)); b.hc, b.hr = J + V(0, .12, .02) * k, .105 * k; b.sk = 0xf0d0c0; return b
lum = lambda c: c @ V(.3, .6, .1)
def paint(skin=None, hair=None, hairL=.42):
    """살빛과 머리빛을 바꾼다: 어둡고 덜 붉은 것은 머리로 본다"""
    def f(p, c):
        l = lum(c); s = sm(.42, .60, l) * sm(.02, .10, c[:, 0] - c[:, 2]) if True else 0; o = c.copy()
        if skin is not None: o = mix(o, c * hx(skin) / V(.93, .76, .68), s[:, None])
        if hair is not None: m = (1 - s) * ((np.abs(p[:, 0]) > .062) | (p[:, 1] > 1.755) | (p[:, 2] < .06)); o = mix(o, hx(hair) * (.55 + l[:, None] * 1.4), m[:, None])
        return o
    return f

@make
def vampire():
    b = human('vampire', 1.95, attack='sliceD', idle='idle', boss=1, tris=6500, res=130); s, J = b.k, b.J; flesh(b, 0x1a1418, chest=.165, waist=.125, uarm=.056, larm=.05, thigh=.082, shin=.058, hand=0, musc=.9, foot=1.15); borrow(b, 'm_magyo', paint(0xe8dce0, 0xe8e4ea)); [fist(b, i, .046, 0xe8dcd8, (0x3a1018, 0x8a2030)) for i in 'LR']
    b.sheet(np.array([[J('Chest') + V(x * .075 * (1 - t), .12 - t * .24, .115 + .02 * S(t * 3)) * s for x in (-1, 0, 1)] for t in np.linspace(0, 1, 5)]), 0xf4f0f0, 'Chest', two=True); b.ball(J('Chest') + V(0, .10, .13) * s, V(.022, .026, .015) * s, 'Chest', 0xc01830); 
    for q in (1, -1): b.sheet(np.array([[J('Chest') + V(q * (.085 * (1 - t) + .005), .13 - t * .30, .118 + .022 * S(t * 3)) * s, J('Chest') + V(q * (.125 * (1 - t) + .012), .13 - t * .28, .112 + .022 * S(t * 3)) * s] for t in np.linspace(0, 1, 6)])[:, ::q], 0x8a1428, 'Chest', two=True); b.sheet(np.array([[J('Neck') + V(q * S(a) * .10, .0, -C(a) * .09) * s, J('Neck') + V(q * S(a) * .17, .20 - .05 * a, -C(a) * .13 - .01) * s] for a in np.linspace(0, 2.2, 8)]), lambda x, y: mix(hx(0x7a1024), hx(0x1a1014), y > .8), 'Chest', two=True)
    robe(b, 0x1c1418, 0x120c10, trim=0x9a1c30, r=(.18, .145, .165, .24), y1=.42, sleeve=.075); belt(b, 1.02, .158, .05, 0x7a1024, 0xd8b050); cape(b, 1.42, .20, .62, 0x18090e, 0x050305, trim=0xa01c34, flow=.8); b.tone = None; act(b).save()

@make
def succubus():
    b = human('succubus', 1.85, wide=.86, hip=.95, attack='kick', idle='idle', boss=1, tris=7000, res=140); s, J = b.k, b.J; cl = 0x3a1c4a; tail(b, 7, L=1.0, d=(0, -.35, -1), curl=(0, .7, 0), r=(.02, .009), c=0x4a1c3a); T = b.tl['Tail'][1][-1]; b.horn(T, (0, .5, -1), .13 * s, .045 * s, 'Tail6', (0x6a2448, 0x2a0c20), flat=.3); wings(b, .82, at=(.05, .02, -.08), c=0x4a1838, bone=0x24101e, tip=0x8a2c58, rise=.45); b.ext = lambda c, t: {**sway(b.tl['Tail'][0], t, .28), **flap(t, .28, 2 if c == 'run' else 1, .1)}
    flesh(b, cl, chest=.135, waist=.10, pelvis=.135, uarm=.042, larm=.038, thigh=.078, shin=.05, hand=.04, musc=.6, foot=1.0, neck=.042, armc=cl); borrow(b, 'jeokwol', paint(None, 0x7a2048)); b.ell(J('Chest') + V(0, -.05, .075) * s, V(.115, .06, .06) * s, 'Chest', cl, .05)
    robe(b, 0x2a1238, 0x5a1c48, y0=1.36, y1=.34, r=(.145, .115, .165, .27), trim=0xd8a850, sleeve=0, jag=.05, e=.82); belt(b, 1.04, .128, .05, 0xd8a850, 0xff5a8a); cuffs(b, 0x24102e, .045, 0xd8a850, legr=.062); b.lathe([(.055 * s, .0), (.075 * s, .035 * s), (.06 * s, .075 * s)], 'Neck', [0x2a1238, 0x2a1238, 0xd8a850], 14, J('Neck') + V(0, -.02, -.005) * s, 1.05, two=True); pads(b, .06, 0x2a1238, 0xd8a850); horns(b, (.6, .9, -.2), 1.4, .17, (.55, .85, .1), (.1, .1, -.7), (0x2a1020, 0xa84870)); act(b).save()

def king(name, model, cloth, cloth2, trim, orb, sun, hair, lead):
    b = human(name, 2.05, attack='sliceD', idle='idle', boss=1, tris=6000, res=130); s, J = b.k, b.J; flesh(b, cloth, chest=.17, waist=.13, uarm=.056, larm=.05, hand=0, musc=.8); borrow(b, model, paint(None, hair)); [fist(b, i, .046, 0xf0cdb4) for i in 'LR']
    robe(b, cloth, cloth2, trim=trim, r=(.185, .155, .19, .33), sleeve=.17, flow=.35); belt(b, 1.04, .17, .075, trim, orb); pads(b, .085, trim, cloth2); cape(b, 1.3, .2, .55, cloth2, cloth, trim=trim, flow=.7)
    for q in (1, -1): b.sheet(np.array([[J('Chest') + V(q * (.02 + .09 * (1 - t)), .13 - t * .32, .13 + .02 * S(t * 3)) * s, J('Chest') + V(q * (.055 + .09 * (1 - t)), .13 - t * .32, .125 + .02 * S(t * 3)) * s] for t in np.linspace(0, 1, 6)])[:, ::q], trim, 'Chest', two=True)
    b.lathe([(.86 * b.hr, .55 * b.hr), (.92 * b.hr, .82 * b.hr)], 'Head', trim, 20, b.hc, 1.12, two=True)   # 관
    for i in range(7): a = (i - 3) * .42; b.horn(b.hc + V(S(a) * .9, .8, C(a) * 1.0) * b.hr, (S(a) * .25, 1, C(a) * .2), (.17 - .03 * abs(i - 3)) * s, .02 * s, 'Head', (trim, 0xfff0c0), n=4, flat=.4); b.ball(b.hc + V(S(a) * .95, .70, C(a) * 1.06) * b.hr, .012 * s, 'Head', orb, 6)
    o = b.hc + V(0, .16, -.26) * s   # 등 뒤의 해 또는 달
    if sun: b.lathe([(.001, 0), (.21 * s, 0), (.225 * s, 0)], 'Chest', [0xfff6c0, 0xffc040, 0xff8a20], 24, (0, 0, 0), 1, two=True); P = b.parts[-2:]; R = rot(x=np.pi / 2)
    else: b.sheet(np.array([[V(S(a) * r, 0, C(a) * r) * s + (V(.085, 0, .04) * s if j else V(0, 0, 0)) for j, r in enumerate((.225, .175))] for a in np.linspace(-2.9 + .4, 2.9 + .4, 26)]), lambda x, y: mix(hx(0xdfeaff), hx(0x8ab4ff), y), 'Chest', two=True); P = b.parts[-2:]; R = rot(x=np.pi / 2)
    for i in (-2, -1): v, f, N, C_, W, F = b.parts[i]; b.parts[i] = (v @ R.T + o, f, N @ R.T, C_, W, F)
    if sun: [b.horn(o + V(S(a), C(a), 0) * .235 * s, (S(a), C(a), 0), (.13 if i % 2 else .08) * s, .03 * s, 'Chest', (0xffa030, 0xfff0a0), n=4, flat=.35) for i, a in enumerate(np.arange(16) * TAU / 16)]
    else: [b.ball(o + V(S(a) * r, C(a) * r, .0) * s, .014 * s, 'Chest', 0xffffff, 6) for a, r in ((.2, .1), (-.6, .06), (1.2, .30), (-1.5, .32), (.1, .33), (-.5, .29))]
    return b

@make
def daebyeol():
    b = king('daebyeol', 'm_mudang', 0xf2ead8, 0x2a4a9a, 0xe0b048, 0x5ac8ff, 0, None, 0); bow(b); act(b).save()
@make
def sobyeol():
    b = king('sobyeol', 'm_hwasan', 0x9a2030, 0xf0a030, 0xf0c050, 0xff5a2a, 1, None, 1); weapon(b, 'sword', c=0xffd890, L=1.2)
    h = b.J('HandL') + V(.09, -.03, 0) * b.k; b.tube([h + V(0, 0, z) * b.k for z in (-.05, .1, .22)], .008 * b.k, 'HandL', 0x4a8a3a, 5); [b.horn(h + V(0, 0, .22) * b.k, (C(a), S(a), .5), .1 * b.k, .03 * b.k, 'HandL', (0xfff0f4, 0xff7a9a), (0, 0, .4), 4, 5, .4) for a in np.arange(7) * TAU / 7]; b.ball(h + V(0, 0, .235) * b.k, .022 * b.k, 'HandL', 0xffd040, 6); act(b).save()

def bow(b, c=0x5a3a20, tip=0xe0b048):
    s = b.k; h = b.J('HandL') + V(.085, -.03, 0) * s; P = [h + V(0, y * .0, 0) + V(0, 0, 0) for y in (0,)]; pts = [h + V(-.16 + .30 * C(t) * 1.0 - .14, 0, S(t) * .72) * s for t in np.linspace(-1.35, 1.35, 13)]; b.tube(pts, V(.004, .012, .015, .018, .02, .02, .022, .02, .02, .018, .015, .012, .004) * s, 'HandL', c, 6); b.tube([pts[0], pts[-1]], .003 * s, 'HandL', 0xf4f0e0, 3); b.ball(h, .028 * s, 'HandL', tip, 6)

@make
def changgwi():
    b = human('changgwi', 1.8, attack='sliceD', idle='idle', lean=.18, tris=3200, res=110); s, J = b.k, b.J; c = 0xb8c8d8; flesh(b, c, chest=.14, waist=.11, uarm=.04, larm=.036, hand=.042, musc=.5, claw=(0x5a6a7a, 0xe0f0ff), foot=0, shin=.03); skull(b, 0xd8e4ee, .105, jaw=.7, wide=.82, tall=1.15)
    robe(b, 0xc8d4e0, 0x5a7aa8, r=(.165, .135, .17, .26), jag=.16, sleeve=.12, flow=.7, y1=.12); o, R = b.hc, b.hr
    for q in (1, -1): b.ball(onto(b, o + V(.36 * q, .02, .8) * R, (.1 * q, 0, 1)), V(.2, .26, .1) * R, 'Head', 0x101828, 8); b.ball(onto(b, o + V(.36 * q, .0, .8) * R, (.1 * q, 0, 1)) + V(0, 0, .09) * R, .07 * R, 'Head', 0x7ae0ff, 6)
    b.ball(onto(b, o + V(0, -.62, .8) * R, (0, 0, 1)), V(.17, .24, .1) * R, 'Head', 0x101828, 8)
    for i in range(34): a = 1.0 + 4.28 * i / 33; b.horn(o + V(S(a) * .7, .7, C(a) * .75) * R, (S(a), .4, C(a)), (.40 + .12 * S(i * 3.1)) * s, .024 * s, 'Head', (0x12161e, 0x2a3440), (-S(a) * .5, -2.2, -C(a) * .4), 6, 4, .4)
    for i in range(3): b.tube([J('Neck') + V(S(a) * .075, .0 + i * .018, C(a) * .075) * s for a in np.linspace(0, TAU, 10)], .012 * s, 'Neck', 0xa8803a, 5)   # 호랑이가 매어 둔 새끼줄
    b.tube([J('Neck') + V(.03, 0, .08) * s, J('Chest') + V(.03, -.1, .16) * s, J('Torso') + V(.04, -.05, .17) * s], .011 * s, 'Chest', 0xa8803a, 5); act(b).save()

@make
def eoduksini():
    b = human('eoduksini', 2.4, leg=.8, arm=1.35, wide=1.35, lean=.35, attack='slam', boss=1, tris=6500, res=130); dk = lambda p: mix(hx(0x0c0a14), hx(0x3a2c5c), sm(.2, 1, noise(p, 5))[:, None]); s = b.k; flesh(b, dk, chest=.21, waist=.16, pelvis=.15, uarm=.07, larm=.075, thigh=.10, shin=.08, hand=.10, foot=1.3, neck=.10, musc=1.1, claw=(0x1a1428, 0x8a6ad8)); skull(b, dk, .145, jaw=1.1, wide=1.1, tall=.85); o, R = b.hc, b.hr
    b.rough = lambda p: -.03 * np.clip(noise(p * V(1, .5, 1), 6), 0, 1); eyes(b, .42, .1, .8, .24, 0xfff2a0, 0x1a0c2a, slit=.25); eyes(b, .16, .52, .7, .11, 0xfff2a0, None)
    for i in range(9): x = (i / 8 - .5) * 2; b.horn(o + V(x * .62, -.55 + .16 * x * x, 1.02 - .3 * x * x) * R, (0, -1 if i % 2 else 1, .1), .22 * R, .07 * R, 'Head', (0xc8b8ff, 0xffffff), n=3)
    for i in range(44): a = i * 2.4; y = i / 44; w = ['Head', 'Chest', 'Torso', 'Hips'][int(y * 4)]; c = b.J(w) + V(0, .1 - .12 * (y * 4 % 1), -.02) * s; b.horn(c + V(S(a) * .10, 0, C(a) * .08) * s, (S(a), .5, C(a) * .7 - .4), .28 * s, .045 * s, w, (0x141020, 0x4a3a7a), (0, .9, -.3), 5, 4, .5)
    act(b).save()

@make
def yagwanggwi():
    b = human('yagwanggwi', 1.45, leg=.82, arm=1.2, lean=.30, attack='sliceD', tris=3400); g = skin(0x4a5a9a, 9, d=0x6a78b8); s = b.k; flesh(b, g, 0x9aa8d8, chest=.135, waist=.125, uarm=.04, larm=.038, thigh=.065, shin=.045, hand=.06, foot=1.6, fat=.05, musc=.7, claw=(0x2a2a40, 0xc8d0e8)); skull(b, g, .155, muzzle=.1, jaw=.9, wide=1.02, tall=.95); eyes(b, .36, .08, .85, .30, 0xd0ff60, slit=.22); ears(b, 1.0, .35, (1, .7, -.2), (.8, .3, 0), 0x4a5a9a, 0x9a78a8)
    for i in range(30): a = i * 2.4; r = .75 * np.sqrt(i / 30); b.horn(b.hc + V(S(a) * r, .9 - .3 * r, C(a) * r - .15) * b.hr, (S(a) * .8, 1, C(a) * .8), .15 * s, .02 * s, 'Head', (0x141428, 0x2c3050), (0, .1, 0), 4, 4)
    fangs(b, -.6, .98, 6, .4, .2); skirt(b, 1.0, .6, .15, .2, 0xb03a3a, 0x6a1c24, .05); belt(b, 1.0, .155, .04, 0xe8d8a0, None); h = b.J('HandR') + V(-.11, -.06, 0) * s
    for d in (0, .09): b.ball(h + V(-.0, -.02, d) * s, V(.032, .10, .036) * s * V(1, 1, 1), 'HandR', 0xf0f0ea, 8, rot(x=1.4)); b.ball(h + V(-.02, .015, .05 + d) * s, V(.02, .02, .05) * s, 'HandR', 0x2a2a3a, 6)   # 훔친 신
    b.ell(b.J('Chest') + V(0, -.02, -.20) * s, V(.17, .21, .15) * s, 'Chest', 0x8a6a42, .01); b.tube([b.J('Chest') + V(-.12, .14, .08) * s, b.J('Chest') + V(.0, .02, .15) * s, b.J('Chest') + V(.13, -.12, .06) * s], .012 * s, 'Chest', 0x5a4028, 5); act(b).save()

@make
def dueoksini():
    b = human('dueoksini', 2.2, leg=.84, arm=1.18, wide=1.3, lean=.16, attack='slam', boss=1, tris=8500, res=130); g = skin(0xa83a34, 8, d=0xc85a48); s = b.k; flesh(b, g, 0xd88868, chest=.215, waist=.18, uarm=.078, larm=.072, thigh=.11, shin=.075, hand=.082, foot=1.35, fat=.10, neck=.09, musc=1.35, claw=(0x2a2020, 0xe0d0b0)); skull(b, g, .155, muzzle=.15, mr=.07, jaw=1.2, brow=.045, wide=1.05, tall=.88); nose(b, .26, .15, -.2, .95); eyes(b, .40, .14, .85, .21, 0xffe860, slit=.4); tusks(b, (.42, -.72, .90), (.25, 1, .2), .7, .13); tusks(b, (.2, -.55, 1.0), (.1, -1, .1), .45, .10); horns(b, (.35, 1, .1), .9, .22, (.42, .85, .2), (.1, 0, -.2), (0x5a3a28, 0xf0dca0)); ears(b, .8, .35, (1, .2, -.2), (.95, 0, 0), 0xa83a34, 0xe08a70)
    for i in range(46): a = .9 + 4.5 * ((i * .618) % 1); r = .9; b.horn(b.hc + V(S(a) * r * .9, .35 + .5 * S(i * 1.7), C(a) * r * .9) * b.hr, (S(a), .7, C(a)), .26 * s, .035 * s, 'Head', (0x1c1214, 0x4a2420), (0, -.3, -.3), 5, 4, .5)
    skirt(b, 1.0, .52, .2, .28, 0xd8a040, 0x9a6a20, .08); [b.sheet(np.array([[b.J('Hips') + V(S(a) * (.2 + .02 * j) * 1.02, .02 - j * .1, C(a) * (.2 + .02 * j) * .9 + .035) * s for a in (a0, a0 + .16)] for j in range(4)]), 0x2a1c10, [('Hips', .6), ('UpperLegL' if S(a0) > 0 else 'UpperLegR', .4)]) for a0 in np.arange(9) * .7]; belt(b, 1.0, .21, .07, 0x3a2418, 0xe8e0c8); cuffs(b, 0xc8a048, .08, 0x8a6a20, legs=0); weapon(b, 'club', L=1.25); act(b).save()

@make
def hyeongcheon():
    b = human('hyeongcheon', 2.6, leg=.84, arm=1.12, wide=1.4, hip=1.1, attack='chop', boss=1, tris=9000, res=140); g = skin(0xb8804e, 8, d=0xcf9a62); s, J = b.k, b.J; flesh(b, g, chest=.23, waist=.19, uarm=.085, larm=.075, thigh=.115, shin=.08, hand=.085, foot=1.25, neck=.075, musc=.5, fat=.05); b.prims = [p for p in b.prims if p[3] != [('Neck', 1.)]]; b.ell(J('Neck') + V(0, -.05, 0) * s, V(.10, .05, .09) * s, 'Chest', 0x7a3a2a, .05); ch = J('Chest'); b.hr, b.hc = .2 * s, ch
    for q in (1, -1): p = onto(b, ch + V(.105 * q, -.01, .1) * s, (.15 * q, 0, 1)); b.ball(p - V(0, 0, .02) * s, V(.062, .042, .035) * s, 'Chest', 0xfff4d8, 12); b.ball(p + V(0, 0, .010) * s, V(.022, .026, .012) * s, 'Chest', 0x3a1408, 8); b.tube([p + V(-.075 * q, .035, .01) * s, p + V(0, .072, .012) * s, p + V(.08 * q, .065, -.02) * s], V(.012, .02, .006) * s, 'Chest', 0x2a1810, 5)
    m = J('Torso') + V(0, -.06, 0) * s; P = [onto(b, m + V(x * .11, .02 * x * x, .1) * s, (x * .3, 0, 1)) for x in np.linspace(-1, 1, 9)]; b.tube(P, V(.004, .022, .032, .038, .04, .038, .032, .022, .004) * s, 'Torso', 0x4a1010, 6)
    for i in range(1, 8): b.horn(P[i] + V(0, .02, .02) * s, (0, -1, .05), .035 * s, .011 * s, 'Torso', (0xf0e8d0, 0xffffff), n=3); 
    for i in range(7): b.horn(P[1 + i] + V(0, -.02, .015) * s, (0, 1, .05), .026 * s, .010 * s, 'Torso', (0xf0e8d0, 0xffffff), n=3)
    skirt(b, .97, .45, .21, .30, 0x5a3420, 0x2e180c, .08, e=.95); belt(b, .96, .222, .06, 0x3a2418, 0xc89a40, e=.95); cuffs(b, 0x7a5a30, .085, 0xc89a40, legr=.09); weapon(b, 'axe', c=0xb89a5a, L=1.3); shield(b, .36, 0x7a2a1c, 0xc89a40, 0xf0d060); act(b).save()

def halfsnake(name, c, belly, h=2.4, L=3.6, r=.17, coil=1.0, **kw):
    """허리 아래가 뱀인 몸. 사람 동작에서 다리만 숨기고 긴 꼬리가 따라온다"""
    b = human(name, h, leg=.8, **kw); s = b.k; y = b.J('Hips')[1]; n = 12; P = [V(0, y, .04 * s)]; P += [V(0, y * .55, .10 * s), V(0, r * s * 1.05, .02 * s)]
    for i in range(n - 2): a = i * .62; q = .52 * s * coil * (1 + .10 * i); P.append(V(S(a) * q, r * s * (1.0 - .055 * i), -q * (1 - C(a)) * .75 - .22 * s - .12 * i * s))
    N = [f'Sn{i}' for i in range(len(P) - 1)]; [b.bone(N[i], 'Hips' if i == 0 else N[i - 1], P[i]) for i in range(len(N))]; m = len(P); b.path(P, [r * s * (1 - (i / (m - 1)) ** 1.5 * .9) * (1.05 if i else .85) for i in range(m)], N, c, .06 * s); b.tl = {'Sn': (N, P)}
    return b
def snakeext(b, amp=.10): return lambda c, t: {**sway(b.tl['Sn'][0][3:], t, amp * (2 if c == 'run' else 1), 1, .7), 'Sn0': np.eye(3)}

@make
def medusa():
    c = lambda p: mix(mix(hx(0x3a7a58), hx(0x1c4030), sm(.12, .5, cells(p, 16))[:, None]), hx(0xc8d090), sm(.3, .9, C(p[:, 0] * 9))[:, None] * 0); b = halfsnake('medusa', c, 0xc8d090, 2.2, attack='sliceD', idle='idle', boss=1, tris=9000, res=170); s, J = b.k, b.J; b.ext = snakeext(b); cl = 0x2a5a4a
    b.prims = b.prims; flesh2(b, cl, 0xb8c8a8); borrow(b, 's_dangga', paint(0xc8dcb8, 0x2a5a3a), drop=lambda p, col: (p[:, 1] < 1.62) & (np.abs(p[:, 0]) > .07)); robe2(b, 0x2a5a4a, 0xd8b050)
    r = np.random.default_rng(3)
    for i in range(22):
        a = .75 + 4.78 * i / 21 + r.random() * .1; e = .2 + .8 * r.random(); o = b.hc + V(S(a) * .78, .35 + .5 * e, C(a) * .8) * b.hr; d = V(S(a), .5 + .5 * e, C(a) * .8); pts = [o + (d * t + V(S(t * 6 + i) * .18, .25 * S(t * 4), C(t * 6 + i) * .18)) * (.20 + .06 * r.random()) * s for t in np.linspace(0, 1, 8)]; b.tube(pts, V(.020, .021, .020, .019, .018, .019, .026, .010) * s, 'Head', (0x1c4a30, 0x5aa860), 6); u = unit(pts[-1] - pts[-2]); [b.ball(pts[-2] + unit(np.cross(u, V(0, 1, 0))) * q * .018 * s + V(0, .012, 0) * s, .006 * s, 'Head', 0xffe040, 4) for q in (1, -1)]
    cuffs(b, 0xc8a040, .042, 0x2a5a4a, legs=0); act(b).save()

def flesh2(b, cl, sk):
    """허리 위만"""
    s, J = b.k, b.J; b.ell(J('Hips') + V(0, .03, 0) * s, V(.135, .11, .105) * s, 'Hips', cl, .06 * s); b.ell((J('Abdomen') + J('Torso')) / 2 + V(0, .02, .02) * s, V(.108, .15, .085) * s, [('Abdomen', .5), ('Torso', .5)], cl, .07 * s); b.ell(mix(J('Torso'), J('Chest'), .7) + V(0, 0, .01) * s, V(.135, .16, .098) * s, 'Chest', cl, .07 * s); b.ell(J('Chest') + V(0, -.05, .07) * s, V(.115, .06, .06) * s, 'Chest', cl, .05 * s); b.cap(J('Chest') + V(0, .02, -.01) * s, J('Head') + V(0, .0, 0) * s, .056 * s, .044 * s, 'Neck', sk, .05 * s)
    for i in 'LR': b.cap(J('Shoulder' + i), J('UpperArm' + i), .045 * s, .05 * s, 'Shoulder' + i, cl, .05 * s); b.cap(J('UpperArm' + i), J('LowerArm' + i), .044 * s, .037 * s, 'UpperArm' + i, cl, .04 * s); b.cap(J('LowerArm' + i), J('Hand' + i), .039 * s, .027 * s, 'LowerArm' + i, sk, .03 * s); fist(b, i, .042, sk, (0x2a3a28, 0xb8c890))
def robe2(b, c, trim):
    s, J = b.k, b.J; b.lathe([(.16 * s, J('Hips')[1] + .06 * s), (.19 * s, J('Hips')[1] - .12 * s), (.24 * s, J('Hips')[1] - .30 * s)], [('Hips', 1.)], [trim, c, trim], 16, V(0, 0, .045 * s), .9, two=True, jag=.05 * s); belt(b, 1.03, .14, .05, trim, 0x5affa0); b.lathe([(.05 * s, 0), (.085 * s, -.03 * s), (.13 * s, -.05 * s)], 'Chest', [trim, trim, c], 16, J('Neck') + V(0, .0, 0) * s, .85, two=True)

@make
def typhon():
    f = skin(0x4a4458, 7, d=0x6a5a70); b = human('typhon', 3.4, leg=.9, wide=1.35, arm=1.1, attack='slam', boss=1, tris=11000, res=170, lean=.1); s, J = b.k, b.J; y = J('Hips')[1]; scale = lambda p: mix(hx(0x3a5a4a), hx(0x182a28), sm(.12, .5, cells(p, 7))[:, None]); b.tl = {}; ex = []
    for j, a0 in enumerate((-2.2, -1.1, 0, 1.1, 2.2, 3.14)):   # 뱀 다리 여섯
        N, P = [], [V(S(a0) * .06, 1.0, C(a0) * .05) * s]; 
        for i in range(1, 7): t = i / 6; P.append(V(S(a0 + .5 * S(t * 4 + j)) * (.12 + .95 * t ** 1.2), max(.075, .85 * (1 - t * 2.2) ** 2 if t < .45 else .075 + .22 * max(0, t - .72) * 3), C(a0 + .5 * S(t * 4 + j)) * (.12 + .95 * t ** 1.2)) * s)
        for i in range(6): N.append(b.bone(f'S{j}_{i}', 'Hips' if i == 0 else N[-1], P[i]))
        b.path(P, V(.13, .125, .11, .09, .072, .06, .05) * s, N, scale, .05 * s); b.tl[f'S{j}'] = (N, P); e = P[-1]; u = unit(P[-1] - P[-2]); b.ell(e + u * .04 * s, V(.06, .045, .075) * s, N[-1], scale, .02 * s, between(V(0, 0, 1), u)); side = unit(np.cross(u, V(0, 1, 0))); [b.ball(e + u * .06 * s + side * q * .042 * s + V(0, .03, 0) * s, .013 * s, N[-1], 0xffd030, 6) for q in (1, -1)]
    flesh(b, f, 0x7a6a78, chest=.22, waist=.16, uarm=.08, larm=.07, thigh=.05, shin=.03, hand=.08, foot=0, musc=1.4, neck=.09, claw=(0x1a1a22, 0xc8c0d0)); b.prims = [p for p in b.prims if not any('Leg' in w[0] or 'Foot' in w[0] for w in p[3])]
    skull(b, f, .135, muzzle=.15, jaw=1.1, brow=.036, wide=.92); eyes(b, .36, .08, .86, .16, 0xff7a1a, 0x3a0a00); fangs(b, -.62, 1.0, 6, .36, .24); wings(b, 1.25, c=0x3a2440, bone=0x1c1424, tip=0xc8481c, rise=.55); horns(b, (.8, .7, -.3), 2.0, .25, (.7, .6, -.1), (-.2, .7, .3)); pads(b, .12, 0x2a2430, 0xb87830, 3)
    for i in range(30): a = i * 2.4; r = .7 * np.sqrt(i / 30); b.horn(b.hc + V(S(a) * r, .85 - .3 * r, C(a) * r - .15) * b.hr, (S(a), 1.1, C(a) * .8 - .3), (.2 + .1 * S(i * 3) ** 2) * s, .03 * s, 'Head', (0xc83a10, 0xffd860), (0, .2, -.6), 5, 4, .5)
    for i in range(12): a = .5 + i * .2 - .2; b.horn(b.hc + V(S((i - 5.5) * .16) * .7, -.85, C((i - 5.5) * .16) * .7) * b.hr, (S((i - 5.5) * .16), -1, .4), .18 * s, .028 * s, 'Head', (0xa83010, 0xffc040), (0, -.2, .2), 5, 4, .5)
    b.ext = lambda c, t: {**{k: v for j in range(6) for k, v in sway(b.tl[f'S{j}'][0], t, .16 if c != 'run' else .28, 1, .8, ph=j).items()}, **flap(t, .3, 1, .1)}; act(b).save()

@make
def chiwoo():
    b = human('chiwoo', 2.7, wide=1.25, attack='sliceD', boss=1, tris=9000, res=150); armor(b, 0x6a4a24, 0xd8a840, eye=0xff3a1a, scale=1.12); s, J = b.k, b.J; g = skin(0x7a5a2c, 10, d=0x5a7a5a); skull(b, g, .135, muzzle=.2, mr=.07, jaw=1.15, brow=.04, wide=.98); o, R = b.hc, b.hr   # 구리 머리에 쇠 이마
    b.lathe([(1.06 * R, .25 * R), (1.1 * R, .5 * R), (.8 * R, .95 * R), (.05 * R, 1.15 * R)], 'Head', [0xd8a840, 0x4a5058, 0x3a4048, 0xd8a840], 16, o, 1.05); eyes(b, .40, .05, .86, .20, 0xffd040, 0x7a0a00, slit=.45); nose(b, .24, .12, -.25, .95); fangs(b, -.60, 1.1, 6, .42, .30); tusks(b, (.46, -.7, .95), (.35, 1, .2), .8, .12)
    horns(b, (.9, .5, .1), 3.0, .27, (.72, .75, 0), (-.45, 1.1, 0), (0x3a2a1c, 0xf0dca8), n=10)
    for q in (1, -1): b.sheet(np.array([[o + V(q * (.9 + .1 * t), -.1 - .9 * t, -.5 + 1.0 * u) * R for u in (0, .5, 1)] for t in np.linspace(0, 1, 4)]), lambda x, y: mix(hx(0x8a6a2c), hx(0xd8a840), x), 'Head')
    for i in range(18): a = i / 17 * np.pi - np.pi / 2; b.horn(o + V(S(a) * .5, 1.0, -.35) * R, (S(a) * 1.1, 1, -.2), .24 * s, .026 * s, 'Head', (0xa01c14, 0xff6a30), (0, .1, -.5), 5, 4, .5)
    for i, q in (('L', 1), ('R', -1)): a = J('UpperArm' + i) + V(.02 * q, .06, .06) * s; b.ball(a, V(.075, .07, .06) * s, 'UpperArm' + i, 0xb88a34, 10); [b.ball(a + V(.03 * w, .02, .055) * s, .014 * s, 'UpperArm' + i, 0xff4a1a, 6) for w in (1, -1)]; [b.horn(a + V(.045 * w, .05, 0) * s, (w * .5, 1, .2), .1 * s, .018 * s, 'UpperArm' + i, n=4) for w in (1, -1)]; fangs2(b, a + V(0, -.02, .055) * s, .04 * s, 'UpperArm' + i)
    skirt(b, .96, .34, .19, .31, 0x7a1c14, 0x3a0c08, .07, trim=0xd8a840); cape(b, 1.35, .26, .6, 0x8a1c14, 0x3a0a08, tatter=.18, trim=0xc89030, flow=.8); weapon(b, 'halberd', c=0x3a2418, L=1.15); act(b).save()
def fangs2(b, p, w, bone): [b.horn(p + V((i - 1.5) * w * .55, 0, 0), (0, -1, .1), w * .7, w * .16, bone, (0xe8dcc0, 0xffffff), n=3) for i in range(4)]

@make
def surtr():
    b = human('surtr', 3.6, wide=1.38, arm=1.08, attack='sliceD', boss=1, tris=9500, res=150); lava = lambda p: (lambda k: mix(mix(hx(0xffd060), hx(0xe8380c), sm(.0, .09, k)[:, None]), hx(0x241a1c), sm(.05, .17, k)[:, None]))(cells(p, 3.6)); s, J = b.k, b.J; flesh(b, lava, chest=.225, waist=.165, uarm=.085, larm=.078, thigh=.115, shin=.082, hand=.085, foot=1.25, neck=.09, musc=1.35); skull(b, 0x2c1c1a, .125, muzzle=.12, jaw=1.15, brow=.034, wide=.95); eyes(b, .36, .07, .86, .15, 0xffe880, None); horns(b, (1, .3, .1), 2.0, .28, (.8, .55, 0), (-.3, .9, .5), (0x1a1414, 0xff7a20))
    for i in range(46): a = i * 2.4; r = .75 * np.sqrt(i / 46); b.horn(b.hc + V(S(a) * r, .9 - .3 * r, C(a) * r - .15) * b.hr, (S(a) * .6, 1.2, C(a) * .5 - .3), (.22 + .14 * S(i * 3.3) ** 2) * s, .032 * s, 'Head', [(0xff5a10, 0xffe070), (0xd82c08, 0xffa030)][i % 2], (S(i) * .3, .4, -.4), 6, 4, .5)
    for i in range(26): x = (i % 13 - 6) / 6; b.horn(b.hc + V(x * .62, -.75 - .1 * (i // 13), .95 - .4 * x * x) * b.hr, (x * .3, -1, .25), (.26 - .1 * abs(x)) * s, .032 * s, 'Head', [(0xff6a18, 0xffd860), (0xc82808, 0xff8a28)][i % 2], (0, -.1, .25), 5, 4, .5)
    skirt(b, .98, .42, .19, .29, 0x3a2420, 0xb83a10, .08); belt(b, .99, .205, .08, 0x2a1c1a, 0xff8a28); pads(b, .13, 0x2c2224, 0xb8501c, 4); cuffs(b, 0x2c2224, .086, 0xb8501c, legr=.09); weapon(b, 'great', c=0xff9a30, L=1.35); h = J('HandR') + V(-.085, -.03, 0) * s
    for i in range(16): z = .25 + i * .1; q = 1 if i % 2 else -1; b.horn(h + V(0, q * .05, z) * s, (S(i) * .3, q, .7), .16 * s, .035 * s, 'HandR', (0xff5a10, 0xffe070), (0, 0, .8), 5, 4, .5)
    act(b).save()

@make
def balor():
    b = human('balor', 3.2, wide=1.4, hip=1.15, leg=.85, arm=1.1, attack='slam', boss=1, tris=9500, res=150, lean=.14); g = skin(0x6a7a6a, 6, d=0x8a8a78); s, J = b.k, b.J; flesh(b, g, 0x9a9a88, chest=.225, waist=.20, uarm=.082, larm=.076, thigh=.118, shin=.085, hand=.09, foot=1.3, fat=.14, neck=.09, musc=1.2); skull(b, g, .145, muzzle=.12, mr=.07, jaw=1.15, brow=0, wide=1.0, tall=1.0); p = onto(b, b.hc + V(0, .22, .8) * b.hr, (0, .05, 1)); R = b.hr   # 외눈과 무거운 눈꺼풀
    b.ball(p - V(0, 0, .28) * R, V(.52, .46, .45) * R, 'Head', 0xfff0c0, 14); b.ball(p + V(0, 0, .12) * R, V(.27, .27, .10) * R, 'Head', 0xff3a10, 12); b.ball(p + V(0, 0, .2) * R, V(.10, .13, .06) * R, 'Head', 0x1a0500, 8); b.ball(p + V(0, .16, -.27) * R, V(.60, .42, .50) * R, 'Head', 0x556455, 14, rot(x=-.2)); [b.tube([p + V(.42 * q, .22, .1) * R, p + V(.62 * q, .55, -.2) * R, p + V(.5 * q, 1.0, -.6) * R], .035 * R, 'Head', 0x5a5a60, 5) for q in (1, -1)]
    nose(b, .22, .1, -.4, .95); tusks(b, (.4, -.85, .9), (.2, 1, .2), .6, .13); ears(b, .8, .35, (1, .1, -.3), (.95, 0, 0), 0x6a7a6a, 0x9a7a70)
    for i in range(12): a = i * TAU / 12; b.horn(b.hc + V(S(a) * .8, .75, C(a) * .8 - .1) * R, (S(a) * .5, 1, C(a) * .5), .14 * s, .028 * s, 'Head', (0x5a4a2a, 0xe0b850), n=4)
    skirt(b, .97, .45, .22, .31, 0x2a4a3a, 0x14281e, .06, trim=0xb89040, e=.95); belt(b, .98, .235, .08, 0x4a3420, 0xff5a20, e=.95); cape(b, 1.25, .27, .55, 0x1c3a2c, 0x0c1c14, tatter=.2, trim=0xb89040); pads(b, .125, 0x4a4a48, 0xb89040, 0); cuffs(b, 0x5a4a30, .086, 0xb89040, legr=.092); weapon(b, 'mace', L=1.35); act(b).save()

@make
def humbaba():
    b = human('humbaba', 3.0, wide=1.35, leg=.84, arm=1.2, attack='slam', boss=1, tris=10000, res=160, lean=.2); bark = lambda p: mix(hx(0x6a4a2a), hx(0x3a2818), sm(-.2, .5, noise(p * V(1, .22, 1), 12))[:, None]); s, J = b.k, b.J; flesh(b, bark, 0x7a5a34, chest=.225, waist=.18, uarm=.082, larm=.08, thigh=.115, shin=.085, hand=.095, foot=1.4, neck=.12, musc=1.2, claw=(0x2a1c10, 0xc8b070)); b.rough = lambda p: .012 * noise(p * V(1, .22, 1), 14)
    skull(b, 0x9a7a4a, .155, muzzle=.3, mr=.08, jaw=1.2, brow=.04, wide=1.0, tall=.95); eyes(b, .38, .08, .88, .17, 0xffc020, slit=.5); fangs(b, -.6, 1.15, 8, .48, .34); fangs(b, -.95, 1.1, 6, .42, .26, down=-1); nose(b, .25, .15, -.2, 1.0)
    for j in range(4):   # 창자처럼 겹겹이 접힌 얼굴 주름
        for q in (1, -1): P = [onto(b, b.hc + V(q * x, .55 - .30 * j + .06 * S(x * 9 + j), .8) * b.hr, (q * x * .8, 0, 1)) for x in np.linspace(.18, .86, 7) if not (.18 < x < .6 and j == 2)]; b.tube(P, .055 * b.hr, 'Head', (0xb08a54, 0x7a5a34), 5)
    for i in range(54): a = .75 + 4.8 * ((i * .618) % 1); y = S(i * 1.7); b.horn(b.hc + V(S(a) * .85, .15 + .7 * y, C(a) * .85) * b.hr, (S(a), .35 + y * .6, C(a)), (.24 + .1 * S(i) ** 2) * s, .045 * s, 'Head' if y > -.3 else 'Chest', [(0x2a4a20, 0x6a9a34), (0x5a3a1c, 0xc88a34)][i % 3 == 0], (0, -.3, -.2), 5, 4, .5)   # 잎 갈기
    for i in 'LR': [b.horn(J('UpperArm' + i) + V(0, .08, z) * s, (.3 if i == 'L' else -.3, 1, z * 4), .26 * s, .035 * s, 'UpperArm' + i, (0x4a3420, 0x6a9a34), (.2, 0, z * 3), 5, 5) for z in (-.08, 0, .08)]
    skirt(b, .98, .48, .20, .30, 0x4a6a2a, 0x2a3e18, .12, n=20); belt(b, .99, .215, .07, 0x5a3a1c, 0xffd040); act(b).save()

@make
def anubis():
    b = human('anubis', 2.6, wide=1.18, attack='stab', idle='idle', boss=1, tris=9000, res=150); g = skin(0x24202c, 9, d=0x343040); s, J = b.k, b.J; flesh(b, g, chest=.185, waist=.125, pelvis=.135, uarm=.06, larm=.052, thigh=.09, shin=.06, hand=.058, neck=.06, musc=1.2); wolfhead(b, 0x24202c, 0x2c2834, .102 * s, 0xffc840); b.k = s
    for q in (1, -1): ears2 = [b.hc + V(q * .5, .8, -.1) * b.hr]; b.horn(ears2[0], (.18 * q, 1, -.05), .26 * s, .05 * s, 'Head', (0x24202c, 0x3a3444), n=5, flat=.5); b.sheet(np.array([[J('Head') + V(q * (.075 + .055 * t), .13 - .30 * t, .02 - .05 * u + .09 * t * (1 - u)) * s for u in (0, .5, 1)] for t in np.linspace(0, 1, 6)]), lambda x, y: hx(0x1c4a9a) if int(x * 12) % 2 else hx(0xe0b040), 'Head')
    b.lathe([(.05 * s, .02 * s), (.13 * s, -.01 * s), (.195 * s, -.07 * s)], 'Chest', [0xe0b040, 0x1c8a8a, 0xe0b040], 20, J('Neck') + V(0, -.03, .0) * s, .82, two=True); skirt(b, 1.0, .55, .16, .23, 0xf0e8d4, 0xd8c8a0, .0, trim=0xe0b040); belt(b, 1.0, .165, .07, 0xe0b040, 0x1c8a8a); b.sheet(np.array([[J('Hips') + V(x * .05 * (1 + .3 * t), .02 - .5 * t, .18 + .07 * t) * s for x in (-1, 0, 1)] for t in np.linspace(0, 1, 5)]), lambda x, y: hx(0xe0b040) if int(x * 8) % 2 else hx(0x1c4a9a), [('Hips', .8), ('UpperLegL', .1), ('UpperLegR', .1)], lambda I, J_: I * .3)
    cuffs(b, 0xe0b040, .056, 0x1c8a8a, legr=.066); pads(b, .07, 0xe0b040, 0x1c4a9a); weapon(b, 'halberd', c=0xe0b040, L=1.05); act(b).save()

def jiang(name, c, trim, eye, robec, iron):
    b = human(name, 1.9 if iron else 1.95, wide=1.08, attack='raise', idle='raise', run='raise', tris=3600, res=115); s, J = b.k, b.J; g = skin(c, 10, d=trim) if iron else (lambda p: mix(hx(0x7a1820), hx(0xc83030), sm(.0, .16, cells(p, 9))[:, None])); flesh(b, g, chest=.175, waist=.135, uarm=.058, larm=.054, thigh=.09, shin=.062, hand=.06, neck=.06, musc=1.1, claw=(0x1a1a1e, 0xb8c0c8) if iron else (0x3a0a0c, 0xffc0a0)); skull(b, g, .122, jaw=.95, brow=.028, wide=.9, tall=1.08); eyes(b, .36, .04, .86, .15, eye, None); fangs(b, -.6, .95, 4, .26, .3)
    robe(b, robec, mix(hx(robec), V(0, 0, 0), .45), y0=1.30, y1=.34, r=(.19, .155, .20, .27), jag=.10, sleeve=0, trim=trim); belt(b, 1.03, .165, .05, trim, eye); o, R = b.hc, b.hr
    b.lathe([(1.12 * R, .50 * R), (1.02 * R, .62 * R), (.95 * R, 1.0 * R), (.02 * R, 1.12 * R)], 'Head', [trim, robec, robec, robec], 16, o, 1.05); b.ball(o + V(0, 1.2, 0) * R, .12 * R, 'Head', eye, 8)
    b.sheet(np.array([[o + V(x * .20, .72 - 1.0 * t, 1.12 + .06 * S(t * 3)) * R for x in (-1, 0, 1)] for t in np.linspace(0, 1, 6)]), lambda x, y: hx(0xd02a1a) if .3 < y < .7 and int(x * 9) % 2 else hx(0xf0d860), 'Head', lambda I, J_: I * .25)
    if iron: pads(b, .1, 0x5a626c, 0x3a4048, 3); cuffs(b, 0x5a626c, .066, 0x3a4048); [b.ball(J('Chest') + V(x, y, .145) * s, .012 * s, 'Chest', 0xb8c0c8, 6) for x in (-.08, 0, .08) for y in (.05, -.05)]; [chainlink(b, J('Hand' + i) + V(0, 0, 0), .055 * s, 'LowerArm' + i, 0x7a828c, 8, .012 * s, 1) for i in 'LR']
    else: [b.horn(J(w) + V(S(a) * .1, .02, C(a) * .1) * s, (S(a), .4, C(a)), .12 * s, .016 * s, w, (0x6a0c14, 0xff8a6a), n=4) for w in ('Chest', 'Torso') for a in np.arange(5) * 1.25 + .4]
    return b
@make
def ironjiang(): b = jiang('ironjiang', 0x7a828c, 0x4a525c, 0xffd040, 0x2c3440, True); hop(b); b.save()
@make
def bloodjiang(): b = jiang('bloodjiang', 0xa82028, 0xd8a040, 0xfff080, 0x4a0c14, False); hop(b); b.save()

def hop(b):
    """두 팔을 뻗고 뛰는 강시"""
    s = b.k; A = lambda u=0, v=0: {'UpperArmL': rot(y=-1.45 + u, z=0) @ rot(x=.0), 'UpperArmR': rot(y=1.45 - u, z=0), 'LowerArmL': rot(y=-.05), 'LowerArmR': rot(y=.05)}; tw = lambda a: {'UpperArmL': rot(z=a), 'UpperArmR': rot(z=-a)}
    def f(ty, tz, pitch=0., arm=0., knee=0., head=0.):
        o = A(); o['UpperArmL'] = rot(x=-arm) @ o['UpperArmL']; o['UpperArmR'] = rot(x=-arm) @ o['UpperArmR']; o['Head'] = rot(x=head); 
        for i in 'LR': o['UpperLeg' + i] = rot(x=-knee); o['LowerLeg' + i] = rot(x=2 * knee); o['Foot' + i] = rot(x=-knee)
        return V(0, ty * s, tz * s), rot(x=pitch), o, {}
    b.clip('idle', 1.8, lambda t: f(-.008 + .008 * S(TAU * t), 0, .02 * S(TAU * t), .04 * S(TAU * t), .10, .05 * S(TAU * t)), True, 8)
    b.clip('run', .55, lambda t: (lambda u: f(.34 * u - .06 * (1 - u) ** 4, 0, .10 * u, .12 * u, .5 * (1 - u) ** 3 + .25 * u))(np.sin(np.pi * t)), True, 18)
    b.clip('attack', .85, lambda t: f(.22 * bump(t, .25, .45, .6), .45 * bump(t, .25, .55, .95), .35 * bump(t, .3, .55, .95) - .2 * bump(t, 0, .2, .4), .9 * bump(t, 0, .3, .55) - .3 * bump(t, .4, .6, .9), .35 * bump(t, .0, .2, .4)))
    b.clip('hit', .4, lambda t: f(-.02, -.12 * bump(t, 0, .3, 1), -.25 * bump(t, 0, .3, 1), .2 * bump(t, 0, .3, 1), .1, -.2 * bump(t, 0, .3, 1)))
    b.clip('death', 1.0, lambda t: (lambda u: (lambda q: (q[0] + V(0, -.80 * s * u, -.35 * s * u), rot(x=-1.5 * u), q[2], {}))(f(0, 0, 0, 0, 0)))(float(ease(sm(.1, .7, t)) ** 1.6)))

@make
def harpy():
    b = human('harpy', 1.8, leg=.95, wide=.9, hip=.95, attack='kick', idle='idle', tris=4200, res=125, lean=.18); s, J = b.k, b.J; fe = lambda p: mix(hx(0x6a4a34), hx(0xb08a5a), (.5 + .5 * S(p[:, 1] * 55 + 2 * noise(p, 12)))[:, None]); flesh(b, fe, 0xd8c098, chest=.135, waist=.11, pelvis=.125, uarm=.035, larm=.03, thigh=.09, shin=.036, hand=0, musc=.5, foot=0, neck=.045); b.prims = [p for p in b.prims if not any('LowerArm' in w[0] or ('UpperArm' in w[0]) for w in p[3])]
    skull(b, 0xe8c8a8, .115, jaw=.68, wide=.84, tall=1.08); eyes(b, .36, .04, .86, .19, 0xffb020, slit=.4); b.horn(b.hc + V(0, -.22, .92) * b.hr, (0, -.3, 1), .06 * s, .024 * s, 'Head', (0xd89030, 0xf0c060), (0, -.6, 0), 5)
    for i in range(40): a = .85 + 4.6 * ((i * .618) % 1); y = i / 40; b.horn(b.hc + V(S(a) * .75, .85 - 1.1 * y, C(a) * .78) * b.hr, (S(a) * .7, .3 - y * .5, C(a) * .9 - .4), (.2 + .06 * S(i) ** 2) * s, .035 * s, 'Head', [(0x7a2a24, 0xe08a4a), (0x4a3426, 0xb08a5a)][i % 2], (0, -.5, -.2), 5, 4, .35)
    for i, q in (('L', 1), ('R', -1)):
        f = J('Foot' + i); 
        for a in (-.5, 0, .5, np.pi): b.tube([f, f + V(S(a) * .05, -.02, C(a) * .06) * s, f + V(S(a) * .1, -.045, C(a) * .12) * s], V(.022, .018, .012) * s, 'Foot' + i, 0xd8a040, 6); b.horn(f + V(S(a) * .1, -.045, C(a) * .12) * s, (S(a), -.1, C(a)), .06 * s, .014 * s, 'Foot' + i, (0x2a2018, 0x8a7a60), (0, -.5, 0), 4)
    b.tl = {}; wings(b, 1.12, at=(.10, .05, -.03), c=[0x6a4a34, 0x9a7048, 0xe8d0a0], tip=0xe8d0a0, kind='bird', rise=.22, sweep=.12); [b.sheet(np.array([[J('Hips') + V((x + w) * .035, -.02 - t * .12, -.09 - t * .38) * s for w in (-.7, .7)] for t in np.linspace(0, 1, 4)]), lambda u, v: mix(hx(0x6a4a34), hx(0xe8d0a0), u), 'Hips', lambda I, K: I * .2) for x in (-2, -1, 0, 1, 2)]
    b.ext = lambda c, t: flap(t, .55, 2 if c in ('run', 'idle', 'attack') else 1, .15); act(b).save()

@make
def alraune():
    b = human('alraune', 2.1, wide=.86, hip=.9, attack='cast', idle='idle', run='idle', boss=1, tris=6500, res=130); s, J = b.k, b.J; g = 0x7ab05a; flesh(b, 0x5a9a44, chest=.13, waist=.10, uarm=.038, larm=.034, thigh=.06, shin=.04, hand=.04, musc=.5, foot=0, neck=.04, armc=g); b.prims = [p for p in b.prims if not any('Leg' in w[0] for w in p[3])]; borrow(b, 's_ami', paint(0xd8ecc0, 0xc83a6a)); H = J('Hips')[1]
    b.ell(J('Chest') + V(0, -.05, .06) * s, V(.11, .06, .055) * s, 'Chest', 0x5a9a44, .05); 
    for r in range(3):   # 겹꽃잎이 허리를 감싼다
        for i in range(9):
            a = (i + r * .5) * TAU / 9; d = V(S(a), 0, C(a)); P = []; out = .50 + .16 * r; up = (.30, .10, -.10)[r]; sd = V(C(a), 0, -S(a))
            for t in np.linspace(0, 1, 6): w = .17 * S(np.pi * (.12 + .80 * t)) ** .8; c = V(0, H / s - .12, .03) + d * (.06 + out * t) + V(0, up * S(t * 1.8) * 1.0 - .10 * t * t * (1 + r), 0); P.append([(c - sd * w) * s, (c + V(0, -.03, 0)) * s, (c + sd * w) * s])
            b.sheet(np.array(P), lambda x, y, r=r: mix(hx((0xffd0dc, 0xf06a9a, 0xc02a6a)[r]), hx((0xff7aa8, 0xc8285a, 0x7a1040)[r]), x), 'Hips', lambda I, K: I * .12)
    for i in range(9): a = i * TAU / 9 + .2; b.tube([V(0, H - .15 * s, .03 * s), V(S(a) * .14, .55, C(a) * .14) * s, V(S(a) * .36, .10, C(a) * .36) * s, V(S(a + .3) * .62, .03, C(a + .3) * .62) * s, V(S(a + .5) * .85, .05, C(a + .5) * .85) * s], V(.07, .06, .05, .035, .006) * s, 'Root0' if 'Root0' in b.bones else 'Hips', (0x3a6a2a, 0x6a4a2a), 6)
    for i in range(7): a = (i - 3) * .55; b.horn(b.hc + V(S(a) * .8, .75, C(a) * .8) * b.hr, (S(a), .8, C(a)), .15 * s, .05 * s, 'Head', (0xffe0ea, 0xe03a7a), (0, .3, 0), 5, 5, .4)
    for i, q in (('L', 1), ('R', -1)):
        A, L_ = J('LowerArm' + i), J('Hand' + i); b.tube([mix(A, L_, t) + V(0, C(t * 14) * .045, S(t * 14) * .045) * s for t in np.linspace(-.6, 1, 16)], .012 * s, 'LowerArm' + i, 0x2a6a2a, 5); [b.horn(mix(A, L_, t) + V(0, C(t * 14) * .05, S(t * 14) * .05) * s, (0, C(t * 14), S(t * 14)), .05 * s, .01 * s, 'LowerArm' + i, (0x2a5a2a, 0xd8b0a0), n=3) for t in np.linspace(0, 1, 5)]
    act(b).save()
if __name__ == '__main__':
    import cast, wild; M = cast.MAKE
    for n in sys.argv[1:] or list(M): M[n]()
