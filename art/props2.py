"""What the other four places are made of: jungle, mine, night town, storm castle."""
import props as P1
from props import *
RR = lambda k: np.random.default_rng(k)
def glowb(m, p, r_, col, g=1., mat='glaze'): m.put(ball((r_, r_ * 1.15, r_), 5, p), mat, col, glow=g, wear=0, vary=0, ao=.2)
# ---------------------------------------------------------------- Rootwater
def jungle(seed=0, h=5.4):
    """a giant of the forest: buttress roots, a pale trunk, flat crowns one above another, creepers"""
    r = RR(seed + 900); m = Prop(f'jungle{seed}'); b = r.normal(size=2) * .18; P = lambda t: A(b[0] * np.sin(t * 2.4) * h * .3, t * h, b[1] * np.sin(t * 2.) * h * .3); w = lambda V: np.clip(V[:, 1] / h, 0, 1) ** 2 * .3
    m.put(tube([P(t) for t in (0, .12, .35, .6, .82)], [.30, .21, .17, .14, .08], 10, 10).noise(.02, 3, 2, seed), 'bark', '#7a6b52', uvrot=True, dens=.6, wind=w, col2='#5d7434', pat=lambda V: np.clip(noise3(V, 2.4, seed) * .9 - V[:, 1] / h * .4 + .25, 0, 1))
    for i in range(6): a = i / 6 * 6.283 + r.random() * .5; c = A(np.sin(a), 0, np.cos(a)); L = r.uniform(.5, .85); m.put(tube([c * .10 + A(0, .95, 0), c * .26 + A(0, .42, 0), c * L * .72 + A(0, .12, 0), c * L + A(0, -.08, 0)], [.05, .10, .085, .03], 6, 8).warp(lambda V: V), 'bark', '#6d5e47', uvrot=True, dens=.7, col2='#5d7434', pat=lambda V: np.clip(noise3(V, 3, 2) + .1, 0, 1))
    cs = []; 
    for i in range(7):
        t = .5 + .48 * i / 6; a = i * 2.4 + r.random(); L = h * (.30 - .16 * (i / 6)) * r.uniform(.8, 1.2); p = P(min(t, .82)); e = p + A(np.sin(a) * L, h * .07 + (t - .7) * h * .3, np.cos(a) * L); m.put(tube([p, (p + e) / 2 + A(0, .1, 0), e], [.07, .05, .02], 6, 6), 'bark', '#6d5e47', uvrot=True, dens=.8, wind=w); R_ = r.uniform(.62, .95) * h / 5.4; cs.append((tuple(e + A(0, .08, 0)), (R_, .26, R_))); cs.append((tuple(e + A(r.normal() * .3, .24, r.normal() * .3)), (R_ * .6, .2, R_ * .6)))
        if fine():
            for k in range(3): q = e + A(r.normal() * R_ * .5, .05, r.normal() * R_ * .5); l = r.uniform(.5, 1.3); m.put(tube([q, q + A(r.normal() * .08, -l * .5, r.normal() * .08), q + A(r.normal() * .1, -l, r.normal() * .1)], .010, 4, 5), 'leaf', '#4a6a2a', wind=.6, wear=0)
    for c, s in cs[::2]: m.put(ball((s[0] * .86, s[1] * .6, s[2] * .86), 5, c).noise(.08, 2, 2, seed), 'leaf', '#2f5524', wind=.35, wear=0, dens=2.2)
    leaves(m, cs, 2500, .088, '#2f5a24', '#9abb48', seed, .5, .56, up=.12); return m
def palm(seed=0, h=3.2):
    r = RR(seed + 930); m = Prop(f'palm{seed}'); b = A(r.normal() * .5, 0, r.normal() * .5); P = lambda t: b * t ** 1.8 + A(0, h * t, 0); w = lambda V: np.clip(V[:, 1] / h, 0, 1) ** 2 * .5; m.put(tube([P(t) for t in np.linspace(0, 1, 8)], [.13, .1, .085, .08, .075, .07, .07, .06], 9, 16).warp(lambda V: V * np.c_[1 + .0 * V[:, 0], np.ones(len(V)), np.ones(len(V))]), 'bark', '#8a7354', uvrot=False, dens=1.1, wind=w); top = P(1.)
    for i in range(13): # a frond is a rib with blades down both sides, folded like a roof and hanging at the tip; the young ones stand up in the middle
        young = i >= 10; a = (i - 10) * 2.1 + .5 if young else i / 10 * 6.283 + r.random() * .35; c = A(np.sin(a), 0, np.cos(a)); s_ = np.cross([0, 1, 0], c); L = r.uniform(.7, .95) if young else r.uniform(1.25, 1.65); up = r.uniform(.9, 1.15) if young else r.uniform(.3, .8); dn = .35 if young else .95
        Q = lambda t: top + c * L * t * (1 - .14 * t) * (.62 if young else 1.) + A(0, up * np.sin(t * 2.15) - dn * t ** 2.3, 0); n = (15 if fine() else 8) - 3 * young; V, F, U, cv = [], [], [], []
        for k in range(n):
            t = (k + .8) / (n + .6); q = Q(t); d = Q(min(1., t + .03)) - Q(t - .03); d /= np.linalg.norm(d); l = (.13 + .40 * np.sin(np.clip(t * .95 + .1, 0, 1) * PI) ** .75) * r.uniform(.9, 1.1); w_ = (.062 if fine() else .11) * (1 - .35 * t)
            for g in (-1, 1):
                e = s_ * g * .80 + d * (.42 + .5 * t); e /= np.linalg.norm(e); mid = q + e * l * .42 + A(0, .045 * l, 0); tip = q + e * l - A(0, l * (.34 + .3 * t), 0); o = len(V); V += [q - d * w_ * .35, mid - d * w_, mid + d * w_, tip, q + d * w_ * .35]; U += [[0, 0], [-w_, l * .42], [w_, l * .42], [0, l], [0, 0]]; F += ([[o, o + 1, o + 2], [o, o + 2, o + 4], [o + 1, o + 3, o + 2]] if g > 0 else [[o, o + 2, o + 1], [o, o + 4, o + 2], [o + 1, o + 2, o + 3]]); b_ = .25 * t + .25 * young; cv += [b_, b_ + .35, b_ + .35, b_ + .75, b_]
        M = Mesh(V, F, U); M.flip() if fnorm(M.V, M.F)[:, 1].sum() < 0 else 0; m.put(M, 'leaf', '#2c5a24', col2='#a9c24a', pat=lambda V, cv=np.clip(np.array(cv), 0, 1): cv if len(cv) == len(V) else np.full(len(V), .5), wind=lambda V, t0=top: .4 + np.clip(np.linalg.norm(V - t0, axis=1) * .5, 0, .6), wear=0, crease=180, dens=2, vary=.06)
        m.put(tube([Q(t) for t in np.linspace(0, .97, 6)], [.022, .016, .006], 4, 7 if fine() else 4), 'leaf', '#93a344', wind=lambda V, t0=top: .4 + np.clip(np.linalg.norm(V - t0, axis=1) * .5, 0, .6), wear=0)
    [m.put(ball(.075, 4, top + A(np.sin(a) * .11, -.08, np.cos(a) * .11)), 'wood', '#7a4a22', wind=.5) for a in (0, 2.1, 4.2)]; return m
def fern(seed=0, h=.42, name='fern'):
    r = RR(seed + 950); m = Prop(f'{name}{seed}'); N = 9 if fine() else 6
    for i in range(N):
        a = i / N * 6.283 + r.random() * .4; c = A(np.sin(a), 0, np.cos(a)); s_ = np.cross([0, 1, 0], c); L = h * r.uniform(1., 1.5); V, F, U, cv = [], [], [], []; n = 8 if fine() else 5
        for k in range(n + 1): t = k / n; q = c * L * t + A(0, h * np.sin(t * 2.3) * .95 + .01, 0); wd = .11 * (1 - t) ** .7 * (1 if k % 2 else .5) + .004; V += [q - s_ * wd, q + A(0, .012, 0), q + s_ * wd]; U += [[-wd, t * L], [0, t * L], [wd, t * L]]; cv += [t] * 3
        for k in range(n): o = k * 3; F += [[o, o + 1, o + 4], [o, o + 4, o + 3], [o + 1, o + 2, o + 5], [o + 1, o + 5, o + 4]]
        M = Mesh(V, F, U); M.flip() if fnorm(M.V, M.F)[:, 1].sum() < 0 else 0; m.put(M, 'leaf', '#2c5420', col2='#93b845', pat=lambda V, cv=np.array(cv): cv if len(cv) == len(V) else np.full(len(V), .5), wind=lambda V: np.clip(np.hypot(V[:, 0], V[:, 2]) * 1.2, 0, .9), wear=0, crease=180, dens=3)
    return m
def taro(seed=2):
    r = RR(seed + 960); m = Prop(f'bush{seed}')
    for i in range(8):
        a = i * 2.4; c = A(np.sin(a), 0, np.cos(a)); L = r.uniform(.2, .42); H = r.uniform(.25, .5); e = c * L + A(0, H, 0); m.put(tube([(0, 0, 0), c * L * .5 + A(0, H * .75, 0), e], [.014, .010, .006], 4, 5), 'leaf', '#4f7a2e', wind=lambda V: V[:, 1], wear=0); R_ = r.uniform(.15, .22); s_ = np.cross([0, 1, 0], c)
        def f(u, v, e=e, c=c, s_=s_, R_=R_): t = v; w = np.sin(np.clip(t, 0, 1) ** .7 * PI) ** .8 * R_ * .9; x = (u - .5) * 2 * w; q = e[None, None] + c[None, None] * ((t - .3) * R_ * 2.2)[..., None] + s_[None, None] * x[..., None]; q[..., 1] += -.35 * R_ * t ** 2 * 2 - np.abs(u - .5) * .10 + .02; return q
        m.put(sheet(f, 5, 6, .004), 'leaf', '#2f6a2a', col2='#a9cc5a', pat=lambda V, e=e, s_=s_: np.clip(1 - np.abs((V - e) @ s_) * 16, 0, 1) * .7 + .15, wind=lambda V: np.clip(V[:, 1] * 1.4, 0, .8), wear=0, dens=2.5)
    return m
def heli(seed=0, cols=('#d8432a', '#eeb23c')):
    """heliconia: tall paddle leaves and hanging claws of red and gold"""
    r = RR(seed + 965); m = Prop(f'heli{seed}'); up = lambda V: np.clip(V[:, 1] * 1.1, 0, .9)
    for i in range(7):
        a = i * 2.4 + r.random() * .4; c = A(np.sin(a), 0, np.cos(a)); s_ = np.cross([0, 1, 0], c); H = r.uniform(.42, .72); e = c * r.uniform(.10, .2) + A(0, H * .5, 0); L = r.uniform(.42, .6); m.put(tube([(0, -.02, 0), e * A(.6, .6, .6), e], [.014, .011, .008], 4, 4), 'leaf', '#5a8a34', wind=up, wear=0)
        def f(u, v, e=e, c=c, s_=s_, L=L): w = np.sin(np.clip(v * .96 + .02, 0, 1) * PI) ** .7 * .085; x = (u - .5) * 2 * w; q = e[None, None] + c[None, None] * (v * L * .62)[..., None] + s_[None, None] * x[..., None]; q[..., 1] += L * .75 * np.sin(v * 2.1) * (1 - .35 * v) - np.abs(u - .5) * .07; return q
        m.put(sheet(f, 5, 7, .004), 'leaf', '#2c6428', col2='#9fc850', pat=lambda V, e=e, s_=s_: np.clip(1 - np.abs((V - e) @ s_) * 40, 0, 1) * .8 + .12, wind=up, wear=0, dens=2.5)
    for i in range(3 if fine() else 2):
        a = i * 2.1 + .5; c = A(np.sin(a), 0, np.cos(a)); H = r.uniform(.5, .68); P = lambda t: c * (.05 + .16 * t ** 1.6) + A(0, H * t - .12 * t ** 3, 0); m.put(tube([P(t) for t in (0, .35, .7, 1.)], [.013, .011, .010, .005], 5, 6), 'leaf', '#c8502c', wind=up, wear=0); s_ = np.cross([0, 1, 0], c)
        for k in range(6): t = .48 + k * .10; q = P(min(t, 1.)); d = (s_ * (1 if k % 2 else -1) * .8 + c * .35 + A(0, .35, 0)); d = d / np.linalg.norm(d); l = .13 * (1.15 - .5 * (k / 6)); m.put(tube([q, q + d * l * .5 + A(0, -.006, 0), q + d * l + A(0, .03, 0)], [.022, .019, .002], 5, 5, flat=.6), 'leaf', cols[0], col2=cols[1], pat=lambda V, q=q, l=l: np.clip(np.linalg.norm(V - q, axis=1) / l * 1.5 - .65, 0, 1), wind=up, wear=0)
    return m
def mlog(seed=0):
    """a giant that came down long ago: moss along its back, ferns in the break, shelves of fungus"""
    r = RR(seed + 966); m = Prop(f'mlog{seed}'); L = 1.5; m.put(tube([(-L * .5, .15, .03), (-L * .2, .17, -.02), (L * .18, .16, .02), (L * .5, .13, -.02)], [.17, .165, .15, .13], 14, 14, caps=(0, 0)).noise(.018, 5, 3, seed), 'bark', '#6a563e', uvrot=True, col2='#64862e', pat=lambda V: np.clip((V[:, 1] - .19) * 9 + noise3(V, 5, 3) * 1.1, 0, 1), dens=1.2, crease=60)
    for q, x, R_ in ((-1, -L * .5, .155), (1, L * .5, .12)): m.put(lathe([(R_ * .55, -.10), (R_ * .62, -.02), (R_ * 1.02, .0)], 14).rot('z', -q * PI / 2).move(x, .15 if q < 0 else .13, .03 * -q), 'wood', '#8a6a44', col2='#3a2a1a', pat=lambda V, x=x, q=q: np.clip((x - V[:, 0]) * q * 12, 0, 1))
    m.put(tube([(-.1, .28, 0), (-.16, .46, .06), (-.14, .60, .14)], [.05, .035, .012], 7, 5).noise(.008, 8), 'bark', '#6a563e', uvrot=True)
    for i in range(7): x = r.uniform(-.6, .55); g = r.uniform(.05, .095); m.put(lathe([(.002, -.016), (g * .8, -.008), (g, .004), (g * .7, .018), (.002, .024)], 10, (1, .72)).move(x, .13 + r.uniform(-.02, .09), .165), 'plain', '#d9873a', col2='#f3dcae', pat=lambda V, x=x, g=g: np.clip((np.hypot(V[:, 0] - x, (V[:, 2] - .165) / .72) / g - .72) * 5, 0, 1), wear=0)
    for i in range(5): m.put(ball((.10, .05, .09), 4, (r.uniform(-.65, .6), .30, r.uniform(-.06, .06))).noise(.02, 9), 'moss', '#7c9a3a', wear=0)
    return m
def roots(seed=0):
    """roots of the big trees, up out of the ground and down again"""
    r = RR(seed + 967); m = Prop(f'roots{seed}')
    for i in range(5):
        a = r.uniform(-.5, .5) + i * .22; x, z = r.uniform(-.5, .1), r.uniform(-.45, .45); L = r.uniform(.6, 1.1); c, s_ = A(np.cos(a), 0, np.sin(a)), A(-np.sin(a), 0, np.cos(a)); P = [A(x, 0, z) + c * L * t + s_ * .10 * np.sin(t * 7 + i) + A(0, .085 * np.sin(t * PI * (1 + i % 2)) ** 2 - .035 * (t < .02 or t > .98), 0) for t in np.linspace(0, 1, 8)]; w = r.uniform(.035, .06); m.put(tube(P, [w * .8, w * 1.1, w, w * 1.05, w * .9, w * .7, w * .5, w * .2], 7, 14).noise(.006, 9, 2, i), 'bark', '#6e5a42', uvrot=True, col2='#6f8a3a', pat=lambda V: np.clip((V[:, 1] - .05) * 12 + noise3(V, 5, 4) * .7, 0, 1), dens=1.1, crease=60)
    return m
def lilies(seed=0):
    r = RR(seed + 970); m = Prop(f'lilies{seed}')
    for i in range(7):
        x, z = r.normal(size=2) * .38; R_ = r.uniform(.10, .19); a0 = r.random() * 6; pts = [(np.sin(a) * R_, np.cos(a) * R_) for a in np.linspace(a0 + .22, a0 + 6.06, 14)] + [(0, 0)]; m.put(extrude(pts, .012, .003).rot('x', -PI / 2).move(x, .012 + .004 * i, z), 'leaf', '#3a6a2c', col2='#8fb84a', pat=lambda V, x=x, z=z: np.clip(1 - np.hypot(V[:, 0] - x, V[:, 2] - z) * 7, 0, 1), wear=0, dens=3)
        if i % 3 == 0: [m.put(ball((.018, .010, .045), 3).rot('x', -.7).move(0, .035, .03).rot('y', k * 6.283 / 7).move(x + .03, .02, z), 'leaf', '#f0dce0' if i else '#f4e6b8', wear=0) for k in range(7)]; m.put(ball(.02, 3, (x + .03, .05, z)), 'leaf', '#eebf3a', wear=0)
    return m
def reed(seed=0): return P1.tuft(seed, ('#46602c', '#b9ab58'), 13, .62, .016, None, 'reed')
def idol():
    """a river guardian in old stone: turtle-faced, moss-backed, water running from its hands"""
    m = Prop('idol'); st = '#7c7868'; ms = lambda V: np.clip((V[:, 1] - .9) * .8 + noise3(V, 2.4, 3) * 1.1, 0, 1); m.put(box(1.3, .3, 1.2, .05, 2, (0, .1, 0)).noise(.02, 3), 'masonry', st, col2='#5d7a34', pat=ms, dens=1.2, wear=1.); m.put(boxuv(chip(ball((.52, .62, .46), 9, pw=3.2), RR(3), (1, 1.2, .9), 10, .8, .97).noise(.02, 4)).move(0, .8, 0), 'rock', st, col2='#5d7a34', pat=ms, wear=1.2, dens=1.2); m.put(boxuv(ball((.44, .38, .42), 9, (0, 1.58, .10), 2.8).noise(.015, 4)), 'rock', st, col2='#5d7a34', pat=lambda V: np.clip((V[:, 1] - 1.72) * 5 + noise3(V, 3) * .7, 0, 1), wear=1.2, dens=1.2)
    for q in (-1, 1): m.put(ball((.10, .12, .06), 6, (q * .19, 1.62, .48)), 'rock', '#5a5648'); glowb(m, (q * .19, 1.62, .515), .045, '#7fe0c0', .9); m.put(ball((.14, .3, .16), 6, (q * .5, .72, .26)).noise(.01, 5), 'rock', st, wear=1.2, dens=1.4); m.put(ball((.13, .09, .16), 5, (q * .24, .62, .5)), 'rock', st, wear=1.2)
    m.put(extrude([(-.2, 0), (.2, 0), (.1, -.13), (-.1, -.13)], .08, .02).move(0, 1.45, .50), 'rock', '#8a8674', wear=1.); m.put(lathe([(.001, .5), (.26, .52), (.3, .62), (.24, .62), (.2, .56), (.001, .55)], 18).move(0, 0, .52), 'rock', '#8a8674', dens=1.6, wear=1.); m.put(lathe([(.001, .60), (.22, .60)], 14).move(0, 0, .52), 'glaze', '#3a7a78'); 
    for i in range(6): a = i / 6 * PI - PI / 2; m.put(box(.12, .16, .08, .02, 1).move(0, .42, 0).rot('z', -a * .8).move(0, 1.52, .06), 'rock', '#6d6a5a', wear=1.)
    leaves(m, [((-.3, 1.05, -.3), (.24, .14, .2)), ((.28, 1.95, -.05), (.2, .1, .2))], 140, .06, '#3f6a28', '#98bc48', 4, .3); return m
def ruin(seed=0):
    r = RR(seed + 980); m = Prop(f'ruin{seed}'); st = '#86806e'; ms = lambda V: np.clip(noise3(V, 2.2, seed) * 1.2 + .1, 0, 1)
    if seed == 0:
        for x, h in ((-.75, 1.5), (.1, 2.1), (.95, .8)): m.put(lathe([(.24, 0), (.24, .12), (.17, .16), (.16, h * .6), (.15, h)], 12, sm=False).noise(.012, 4).move(x, 0, 0), 'masonry', st, col2='#5d7a34', pat=ms, dens=1.5, wear=1.); m.put(box(.42, .12, .42, .03, 1, (x, .04, 0)), 'rock', st, dens=1.4, wear=1.)
        m.put(box(1.3, .2, .34, .03, 2).rot('z', -.32).move(-.36, 1.88, 0), 'rock', '#918b78', col2='#5d7a34', pat=ms, dens=1.4, wear=1.); m.put(lathe([(.15, 0), (.15, .7)], 12).rot('z', PI / 2).rot('y', .5).move(1.3, .14, .5), 'masonry', st, col2='#5d7a34', pat=ms, dens=1.5, wear=1.)
    else:
        for i in range(5): m.put(box(.5, .3, .4, .03, 1).rot('y', r.normal() * .1).move(-.9 + i * .46, .12 + .3 * (i % 2 == 0) * (i < 4), 0), 'rock', mix(st, '#6a6658', r.random()), col2='#5d7a34', pat=ms, dens=1.4, wear=1.)
        for i in range(3): m.put(box(.48, .28, .38, .03, 1).rot('y', r.normal() * .2).move(-.7 + i * .48, .44, 0), 'rock', st, col2='#5d7a34', pat=ms, dens=1.4, wear=1.)
    leaves(m, [((-.7, .3, .1), (.3, .14, .22)), ((.5, .2, .2), (.3, .12, .2))], 120, .06, '#3f6a28', '#98bc48', seed, .3); return m
def thatch(m, W, D, y, H, over=.34, n=5, col=('#b8924c', '#8a6a34'), seed=0):
    """a deep roof laid in courses: every one ends in cut straw, a tied roll along the top"""
    r = RR(seed + 88); hw = W / 2 + over * .8; run = D / 2 + over; drop = H + over * H / (D / 2) * .8
    for q in (-1, 1):
        for i in range(n):
            a, b = i / n, min(1.06, (i + 1.35) / n); ph = r.random() * 6
            def f(u, v, a=a, b=b, ph=ph, i=i): t = a + (b - a) * v; w = hw * (.985 + .03 * i / n); e = v ** 3; jag = (np.sin(u * 61 + ph) * .5 + np.sin(u * 133 + ph * 2) * .5) * .018 * e; return np.stack([(u - .5) * 2 * w, y + H - drop * t ** 1.08 + .045 * (n - i) / n * 0 + .055 * e - .03 * np.abs(u * 2 - 1) ** 4 + jag, q * (run * (t + .012 * np.sin(u * 40 + ph) * e))], -1)
            M = sheet(f, 40, 7, .075); m.put(M if q > 0 else M.flip(), 'thatch', mix(col[0], col[1], (i / n) * .55 + r.random() * .15), dens=1.5, wear=.9, crease=50, grad=(.72, 1.12), vary=.16)
    m.put(tube([(-hw - .05, y + H + .03, 0), (0, y + H + .055, 0), (hw + .05, y + H + .03, 0)], .095, 10, 14), 'thatch', '#7a5c2c', dens=2.2, wear=.8); [m.put(ring(.105, .016, 12, 5).rot('z', PI / 2).move(x, y + H + .045, 0), 'rope', '#d8c08a') for x in np.linspace(-hw * .85, hw * .85, 5)]
    for q in (-1, 1):
        for x in (-hw * .55, hw * .15, hw * .7): m.put(tube([(x, y + H + .1, 0), (x + .02, y + H - drop * .34 + .13, q * run * .34), (x + .03, y + H - drop * .56 + .12, q * run * .56)], .02, 6, 6), 'wood', '#5f4a30')
    [beam(m, (q2 * hw * .93, y + H - .05, 0), (q2 * hw * .93, y + H - drop + .1, q * run * .93), .06, .06, '#5f4a30') for q in (-1, 1) for q2 in (-1, 1)]
def hut(name='hut', seed=0):
    """a fisher's house on stilts under deep thatch"""
    m = Prop(name); [m.put(tube([(x * .72, -.5, z * .55), (x * .66, .62, z * .5)], [.06, .05], 7, 2), 'wood', '#5f4a30', dens=1.6) for x in (-1, 0, 1) for z in (-1, 1)]; m.put(box(1.75, .07, 1.5, .012, 1, (0, .6, .08)), 'planks', '#86683f', dens=1.6, wear=1.); m.put(box(1.3, .66, .95, .012, 1, (0, .96, -.08), 3), 'planks', '#9a7a4a', uvrot=True, dens=1.4, vary=.14, wear=.8)
    [beam(m, (x * .65, .63, z * .48 - .08), (x * .65, 1.3, z * .48 - .08), .08, .08, '#5f4a30') for x in (-1, 1) for z in (-1, 1)]; gable(m, 1.38, 1.0, 1.26, .66, .05, .03, '#6f5636', 'planks', .02); thatch(m, 1.4, 1.05, 1.34, .72, .3); window(m, .3, 1.0, .40, .26, .26, 'z', 1., 1, None); m.put(box(.34, .52, .03, .01, 1, (-.28, .89, .40)), 'cloth', '#2f5a4a', dens=2.4)
    for i in range(6): m.put(box(.26, .03, .06, .006, 1, (-.28, .52 - i * .13, .86 + i * .05)), 'wood', '#6f5636')
    [m.put(tube([(q * .12 - .28, .6, .84), (q * .12 - .28, -.2, 1.14)], .018, 5, 2), 'wood', '#6f5636') for q in (-1, 1)]; beam(m, (-.85, .9, .82), (.85, .9, .82), .035, .035, '#6f5636'); [beam(m, (x, .62, .82), (x, .92, .82), .035, .035, '#6f5636') for x in (-.85, .1, .85)]; lantern(m, .66, 1.06, .9, 1.1); m.put(sheet(lambda u, v: np.stack([.9 + 0 * u, .85 - v * .5 - .1 * np.sin(u * PI), -.4 + u * .9], -1), 7, 5, .008), 'net' if False else 'rope', '#c9b98a', dens=1.4, wind=.1); return m
def canoe():
    m = Prop('canoe'); m.put(sheet(lambda u, v: np.stack([(u - .5) * 1.9, .02 + .16 * np.abs(v * 2 - 1) ** 1.6 + .16 * np.abs(u * 2 - 1) ** 3, (v - .5) * .46 * np.sqrt(np.maximum(0, 1 - np.abs(u * 2 - 1) ** 2.4)) + 0], -1), 18, 9, .03), 'wood', '#7a5232', col2='#c9b070', pat=lambda V: (np.abs(np.abs(V[:, 0]) - .62) < .05) * .8, dens=1.4, wear=1.); [m.put(box(.06, .02, .36, .005, 1, (x, .15, 0)), 'planks', '#9a7448') for x in (-.35, .3)]; m.put(tube([(-.6, .2, .1), (.55, .22, -.12)], .014, 5, 2), 'wood', '#a88a58'); m.put(ball((.10, .012, .05), 4, (.62, .22, -.13)), 'wood', '#a88a58'); return m
def jetty(): 
    m = Prop('jetty'); r = RR(4); [m.put(box(.17, .035, .8, .008, 1).rot('y', r.normal() * .03).move((i - 4.5) * .185, .1 + r.normal() * .004, 0), 'planks', '#8a6c44', dens=2, wear=1., vary=.18) for i in range(10)]; [m.put(tube([(x, -.7, z), (x, .32, z)], [.05, .04], 7, 2, caps=(2, 2)), 'wood', '#6a5236', dens=1.5) for x in (-.85, .85) for z in (-.38, .38)]; return m
def pool_walk():
    """the walk that carries the road over the pool: a deck of split logs on posts, ropes along both sides"""
    from land import resample; import maps2; m = Prop('pool_walk'); r = RR(77); D = {n: resample([(p[0], p[2], p[1]) for p in q]) for n, q in maps2.ROOT.items()}; inn = lambda p, a=5.75, b=3.85: np.hypot((p[0] - .3) / a, (p[2] + 7.4) / b) < 1; A_ = D['a']; ia = [i for i, p in enumerate(A_) if inn(p) and p[2] < -5.4]; B_ = D['b']; far = lambda p, R, I: min(np.hypot(p[0] - R[i, 0], p[2] - R[i, 2]) for i in I); ib = [i for i, p in enumerate(B_) if inn(p, 6.6, 4.9) and p[0] < 1 and far(p, A_, ia) > .55]
    for R, I, low, k0 in ((A_, ia, 0., 0), (B_, ib, .028, 5)):
        P = R[I[0]:I[-1] + 1]; s_ = np.r_[0, np.cumsum(np.hypot(*np.diff(P[:, [0, 2]], axis=0).T))]; at = lambda q: A(*[np.interp(q, s_, P[:, j]) for j in range(3)]); L = s_[-1]; other = (B_, ib) if R is A_ else (A_, ia)
        def fr(q): d = at(min(L, q + .1)) - at(max(0, q - .1)); d[1] = 0; d /= np.linalg.norm(d); return at(q), d, A(-d[2], 0, d[0])
        q = .08; n = 0
        while q < L - .05: # each log is its own
            p, d, t = fr(q); w = r.uniform(.155, .20); wl = 2.62 + r.normal() * .07; M = box(wl, .075, w - .014, .018, 1).noise(.006, 6, 2, n + k0); M = M.rot('y', np.arctan2(-t[2], t[0]) + r.normal() * .02); m.put(M.move(p[0], p[1] - .038 - low - (.085 * np.clip((2.3 - far(p, A_, ia)) / .5, 0, 1) if low else 0) + r.normal() * .005, p[2]), 'planks', mix('#8a6c44', '#6d5a40', r.random()), dens=2, wear=1.2, vary=.2); q += w; n += 1
        for g in (-1, 1):
            m.put(tube([fr(q)[0] + fr(q)[2] * g * .86 - A(0, .15 + low, 0) for q in np.linspace(0, L, 9)], .075, 7, 16), 'bark', '#5a4632', uvrot=True, dens=1.4); prev = None
            for q in np.linspace(.35, L - .35, max(2, int(round(L / 1.55)) + 1)):
                p, d, t = fr(q); c = p + t * g * 1.27
                if far(c, *other) < 1.42: prev = None; continue
                y1 = p[1] + r.uniform(.40, .48); m.put(tube([(c[0], -.5, c[2]), (c[0] + r.normal() * .012, y1, c[2])], [.075, .062], 8, 3, caps=(2, 2)), 'wood', '#5e4830', uvrot=True, dens=1.8, wear=1.2, col2='#4f6a30', pat=lambda V: np.clip((.62 - V[:, 1]) * 4 + noise3(V, 6) * .5, 0, 1)); h_ = A(c[0], y1 - .10, c[2]); m.put(ring(.072, .017, 9, 5).move(*h_), 'rope', '#c4ab74')
                if prev is not None: m.put(tube([prev, (prev + h_) / 2 - A(0, .13, 0), h_], .017, 5, 7), 'rope', '#c4ab74', dens=2, wind=.12)
                prev = h_
    return m
def dam():
    """logs and a gate that hold the upper river; one pull and it all comes down"""
    m = Prop('dam'); r = RR(12); [m.put(tube([(-1.5 + r.normal() * .06, .12 + i * .2, .14 - i * .04), (1.5 + r.normal() * .06, .12 + i * .2, .14 - i * .04)], .11, 9, 2, caps=(2, 2)), 'bark', '#6b5038', dens=1.2, wear=.8) for i in range(5)]
    for x in (-1.05, -.5, .5, 1.05): m.put(tube([(x, -.4, .28), (x, 1.35, -.02)], [.08, .06], 7, 2, caps=(2, 2)), 'wood', '#7a5a38', dens=1.4)
    m.put(box(.84, .9, .08, .01, 1, (0, .55, .22)), 'planks', '#8a6640', dens=1.8, uvrot=True, wear=1.); [beam(m, (q * .5, .1, .24), (q * .5, 1.7, .1), .1, .1) for q in (-1, 1)]; beam(m, (-.62, 1.66, .1), (.62, 1.66, .1), .12, .12); m.put(ring(.2, .025, 14, 6).move(0, 0, 0).rot('x', PI / 2).move(0, 1.66, .24), 'iron', '#5a5850'); [m.put(tube([(0, 1.66, .24), (np.cos(a) * .2, 1.66 + np.sin(a) * .2, .24)], .016, 5, 2), 'iron', '#5a5850') for a in np.arange(6) * PI / 3]; m.put(tube([(0, 1.6, .16), (0, 1.0, .2)], .014, 5, 2), 'rope', '#c9ae78'); m.put(ball(.045, 4, (0, 1.66, .27)), 'gold', '#d8a93e'); return m
# ---------------------------------------------------------------- The Mine
def stal(seed=0):
    r = RR(seed + 1000); m = Prop(f'stal{seed}'); n = (4, 3, 5)[seed]
    for i in range(n): a = i * 2.4; R_ = .0 if i == 0 else r.uniform(.3, .55); h = r.uniform(1.2, 1.9) if i == 0 else r.uniform(.4, 1.0); w = h * r.uniform(.17, .24); M = lathe([(w * 1.5, -.1), (w, .1 * h), (w * .7, .35 * h), (w * .42, .65 * h), (w * .12, .95 * h), (.002, h)], 11, m=14).noise(.03, 4, 3, seed * 7 + i); M.V[:, 0] += np.sin(V_(M) * 9 + i) * .012; m.put(boxuv(M).move(np.sin(a) * R_, 0, np.cos(a) * R_), 'strata', mix('#5f5850', '#7c6e60', r.random()), dens=1.5, wear=1., crease=50, grad=(.55, 1.1), col2='#8a7a66', pat=lambda V: np.clip(np.sin(V[:, 1] * 22) * .5 + .2, 0, 1))
    return m
def V_(M): return M.V[:, 1]
def crys(seed=0):
    """grown stone that holds light: amber for the gold seams, sea green in the wet places"""
    col, lo = (('#ff9d2e', '#5a2408'), ('#58d8c4', '#0b3c3c'))[seed % 2]; r = RR(seed + 1010); m = Prop(f'crys{seed}'); m.put(boxuv(chip(ball((.42, .16, .36), 7, (0, .02, 0)), RR(3), (.8, .3, .7), 9, .7, .95)), 'rock', '#4f4a46', wear=1.2)
    for i in range(9):
        a = i * 2.4; t = r.uniform(.05, .5) if i else 0; h = r.uniform(.35, .7) * (1.5 if i == 0 else 1); w = h * r.uniform(.12, .16); c = lathe([(w * .7, -.05), (w, h * .2), (w * .92, h * .74), (.002, h)], 6, sm=False).rot('y', r.random() * 6).rot('x', t * 1.1).rot('y', a).move(np.sin(a) * t * .5, .04, np.cos(a) * t * .5); m.put(c, 'glaze', lo, col2=col, pat=lambda V, h=h: np.clip(V[:, 1] / h * 1.3 - .05, 0, 1), glow=.13 + .13 * (i % 3 == 0), wear=0, crease=20, vary=.14)
    m.mark('lamp', (0, .4, 0)); return m
def frame_(name='prop'):
    m = Prop('timber'); r = RR(5); [m.put(box(.22, 2.2, .22, .03, 1, sub=5).noise(.010, 4, 2, q + 3).rot('x', -q * .05).move(0, 1.02, q * 1.35), 'wood', '#5c432c', uvrot=True, dens=2.4, wear=1.2, grad=(.72, 1.08)) for q in (-1, 1)]; m.put(box(.26, .26, 3.3, .03, 1, (0, 2.2, 0), 7).noise(.012, 4, 2, 5), 'wood', '#66492f', dens=2.4, wear=1.2); [m.put(ring(.142, .02, 12, 5, .7).rot('x', PI / 2).move(0, 2.2, z), 'rope', '#a98f60') for z in (-1.02, 1.02)]; [beam(m, (0, 1.5, q * 1.3), (0, 2.12, q * .75), .12, .12, '#6b4c2e') for q in (-1, 1)]; [m.put(box(.27, .06, .27, .01, 1, (0, y, q * 1.36)), 'iron', '#4b4744', dens=1.6) for q in (-1, 1) for y in (.3, 1.7)]; lantern(m, .16, 2.05, .0, 1.5); m.put(box(.44, .3, .44, .04, 1, (0, 0, 1.38)), 'rock', '#6a645c'); m.put(box(.44, .3, .44, .04, 1, (0, 0, -1.38)), 'rock', '#6a645c'); return m
def rail():
    m = Prop('rail'); [m.put(box(.62, .05, .11, .01, 1).rot('y', (-1) ** i * .03).move(0, .015, (i - 1) * .34), 'planks', '#5f452c', dens=2, wear=1.) for i in range(3)]; [m.put(box(.035, .06, 1.02, .008, 1, (q * .19, .07, 0)), 'iron', '#8a817a', dens=1.4, wear=1.4) for q in (-1, 1)]; return m
def mcart(full=1):
    """a mine cart heaped with ore"""
    m = Prop('mcart'); m.put(sheet(lambda u, v: np.stack([(np.cos(u * 2 * PI) * 1.18).clip(-.8, .8) * (.30 + .10 * v), .2 + v * .42, (np.sin(u * 2 * PI) * 1.18).clip(-.86, .86) * (.42 + .12 * v)], -1), 28, 3, .03), 'iron', '#6a5a4c', dens=1.4, wear=1.2, crease=40, col2='#8a4a26', pat=lambda V: np.clip(noise3(V, 4) + .1, 0, 1)); m.put(box(.46, .05, .7, .01, 1, (0, .2, 0)), 'iron', '#4b4744'); m.put(ring(.45, .02, 4, 5).scale(.001) if False else box(.7, .05, 1.0, .012, 1, (0, .6, 0)).warp(lambda V: V), 'iron', '#3f3b38') if False else None
    for z in (-.27, .27):
        for x in (-.21, .21): m.put(lathe([(.001, -.03), (.13, -.03), (.13, .0), (.10, .012), (.10, .035), (.001, .035)], 14).rot('z', PI / 2).move(x, .13, z), 'iron', '#8a817a', wear=1.4)
        m.put(tube([(-.21, .13, z), (.21, .13, z)], .025, 6, 2), 'iron', '#4b4744')
    r = RR(8); [m.put(boxuv(chip(ball(r.uniform(.09, .14), 4), RR(i), (.24,) * 3, 7, .6, .95)).move(r.uniform(-.2, .2), .6 + r.uniform(0, .12), r.uniform(-.32, .32)), 'rock', '#6d6056', crease=20, wear=1.2, col2='#f0b83a', pat=lambda V: np.clip(noise3(V, 16) * 3 - 1.2, 0, 1)) for i in range(16)]; lantern(m, 0, .78, .56, .9); return m
def ore(seed=0):
    r = RR(seed + 1020); m = Prop(f'ore{seed}'); [m.put(boxuv(chip(ball(r.uniform(.12, .26), 5), RR(i + 40), (.4,) * 3, 9, .6, .95)).move(*(r.normal(size=2) * .28).tolist()[:1], .08 + .22 * max(0, .5 - i * .05), r.normal() * .26), 'rock', '#5f554c', crease=20, wear=1.2, col2='#f0b83a', pat=lambda V, i=i: np.clip(noise3(V, 11, i) * 3 - 1.1, 0, 1), dens=1.6) for i in range(9)]; return m
def headframe():
    """the winding wheel over the main shaft"""
    m = Prop('headframe'); [beam(m, (x * 1.0, 0, z * .8), (x * .28, 3.3, z * .3), .15, .15, '#6b4c2e') for x in (-1, 1) for z in (-1, 1)]
    for y, k in ((.9, .8), (1.8, .6), (2.6, .43)): [beam(m, (-k, y, z * (.8 - .5 * y / 3.3)), (k, y, z * (.8 - .5 * y / 3.3)), .08, .08, '#765434') for z in (-1, 1)]; [beam(m, (x * k, y, -(.8 - .5 * y / 3.3)), (x * k, y, .8 - .5 * y / 3.3), .08, .08, '#765434') for x in (-1, 1)]
    m.put(box(.9, .1, .8, .02, 1, (0, 3.32, 0)), 'planks', '#86623c', dens=1.6); m.put(ring(.55, .045, 26, 7).rot('x', PI / 2).move(0, 3.55, 0), 'iron', '#7a6a58', wear=1.4); [m.put(tube([(0, 3.55, 0), (np.cos(a) * .54, 3.55 + np.sin(a) * .54, 0)], .022, 5, 2), 'iron', '#5a5048') for a in np.arange(8) * PI / 4]; m.put(ball(.09, 5, (0, 3.55, 0)), 'gold', '#d8a93e'); [m.put(tube([(q * .55, 3.55, 0), (q * .2, .2, 0)], .016, 5, 3), 'rope', '#b99d68') for q in (-1, 1)]; m.put(lathe([(.75, -.1), (.75, .25), (.62, .25), (.62, -.1)], 18, sm=False), 'masonry', '#6a645c', dens=1.4, wear=1.); m.put(lathe([(.001, .1), (.62, .1)], 14), 'plain', '#050403', wear=0); lantern(m, .5, 2.55, .62, 1.6); return m
def shack():
    m = Prop('shack'); m.put(box(1.7, 1.0, 1.2, .02, 1, (0, .5, 0), 3), 'planks', '#7d5f3e', dens=1.2, uvrot=True, wear=1., vary=.16); [beam(m, (x * .85, 0, z * .6), (x * .85, 1.06, z * .6), .11, .11) for x in (-1, 1) for z in (-1, 1)]; m.put(sheet(lambda u, v: np.stack([(u - .5) * 2.1, 1.38 - v * .42 + .01 * np.sin(u * 60), -.82 + v * 1.68], -1), 40, 5, .03), 'iron', '#7a5a48', dens=1., wear=1.2, col2='#a4552a', pat=lambda V: np.clip(noise3(V, 2) + .2, 0, 1)); window(m, .42, .6, .61, .3, .3, 'z', 1., 1, None); m.put(box(.4, .7, .04, .01, 1, (-.36, .37, .61)), 'planks', '#4f3822', dens=2.4, uvrot=True); m.put(tube([(.6, 1.2, -.3), (.6, 1.95, -.3)], .07, 9, 2), 'iron', '#4b4744'); m.mark('smoke', (.6, 2.0, -.3)); lantern(m, -.02, .98, .72, 1.2); m.put(box(.7, .22, .04, .01, 1, (-.3, 1.0, .64)), 'planks', '#c9a24a', dens=2.6, col2='#17120c', pat=lambda V: ((V[:, 0] + V[:, 1]) * 9 % 1 > .5) * .8); return m
def gshroom(seed=0):
    r = RR(seed + 1030); m = Prop(f'gshroom{seed}')
    for i in range(7): a = i * 2.4; R_ = .06 + .05 * i * .8; h = r.uniform(.12, .42); x, z = np.sin(a) * R_, np.cos(a) * R_; w = h * .42 + .03; m.put(tube([(x, 0, z), (x * 1.1, h, z * 1.1)], [.022, .014], 6, 3), 'paper', '#c9c2a8', wear=0, wind=.0); m.put(lathe([(w, -.02), (w * .9, .03), (w * .5, .075), (.001, .09)], 12).move(x * 1.1, h, z * 1.1), 'glaze', '#176a6c', col2='#7fe6d0', pat=lambda V: np.clip(noise3(V, 22) * 2, 0, 1), glow=.10, wear=0, vary=.2); m.put(lathe([(.001, .0), (w, -.02)], 12).move(x * 1.1, h, z * 1.1).flip(), 'paper', '#8ff0dc', glow=.4, wear=0)
    m.mark('lamp', (0, .3, 0)); return m
def scaff():
    """a working platform with a ladder, left where the seam was good"""
    m = Prop('scaff'); r = RR(61); W = '#6b4c2e'
    for x in (-.8, .8):
        for z in (-.45, .45): beam(m, (x, -.05, z), (x * .94, 2.05, z * .94), .11, .11, W)
    for z in (-.44, .44): beam(m, (-.8, .12, z), (.78, 1.36, z), .06, .06, '#765434'); beam(m, (.8, .12, z), (-.78, 1.36, z), .06, .06, '#765434')
    for i in range(7): m.put(box(.26, .05, 1.16, .012, 1).rot('y', r.normal() * .03).move(-.84 + i * .28, 1.42 + r.random() * .012, 0), 'planks', mix('#86623c', '#6f5030', r.random()), dens=1.8, wear=1.)
    for x in (-.5, -.22): beam(m, (x, -.02, .98), (x, 1.66, .58), .05, .05, '#7d5f3e')
    for i in range(6): t = (i + .7) / 6.4; m.put(tube([(-.52, 1.68 * t - .02, .98 - .4 * t), (-.2, 1.68 * t - .02, .98 - .4 * t)], .018, 6, 2), 'wood', '#8a6a42')
    m.put(tube([(-.8, 1.95, .43), (0, 1.86, .44), (.8, 1.95, .43)], .014, 5, 8), 'rope', '#b99d68'); lantern(m, .72, 1.98, .56, 1.5); m.put(boxuv(chip(ball((.24, .15, .2), 5), RR(4), (.4, .28, .36), 8, .6, .95)).move(.35, 1.56, -.1), 'rock', '#5f554c', crease=20, wear=1.2, col2='#f0b83a', pat=lambda V: np.clip(noise3(V, 11, 3) * 3 - 1.0, 0, 1)); m.put(lathe([(.001, 0), (.1, 0), (.13, .2), (.12, .2), (.1, .03)], 12).move(-.5, 1.45, -.2), 'iron', '#7a6a58', wear=1.2); return m
def pick(m, a, p, k=1.):
    R = lambda M: M.rot('x', a[0]).rot('y', a[1]).move(*p); m.put(R(tube([(0, 0, 0), (0, .74 * k, 0)], .019, 6, 2)), 'wood', '#8a6a42', dens=2); m.put(R(tube([(-.23 * k, .60 * k, 0), (-.1 * k, .70 * k, 0), (.0, .73 * k, 0), (.1 * k, .70 * k, 0), (.23 * k, .60 * k, 0)], [.006, .022, .032, .022, .006], 6, 14)), 'iron', '#9a938a', wear=1.6)
def tools():
    """a barrel of picks and a shovel nobody put away"""
    m = Prop('tools'); m.put(lathe([(.001, 0), (.15, 0), (.18, .14), (.188, .22), (.18, .3), (.15, .44), (.135, .44), (.135, .3), (.001, .3)], 14, sm=False), 'planks', '#6f5030', dens=2.4, uvrot=True, wear=.8, crease=40); [m.put(ring(R, .01, 16, 5, 2.4, (0, y, 0)), 'iron', '#45444a') for R, y in ((.165, .06), (.186, .22), (.165, .38))]
    for i, (a, b) in enumerate(((.16, .3), (.2, 2.6), (.18, 4.6))): pick(m, (a, b), (np.sin(b) * .02, .24, np.cos(b) * .02), .95)
    m.put(tube([(.34, .0, .1), (.2, .72, -.02)], .018, 6, 2), 'wood', '#8a6a42'); m.put(box(.17, .22, .02, .01, 1).rot('x', -.3).move(.37, .06, .12), 'iron', '#8a817a', wear=1.5); m.put(lathe([(.001, 0), (.12, 0), (.16, .15), (.145, .15), (.11, .02)], 12).move(-.34, 0, .12), 'iron', '#5a5048', wear=1.4); [m.put(boxuv(chip(ball(.06, 3), RR(i + 9), (.1,) * 3, 5, .6, .95)).move(-.34 + r_, .15, .12 + q_), 'rock', '#6d6056', col2='#f0b83a', pat=lambda V: np.clip(noise3(V, 16) * 3 - .9, 0, 1), crease=20) for i, (r_, q_) in enumerate(((.03, .03), (-.05, .02), (.0, -.05)))]; return m
def vein(seed=0):
    """a shoulder of rock split by a seam of gold that still shines"""
    r = RR(seed + 1040); m = Prop(f'vein{seed}')
    for i in range(5):
        k = r.uniform(.45, .85) * (1.25 if i == 0 else 1); a = i * 1.9; d = 0 if i == 0 else r.uniform(.5, .8); M = boxuv(chip(ball((k * .8, k * .95, k * .7), 9, (0, 0, 0), 3), RR(seed * 9 + i), (k * 1.4, k * 1.6, k * 1.2), 13, .65, .96)).move(np.sin(a) * d, k * .42, np.cos(a) * d)
        sm_ = lambda V, i=i: np.clip(1.25 - np.abs(noise3(V * np.array([1.2, 2.6, 1.2]), 1.7, i + seed) + .12 * np.sin(V[:, 1] * 9 + V[:, 0] * 5)) * 15, 0, 1)
        m.put(M, 'strata', mix('#4d4f58', '#5f5a58', r.random()), crease=24, wear=1.1, dens=1.4, col2='#d8962a', pat=sm_)
        g = M.copy() if hasattr(M, 'copy') else None
    for i in range(6): a = i * 2.4; m.put(boxuv(chip(ball(r.uniform(.05, .1), 4), RR(i + 70), (.16,) * 3, 6, .6, .95)).move(np.sin(a) * r.uniform(.8, 1.2), .04, np.cos(a) * r.uniform(.8, 1.2)), 'gold', '#d8982c', wear=1.2, crease=20, glow=.03)
    return m
def hoist():
    """three legs, a wheel and a bucket on a rope"""
    m = Prop('hoist'); W = '#6b4c2e'; T = np.array([0, 2.3, 0]); [beam(m, (np.sin(a) * .95, 0, np.cos(a) * .95), tuple(T + np.array([np.sin(a), 0, np.cos(a)]) * .06), .12, .12, W) for a in (0, 2.09, 4.19)]
    m.put(ring(.16, .03, 18, 7).rot('x', PI / 2).move(0, 2.05, 0), 'iron', '#7a6a58', wear=1.4); m.put(tube([(0, 2.4, 0), (0, 2.0, 0)], .03, 6, 2), 'iron', '#4b4744'); m.put(tube([(.16, 2.05, 0), (.16, .92, 0)], .015, 5, 3), 'rope', '#b99d68'); m.put(tube([(-.16, 2.05, 0), (-.5, 1.1, .3), (-.62, .5, .42)], .015, 5, 8), 'rope', '#b99d68')
    m.put(lathe([(.001, .42), (.17, .42), (.24, .76), (.225, .76), (.16, .47)], 14, sm=False).move(.16, 0, 0), 'planks', '#7d5634', dens=2.2, uvrot=True, wear=.9, crease=40); [m.put(ring(R, .011, 16, 5, 2.4, (.16, y, 0)), 'iron', '#45444a') for R, y in ((.185, .47), (.225, .68))]; m.put(tube([(-.06, .74, 0), (.16, .96, 0), (.38, .74, 0)], .012, 5, 8), 'iron', '#45444a')
    r = RR(3); [m.put(boxuv(chip(ball(r.uniform(.06, .1), 4), RR(i + 20), (.15,) * 3, 6, .6, .95)).move(.16 + r.uniform(-.11, .11), .76 + r.uniform(0, .05), r.uniform(-.11, .11)), 'rock', '#5f554c', crease=20, col2='#f0b83a', pat=lambda V: np.clip(noise3(V, 16) * 3 - .7, 0, 1)) for i in range(8)]; m.put(lathe([(.42, -.04), (.42, .1), (.34, .1), (.34, -.04)], 16, sm=False).move(.16, 0, 0), 'masonry', '#5c5d66', dens=1.6); m.put(lathe([(.001, .045), (.34, .045)], 14).move(.16, 0, 0), 'plain', '#050403', wear=0); return m
def bigcrys():
    """the heart of the mine: a stand of amber taller than a man"""
    r = RR(77); m = Prop('bigcrys'); m.put(boxuv(chip(ball((1.0, .34, .9), 9, (0, .05, 0)), RR(5), (1.8, .6, 1.6), 12, .7, .95)), 'rock', '#4a4a52', wear=1.2, crease=26)
    for i in range(15):
        a = i * 2.4; t = 0 if i == 0 else r.uniform(.25, .72); h = (2.1 if i == 0 else r.uniform(.6, 1.5) * (1.15 - t * .5)); w = h * r.uniform(.115, .15); M = lathe([(w * .7, -.1), (w, h * .16), (w * .94, h * .78), (w * .4, h * .93), (.002, h)], 6, sm=False).rot('y', r.random() * 6).rot('x', t * .95).rot('y', a).move(np.sin(a) * t * .85, .16, np.cos(a) * t * .75)
        m.put(M, 'glaze', '#3a1606', col2='#e07a22', pat=lambda V, h=h: np.clip(V[:, 1] / h * 1.15 - .02, 0, 1), glow=.03 + .05 * (i % 3 == 0), wear=0, crease=20, vary=.22)
    for i in range(12): a = i * 2.4 + 1; d = r.uniform(.8, 1.35); m.put(boxuv(chip(ball(r.uniform(.05, .13), 4), RR(i + 30), (.2,) * 3, 6, .6, .95)).move(np.sin(a) * d, .04, np.cos(a) * d), 'glaze', '#a85a18', glow=.1, wear=0, crease=20)
    m.mark('lamp', (0, 1.0, 0)); return m
def tunnel():
    """a hole in the rock face, propped with old beams"""
    m = Prop('tunnel'); r = RR(9)
    for i in range(13): a = (i / 12 - .5) * PI * 1.12; k = r.uniform(.5, .8); m.put(boxuv(chip(ball((k * .7, k * .8, k), 7, (0, 0, 0), 3), RR(i), (k * 1.3, k * 1.5, k * 1.9), 12, .65, .95)).move(-.45 + r.normal() * .1, max(.0, np.cos(a) * 2.35 + .2), np.sin(a) * 2.1), 'strata', mix('#57504a', '#6d645a', r.random()), crease=24, wear=1.1, dens=1.3)
    m.put(sheet(lambda u, v: np.stack([-1.5 + v * 1.2, np.maximum(0, np.cos((u - .5) * PI * 1.1)) * 2.0 - .05, np.sin((u - .5) * PI * 1.1) * 1.55], -1), 14, 3, .02).flip(), 'plain', '#030202', wear=0, vary=0); m.put(box(.05, 2.2, 3.2, .01, 1, (-1.45, .9, 0)), 'plain', '#020101', wear=0, vary=0)
    for x in (.12, -.7): [m.put(box(.2, 1.75, .2, .02, 1).rot('x', -q * .1).move(x, .82, q * 1.3), 'wood', '#6b4c2e', dens=1.3, wear=1.) for q in (-1, 1)]; m.put(box(.24, .24, 2.95, .03, 1, (x, 1.75, 0)), 'wood', '#765434', dens=1.3, wear=1.)
    lantern(m, .3, 1.66, .7, 1.4); return m
# ---------------------------------------------------------------- Lantern Row
def eave(m, W, D, y, H, col, up=.16, over=.3, th=.05, trim='#d8a93e', x0=0, z0=0, n=14, top=.0):
    """a tiled roof on four sides whose corners lift"""
    a, b = W / 2 + over, D / 2 + over
    for k in range(4):
        L, dp = (a, b) if k % 2 == 0 else (b, a); r0 = L * top + (L - dp if L > dp else 0) * (1 - top)
        def f(u, v, L=L, dp=dp, r0=r0): x = (u * 2 - 1); e = r0 + (L - r0) * v; yy = y + H * (1 - v) ** 1.45 + up * np.abs(x) ** 3 * v ** 2; return np.stack([x * e, yy + .010 * np.sin(x * L * 34) * v, dp * v + 0 * u], -1)
        m.put(sheet(f, n, 7, th).rot('y', k * PI / 2).move(x0, 0, z0), 'tile', col, dens=1.4, crease=50, wear=.5, vary=.1); e = np.linspace(-1, 1, 9); m.put(tube([(q * L, y + up * abs(q) ** 3 - .015, dp + .005) for q in e], .022, 5, 12).rot('y', k * PI / 2).move(x0, 0, z0), 'gold', trim, wear=.6); c = [(L * (r0 / L + (1 - r0 / L) * v), y + H * (1 - v) ** 1.45 + up * v ** 2 + .03, dp * v) for v in np.linspace(0, 1, 6)]; m.put(tube(c, .035, 6, 8).rot('y', k * PI / 2).move(x0, 0, z0), 'tile', mix(col, '#000000', .3), dens=1.6)
def pwin(m, x, y, z, w, h, face=0, lit=1.):  # a paper window with a wooden grid
    R = rotm('y', face * PI / 2); g = [(box(w, h, .02, .003), 'paper', '#ffcf86' if lit else '#6a5a48', dict(glow=.42 * lit, wear=0, vary=.05)), (frame(w + .05, h + .05, .035, .045), 'wood', '#3a2016', {})] + [(box(.012, h, .03, .002, 1, ((i + 1) / 4 * w - w / 2, 0, 0)), 'wood', '#3a2016', {}) for i in range(3)] + [(box(w, .012, .03, .002, 1, (0, (i + 1) / 4 * h - h / 2, 0)), 'wood', '#3a2016', {}) for i in range(3)]
    for M, mt, c, k in g: m.put(M.move(x, y, z).mat(R), mt, c, **k)
def chochin(m, x, y, z, k=1., col='#e8502c', glow=.75):  # a round paper lantern, ribbed
    m.put(lathe([(.03 * k, -.12 * k), (.075 * k, -.09 * k), (.10 * k, 0), (.075 * k, .09 * k), (.03 * k, .12 * k)], 12, m=16).warp(lambda V: V * np.c_[1 + .05 * np.sin(V[:, 1] / k * 160), np.ones(len(V)), 1 + .05 * np.sin(V[:, 1] / k * 160)]).move(x, y, z), 'paper', col, glow=glow, wear=0, vary=.04, col2='#ffd98a', pat=lambda V: np.clip(1 - np.abs(V[:, 1] - y) / (.1 * k), 0, 1) * .5); [m.put(lathe([(.001, 0), (.036 * k, 0), (.036 * k, .02 * k), (.001, .02 * k)], 8, sm=False).move(x, y + q * k, z), 'wood', '#2a1810') for q in (-.135, .115)]; m.put(tube([(x, y + .13 * k, z), (x, y + .2 * k, z)], .004, 4, 2), 'rope', '#2a1810')
def town(name, W=1.8, D=1.4, fl=2, roof='#2e3a44', wall='#cdb896', post='#5a2618', cloth='#1f3a5a', seed=0, sign_='#d8a93e'):
    """a shop on the street with rooms above: tiled eaves, paper windows alight, a cloth over the door, lanterns"""
    m = Prop(name); r = RR(seed); m.put(box(W + .2, .16, D + .2, .02, 1, (0, .04, 0)), 'masonry', '#7a756e', dens=1.4, wear=1.); y = .1
    for f in range(fl):
        w, d, h = W - f * .26, D - f * .22, .86 if f == 0 else .7; m.put(box(w, h, d, .01, 1, (0, y + h / 2, 0), 3), 'plain', wall, dens=1., grad=(.8, 1.02), vary=.1)
        for x in (-1, 1):
            for z in (-1, 1): m.put(box(.1, h, .1, .012, 1, (x * w / 2, y + h / 2, z * d / 2)), 'wood', post, dens=1.8, wear=.8)
        for z in (-1, 1): beam(m, (-w / 2, y + h - .05, z * d / 2), (w / 2, y + h - .05, z * d / 2), .09, .08, post); beam(m, (-w / 2, y + .05, z * d / 2), (w / 2, y + .05, z * d / 2), .08, .08, post)
        for x in (-1, 1): beam(m, (x * w / 2, y + h - .05, -d / 2), (x * w / 2, y + h - .05, d / 2), .09, .08, post)
        if f == 0:
            m.put(box(.62, .66, .04, .008, 1, (-.1, y + .33, d / 2 - .02)), 'glaze', '#ffb85a', glow=.4, wear=0); [m.put(sheet(lambda u, v, i=i: np.stack([-.1 + (i - 1.5) * .165 + (u - .5) * .155, y + .74 - v * .30, d / 2 + .05 + .02 * np.sin(u * 6 + i)], -1), 4, 4, .008), 'cloth', cloth, dens=2.4, wind=lambda V: np.clip((y + .74 - V[:, 1]) * .5, 0, .3), col2='#e9dcc0', pat=lambda V: (np.hypot(V[:, 0] + .1, V[:, 1] - y - .58) < .09) * 1.) for i in range(4)]; pwin(m, w * .33, y + .45, d / 2 + .005, .34, .44); [pwin(m, 0, y + .46, w / 2 + .005 if q else w / 2 + .005, .5, .4, 1 if q else 3) for q in (0, 1)]; pwin(m, 0, y + .46, d / 2 + .005, .8, .4, 2)
            m.put(box(.9, .2, .05, .01, 1, (-.1, y + .94, d / 2 + .28)), 'planks', '#3a2016', col2=sign_, pat=lambda V: (((np.abs(V[:, 0] + .1) * 7 % 1) > .35) & (np.abs(V[:, 1] - y - .94) < .045) & (np.abs(V[:, 0] + .1) < .36)) * 1., dens=2.4)
        else: [pwin(m, x, y + .36, d / 2 + .005, .42, .36, 0, 1. if r.random() < .8 else 0.) for x in (-w * .24, w * .24)]; [pwin(m, 0, y + .36, w / 2 + .005, .5, .34, q, 1. if r.random() < .7 else 0.) for q in (1, 3)]; pwin(m, 0, y + .36, d / 2 + .005, .7, .34, 2); beam(m, (-w / 2, y + .2, d / 2 + .16), (w / 2, y + .2, d / 2 + .16), .035, .035, post); [beam(m, (x, y - .02, d / 2 + .16), (x, y + .2, d / 2 + .16), .03, .03, post) for x in np.linspace(-w / 2, w / 2, 6)]
        y += h; last = f == fl - 1; eave(m, w, d, y, .52 if last else .16, roof, .16 if last else .1, .3, top=0. if last else .8); y += .12 if not last else 0
    m.put(tube([(-(W - D) * .5 - .1, y + .55, 0), ((W - D) * .5 + .1, y + .55, 0)], .05, 7, 2, caps=(2, 2)), 'tile', mix(roof, '#000000', .3)); [m.put(tube([(q * ((W - D) * .5 + .1), y + .55, 0), (q * ((W - D) * .5 + .18), y + .68, 0), (q * ((W - D) * .5 + .1), y + .78, 0)], [.045, .03, .008], 6, 6), 'gold', '#d8a93e') for q in (-1, 1)]
    n = 5; [chochin(m, (i - (n - 1) / 2) * W / n, .92, D / 2 + .34, .8, ('#e8502c', '#f0b04a')[i % 2]) for i in range(n)]; m.mark('lamp', (0, .8, D / 2 + .5)); return m
def lstring(n=7, L=3.4):
    """lanterns on a cord across the street, tied to two poles"""
    m = Prop('lstring'); [m.put(tube([(q * L / 2, -.1, 0), (q * L / 2, 2.1, 0)], [.05, .035], 7, 2), 'wood', '#4a2418', dens=1.6) for q in (-1, 1)]; [m.put(ball(.05, 4, (q * L / 2, 2.13, 0)), 'gold', '#d8a93e') for q in (-1, 1)]; f = lambda t: (t * L / 2, 2.05 - .42 * (1 - t * t), 0); m.put(tube([f(t) for t in np.linspace(-1, 1, 13)], .010, 4, 24), 'rope', '#2a1810')
    for i in range(n): x, y, z = f((i + 1) / (n + 1) * 2 - 1); chochin(m, x, y - .2, z, 1., ('#e8502c', '#f0b04a', '#e9dcc0')[i % 3])
    m.mark('lamp0', (-L / 4, 1.3, 0)); m.mark('lamp1', (L / 4, 1.3, 0)); return m
def rowlamp():
    m = Prop('rowlamp'); m.put(box(.3, .12, .3, .02, 1, (0, .04, 0)), 'rock', '#7a756e', dens=1.5); m.put(tube([(0, 0, 0), (0, 1.1, 0)], [.045, .035], 7, 2), 'wood', '#4a2418', dens=1.6); m.put(box(.26, .34, .26, .015, 1, (0, 1.26, 0)), 'paper', '#ffcf86', glow=.7, wear=0, vary=.04, ao=.2); [m.put(box(.03, .38, .03, .004, 1, (x * .13, 1.26, z * .13)), 'wood', '#2a1810') for x in (-1, 1) for z in (-1, 1)]; [m.put(box(.3, .025, .3, .004, 1, (0, y, 0)), 'wood', '#2a1810') for y in (1.08, 1.44)]; eave(m, .26, .26, 1.46, .12, '#2e3a44', .04, .1, .02, n=6); m.mark('lamp', (0, 1.2, 0)); return m
def slantern():
    m = Prop('slantern'); st = '#7d7a72'; m.put(lathe([(.2, 0), (.2, .08), (.09, .12), (.075, .5), (.16, .56), (.17, .62)], 6, sm=False), 'rock', st, dens=1.6, wear=1.); m.put(box(.2, .2, .2, .02, 1, (0, .72, 0)), 'glaze', '#ffc46a', glow=.7, wear=0); [m.put(box(.05, .22, .05, .01, 1, (x * .1, .72, z * .1)), 'rock', st) for x in (-1, 1) for z in (-1, 1)]; m.put(lathe([(.001, 1.06), (.05, 1.02), (.06, .95), (.25, .84), (.26, .81), (.001, .81)], 6, sm=False), 'rock', st, dens=1.6, wear=1., col2='#5d7434', pat=lambda V: np.clip(noise3(V, 5) + .2, 0, 1) * .6); m.mark('lamp', (0, .6, .2)); return m
def willow(seed=0):
    r = RR(seed + 1100); m = Prop(f'willow{seed}'); h = 2.7; m.put(tube([(0, -.05, 0), (.08, .7, .03), (-.05, 1.5, .06), (.02, h * .85, 0)], [.2, .14, .11, .05], 9, 10).noise(.012, 5), 'bark', '#4f4234', uvrot=True, dens=.9); cs = []
    for i in range(9):
        a = i * 2.4; L = r.uniform(.5, .95); p = A(0, h * r.uniform(.62, .85), 0); e = p + A(np.sin(a) * L, .28, np.cos(a) * L); m.put(tube([p, (p + e) / 2 + A(0, .14, 0), e], [.05, .035, .015], 5, 5), 'bark', '#4f4234', uvrot=True); cs.append((tuple(e), (.34, .16, .34)))
        for k in range(10 if fine() else 7): q = e + A(r.normal() * .22, .02, r.normal() * .22); l = r.uniform(.7, 1.5); V, F, U = [], [], []; n = 5; d = r.random() * 6; s_ = A(np.cos(d), 0, np.sin(d)) * (.035 if fine() else .046); [(V.extend([q + A(np.sin(a) * .1 * t, -l * t, np.cos(a) * .1 * t) - s_ * (1.1 - t), q + A(np.sin(a) * .1 * t, -l * t, np.cos(a) * .1 * t) + s_ * (1.1 - t)]), U.extend([[0, t * l], [.07, t * l]])) for t in np.linspace(0, 1, n)]; [F.extend([[2 * j, 2 * j + 1, 2 * j + 3], [2 * j, 2 * j + 3, 2 * j + 2]]) for j in range(n - 1)]; m.put(Mesh(V, F, U), 'leaf', '#56743a', col2='#a8bc62', pat=lambda V, q=q, l=l: np.clip((q[1] - V[:, 1]) / l, 0, 1), wind=lambda V, q=q: np.clip((q[1] - V[:, 1]) * .8, .1, .9), wear=0, crease=180, dens=3)
    leaves(m, cs, 420, .07, '#4a6a32', '#a8bc62', seed, .5, .4); return m
def maple(seed=0):
    r = RR(seed + 1120); m = Prop(f'maple{seed}'); h = 2.4; m.put(tube([(0, -.05, 0), (.06, .6, 0), (-.06, 1.2, .05), (.05, h * .8, 0)], [.16, .11, .08, .03], 8, 9), 'bark', '#5a463a', uvrot=True, dens=.9); cs = []
    for i in range(12): # flat pads of leaves in storeys, the big ones low, none of them round
        q = i / 11; a = i * 2.4; L = (.95 - .62 * q) * r.uniform(.82, 1.1); p = A(0, h * (.40 + .40 * q), 0); e = p + A(np.sin(a) * L, .30 - .06 * q, np.cos(a) * L); m.put(tube([p, (p + e) / 2 + A(0, .05, 0), e], [.045, .03, .012], 5, 4), 'bark', '#5a463a', uvrot=True); w = r.uniform(.34, .46) * (1.05 - .3 * q); cs.append((tuple(e), (w, w * .42, w * r.uniform(.8, 1.1)))); d = r.random() * 6; cs.append((tuple(e + A(np.sin(d) * w * .7, .05, np.cos(d) * w * .7)), (w * .55, w * .3, w * .55)))
    [m.put(ball((c[1][0] * .66, c[1][1] * .52, c[1][2] * .66), 4 if fine() else 3, c[0]).noise(.05, 6, 2, n_), 'leaf', '#54150d', col2='#a8341c', pat=lambda V, c=c: np.clip((V[:, 1] - c[0][1]) / c[1][1] * .8 + .1, 0, 1), wear=0, wind=.35, dens=2.6, crease=180) for n_, c in enumerate(cs[::2])]; leaves(m, cs, 2100, .074, '#a02318', '#f59a42', seed, .55, .62); return m
def launcher():
    """a rack of rockets by the canal, fuses out, one match away"""
    m = Prop('launcher'); [beam(m, (x * .6, 0, .3), (x * .6, 1.0, -.2), .08, .08, '#5a2618') for x in (-1, 1)]; [beam(m, (x * .6, 0, -.4), (x * .6, .9, -.15), .07, .07, '#5a2618') for x in (-1, 1)]; [beam(m, (-.68, y, z), (.68, y, z), .07, .07, '#5a2618') for y, z in ((.3, .15), (.85, -.12))]
    for i in range(6): x = (i - 2.5) * .22; c = ('#d8402a', '#f0b04a', '#2f6a5a')[i % 3]; m.put(tube([(x, .22, .34), (x, 1.1, -.12)], .055, 9, 3, caps=(2, 0)), 'paper', c, dens=2.4, col2='#f4e6c0', pat=lambda V: ((V[:, 1] * 9) % 1 > .6) * .8, wear=0); m.put(tube([(x, 1.1, -.12), (x, 1.28, -.215)], [.075, .002], 9, 2, caps=(2, 0)), 'paper', '#f4e6c0', wear=0); m.put(tube([(x + .06, .1, .40), (x + .06, 1.0, -.07)], .010, 4, 2), 'wood', '#c9a468'); m.put(tube([(x, .22, .34), (x - .03, .1, .44), (x + .04, .02, .52)], .007, 4, 6), 'rope', '#efe2c0')
    m.mark('fire', (0, 1.3, -.2)); return m
def bigdrum():
    m = Prop('bigdrum'); m.put(lathe([(.001, -.42), (.44, -.42), (.55, -.2), (.58, 0), (.55, .2), (.44, .42), (.001, .42)], 24, sm=False).rot('x', PI / 2).move(0, 1.0, 0), 'planks', '#8a2a1c', dens=1.2, uvrot=True, crease=40); [m.put(lathe([(.001, 0), (.43, 0)], 24).rot('x', PI / 2 * q).move(0, 1.0, q * .425), 'leather', '#e6d6b0', wear=0, dens=1.) for q in (-1, 1)]; [m.put(ball(.018, 3, (np.sin(a) * .46, 1.0 + np.cos(a) * .46, q * .39)), 'gold', '#d8a93e') for a in np.linspace(0, 6.283, 21)[:-1] for q in (-1, 1)]; [m.put(extrude([(-.4, 0), (-.28, 0), (.05, .5), (.28, .5), (.0, 0), (.4, 0), (.4, -.0), (.3, .62), (-.05, .62)], .1, .01).rot('y', PI / 2).move(q * .34, 0, 0), 'wood', '#4a2418', dens=1.6) if False else beam(m, (q * .4, 0, z * .36), (q * .3, .62, z * .1), .09, .09, '#4a2418') for q in (-1, 1) for z in (-1, 1)]; return m
def nobori(k=0):
    c, d = (('#b8301f', '#f4e6c0'), ('#1f4a5a', '#f0c860'))[k]; m = Prop(f'banner{k}'); m.put(tube([(0, -.1, 0), (0, 2.5, 0)], [.03, .022], 6, 2), 'wood', '#2a1810'); m.put(tube([(0, 2.42, 0), (.5, 2.42, 0)], .014, 5, 2), 'wood', '#2a1810'); W = lambda V: np.clip(V[:, 0] * 1.2, 0, .7); zf = lambda x, y: (lambda u, v: .05 * np.sin(v * 7 + u * 2) * v)((x - .02) / .44, (2.38 - y) / 1.7); m.put(sheet(lambda u, v: np.stack([.02 + u * .44, 2.38 - v * 1.7, zf(.02 + u * .44, 2.38 - v * 1.7)], -1), 5, 14, .012), 'cloth', c, dens=2.2, wind=W, wear=0)
    lay = lambda M, o=.012: M.warp(lambda V: np.c_[V[:, 0], V[:, 1], V[:, 2] + zf(V[:, 0], V[:, 1]) + o]); up = lambda M, y, o=.012: lay(M.rot('x', PI / 2).move(.24, y, 0), o); bits = [lay(sheet(lambda u, v, x=x: np.stack([x + u * .03, 2.37 - v * 1.68, 0 * u], -1), 1, 14, .01)) for x in (.03, .42)] + [lay(sheet(lambda u, v, y=y: np.stack([.03 + u * .42, y - v * .05, 0 * u], -1), 5, 1, .01)) for y in (2.36, .75)]
    bits += [up(ring(.105, .014, 26 if fine() else 14, 5, .5), y) for y in (2.05, 1.62, 1.19)] + [up(slab([(np.sin(a) * .062 * (1 + .45 * np.cos(a * (3 if k == 0 else 4))), np.cos(a) * .062 * (1 + .45 * np.cos(a * (3 if k == 0 else 4)))) for a in np.linspace(0, 2 * PI, 25)[:-1]], .012, .003), y) for y in (2.05, 1.62, 1.19)] + [lay(tube([(.09 + i * .06, .9 + .03 * (i % 2), 0) for i in range(6)], .011, 5, 11).scale(1, 1, .6), .012)]
    [m.put(b_, 'cloth', d, wind=W, wear=0) for b_ in bits]; [m.put(tube([(x, .69, zf(x, .69)), (x, .62, zf(x, .69))], [.01, .015], 5, 2), 'rope', d, wind=.6) for x in np.linspace(.06, .42, 5)]; return m
def terr(seed=0):
    """a length of the low wall that holds a house block up: two courses of stone under a worn cap"""
    r = RR(150 + seed); m = Prop(f'terr{seed}'); x = -.27
    while x < .25: w = min(r.uniform(.16, .26), .27 - x) if .27 - x > .1 else .27 - x; m.put(box(w - .012, .25, .16, .022, 1).noise(.006, 7, 2, seed + int(x * 30)).move(x + w / 2, -.17 + r.uniform(-.006, .006), r.uniform(-.008, .008)), 'rock', mix('#565a62', '#73747a', r.random()), dens=2., wear=1.); x += w
    m.put(box(.56, .25, .15, .02, 1).noise(.006, 7, 2, seed).move(0, -.40, .004), 'rock', '#63666c', dens=2., wear=1.1); m.put(box(.56, .075, .25, .02, 1).noise(.005, 6, 2, seed + 4).move(0, -.012, .012), 'rock', mix('#686b72', '#7c7c80', r.random()), dens=1.8, wear=1.); return m
def terrstep():
    m = Prop('terrstep'); r = RR(155); [m.put(box(1.02, .15, .26, .022, 1).noise(.006, 5, 2, i).move(0, -.045 - i * .14, .02 + i * .22), 'rock', mix('#74767c', '#85868a', r.random()), dens=1.8, wear=1.1) for i in range(3)]; [m.put(box(.17, .34 + .06, .62, .025, 1).noise(.006, 5, 2, 7).move(q * .60, -.16, .2), 'rock', '#7c7c7e', dens=1.8, wear=1.2) for q in (-1, 1)]; return m
def redbridge():
    """an arched bridge in lacquer red; the street goes over it"""
    m = Prop('bridge'); H = lambda x: .1 + .32 * np.cos(np.clip(x / 2.1, -1, 1) * PI / 2)
    m.put(sheet(lambda u, v: np.stack([(u - .5) * 4.2, H((u - .5) * 4.2), (v - .5) * 2.5], -1), 22, 3, .09), 'planks', '#7a4a34', dens=1.4, wear=1.)
    for q in (-1, 1):
        z = q * 1.3; m.put(tube([(x, H(x) + .5, z) for x in np.linspace(-2.0, 2.0, 9)], .045, 7, 18), 'wood', '#b8301f', dens=1.6, wear=.6); m.put(tube([(x, H(x) + .28, z) for x in np.linspace(-2.0, 2.0, 9)], .028, 6, 18), 'wood', '#b8301f', dens=1.6, wear=.6); m.put(strap([(x, H(x) - .02, z) for x in np.linspace(-2.1, 2.1, 11)], [(0, 0, q)] * 11, .22, .06, 18), 'wood', '#9a2618', dens=1.6, wear=.8)
        for x in np.linspace(-1.9, 1.9, 7): m.put(box(.1, .62, .1, .012, 1, (x, H(x) + .28, z)), 'wood', '#b8301f', dens=1.8, wear=.6); m.put(ball((.06, .07, .06), 5, (x, H(x) + .64, z)), 'gold', '#d8a93e')
        [m.put(tube([(x, -1.2, z * .92), (x, H(x), z * .92)], .09, 8, 2), 'wood', '#5a2618', dens=1.4) for x in (-.8, .8)]
    return m
def boat():
    m = Prop('boat'); m.put(sheet(lambda u, v: np.stack([(u - .5) * 2.1, .02 + .2 * np.abs(v * 2 - 1) ** 1.4 + .2 * np.abs(u * 2 - 1) ** 3, (v - .5) * .62 * np.sqrt(np.maximum(0, 1 - np.abs(u * 2 - 1) ** 3))], -1), 18, 9, .035), 'wood', '#5a3a24', dens=1.4, wear=1.); [m.put(tube([(x, .1, z), (x, .8, z * .9)], .02, 5, 2), 'wood', '#2a1810') for x in (-.3, .45) for z in (-.22, .22)]; m.put(sheet(lambda u, v: np.stack([.08 + (u - .5) * 1.1, .98 - .22 * (v * 2 - 1) ** 2, (v - .5) * .72], -1), 6, 7, .02), 'thatch', '#a8803c', dens=1.6); chochin(m, .82, .52, 0, 1.); m.mark('lamp', (.8, .4, 0)); return m
# ---------------------------------------------------------------- Storm Keep
KS, KB, KG = '#7f8790', '#1c3554', '#d8a93e'
def crest(m, x, y, z, k=1., face=0, sg=1): R = rotm('y', face); g = [(ball((.24 * k, .3 * k, .05), 7, (0, 0, 0), 2.6), 'gold', KG), (ball((.19 * k, .24 * k, .05), 7, (0, 0, .02), 2.6), 'glaze', KB), (join([tube([(0, -.17 * k, .075), (0, .12 * k, .075)], .016 * k, 5, 2), tube([(-.1 * k, .0, .075), (-.1 * k, .13 * k, .075)], .013 * k, 5, 2), tube([(.1 * k, .0, .075), (.1 * k, .13 * k, .075)], .013 * k, 5, 2), tube([(-.1 * k, 0, .075), (.1 * k, 0, .075)], .013 * k, 5, 2)]), 'gold', KG)]; [m.put(M.mat(R).move(x, y, z), a, c) for M, a, c in g]
def hang(m, x, y, z, w=.5, h=1.2, face=0, c=KB): R = rotm('y', face); [m.put(M.mat(R).move(x, y, z), 'cloth', c if k == 'cloth' else KG, dens=2, wear=.3 if k == 'cloth' else 0, wind=lambda V: np.clip((y - V[:, 1]) * .25, 0, .35)) for M, k in pennon(w, h, 'trident')]; m.put(tube([(-w * .6, .02, .01), (w * .6, .02, .01)], .022, 6, 2).mat(R).move(x, y, z), 'gold', KG); m.put(join([ball(.035, 4, (q * w * .62, .02, .01)) for q in (-1, 1)]).mat(R).move(x, y, z), 'gold', KG)
def ktower(k=0):
    m = Prop(f'ktower{k}'); h = (3.4, 4.6)[k]; R_ = (.8, .95)[k]; m.put(lathe([(R_ * 1.25, -1.5), (R_ * 1.12, 0), (R_, .4), (R_ * .95, h), (R_ * 1.16, h + .22), (R_ * 1.18, h + .45)], 24, m=30), 'masonry', KS, dens=1., crease=50, grad=(.6, 1.06), wear=.8, vary=.12); [m.put(ring(R_ * q, .055, 24, 6, 1.4, (0, y, 0)), 'rock', '#98a0a8', dens=1.4) for q, y in ((1.04, .42), (.98, h * .55), (1.0, h))]; [m.put(box(.3, .32, .2, .03, 1).move(0, h + .6, R_ * 1.08).rot('y', i / 10 * 6.283), 'masonry', KS, dens=1.2, wear=1.) for i in range(10)]
    m.put(lathe([(R_ * 1.12, h + .72), (R_ * .9, h + .9), (R_ * .45, h + 1.75), (R_ * .14, h + 2.5), (.03, h + 2.9)], 20, m=20), 'shingle', '#24405e', dens=1.2, crease=50, col2='#4a6a86', pat=lambda V: np.clip(noise3(V, 2), 0, 1)); m.put(tube([(0, h + 2.85, 0), (0, h + 3.35, 0)], .025, 6, 2), 'gold', KG); m.put(ball(.08, 5, (0, h + 3.0, 0)), 'gold', KG)
    for a in np.arange(5) * 1.2566: p = A(np.sin(a) * R_ * .97, h * .75, np.cos(a) * R_ * .97); m.put(box(.15, .46, .06, .02, 1).rot('y', a).move(*p), 'glaze', '#ffc46a', glow=.42, wear=0); m.put(frame(.24, .56, .05, .09).rot('y', a).move(*p), 'rock', '#98a0a8', dens=1.6)
    hang(m, 0, h * .5, R_ * 1.03, .5, 1.1); crest(m, 0, h * .92, R_ * .99, .8); return m
def kwall():
    m = Prop('kwall'); m.put(box(2.2, 2.6, .7, .03, 1, (0, .5, 0), 5), 'masonry', KS, dens=1., grad=(.55, 1.05), wear=.9, vary=.12); m.put(box(2.24, .12, .86, .02, 1, (0, 1.78, 0)), 'rock', '#98a0a8', dens=1.4, wear=1.); [m.put(box(.3, .32, .26, .03, 1, ((i - 2) * .46, 1.98, .24)), 'masonry', KS, dens=1.2, wear=1.) for i in range(5)]; [m.put(box(.12, .42, .06, .02, 1, (x, .95, .35)), 'plain', '#0c0f14') for x in (-.6, .6)]; hang(m, 0, 1.5, .39, .5, .95); return m
def palace():
    """King Henry's house on the great falls: three spires, a rose of blue glass, water pouring from its feet"""
    m = Prop('palace'); m.put(box(7.4, 4.2, 2.4, .04, 1, (0, 1.9, 0), 7), 'masonry', KS, dens=.8, grad=(.6, 1.05), wear=.8, vary=.12); m.put(box(7.7, .2, 2.7, .03, 1, (0, 4.0, 0)), 'rock', '#98a0a8', dens=1.2, wear=1.); [m.put(box(.36, .4, .3, .04, 1, ((i - 7.5) * .49, 4.3, 1.14)), 'masonry', KS, dens=1.1, wear=1.) for i in range(16)]
    for x, R_, h in ((-3.7, .95, 5.8), (3.7, .95, 5.8), (-1.75, .62, 6.6), (1.75, .62, 6.6), (0, 1.15, 8.2)):
        z = .5 if abs(x) > 1 else -.3; m.put(lathe([(R_ * 1.15, -.6), (R_, .6), (R_ * .95, h), (R_ * 1.18, h + .25), (R_ * 1.18, h + .45)], 24, m=26).move(x, 0, z), 'masonry', '#8a929c', dens=.95, crease=50, grad=(.65, 1.05), wear=.8); m.put(lathe([(R_ * 1.25, h + .45), (R_ * .85, h + .8), (R_ * .4, h + 2.0), (R_ * .1, h + 3.2), (.02, h + 3.6)], 22, m=22).move(x, 0, z), 'shingle', '#24405e', dens=1.1, crease=50, col2='#4a6a86', pat=lambda V: np.clip(noise3(V, 1.6), 0, 1)); m.put(ring(R_ * 1.2, .06, 24, 6, 1.4, (x, h + .3, z)), 'gold', KG); m.put(tube([(x, h + 3.5, z), (x, h + 4.2, z)], .03, 6, 2), 'gold', KG); m.put(ball(.11, 5, (x, h + 3.75, z)), 'gold', KG)
        for lv in range(int(h // 1.5)): [m.put(box(.2, .6, .08, .02, 1).move(0, 1.2 + lv * 1.5, R_ * .985).rot('y', a).move(x, 0, z), 'glaze', '#ffc46a' if (lv + int(a * 2)) % 3 else '#7fc4e8', glow=.42, wear=0) for a in (-.8, 0, .8)]
    m.put(ring(.85, .1, 30, 7, 1.).rot('x', PI / 2).move(0, 5.6, .95), 'gold', KG); m.put(lathe([(.001, 0), (.82, 0)], 30).rot('x', PI / 2).move(0, 5.6, .93), 'glaze', '#2f86c0', glow=.4, wear=0, col2='#bfe8f8', pat=lambda V: ((np.sin(np.arctan2(V[:, 0], V[:, 1] - 5.6) * 8) > .3) & (np.hypot(V[:, 0], V[:, 1] - 5.6) > .2)) * 1.); 
    m.put(box(1.9, 2.6, .3, .05, 1, (0, 1.1, 1.25)), 'rock', '#98a0a8', dens=1.2, wear=1.); m.put(box(1.3, 2.1, .12, .02, 1, (0, .95, 1.42)), 'planks', '#4a3422', uvrot=True, dens=1.6); [m.put(box(1.34, .09, .16, .01, 1, (0, y, 1.43)), 'gold', KG) for y in (.4, 1.0, 1.6)]; crest(m, 0, 2.75, 1.45, 1.5); [hang(m, x, 3.7, 1.24, .7, 2.0) for x in (-2.75, 2.75)]; [hang(m, x, 3.5, 1.24, .5, 1.5) for x in (-1.1, 1.1)] if False else None
    return m
def kgate(): return P1.gate('kgate', KS, '#24405e', KB, KG)
def brazier():
    m = Prop('brazier'); m.put(lathe([(.24, 0), (.24, .08), (.12, .14), (.1, .5), (.2, .58)], 8, sm=False), 'rock', '#8a929c', dens=1.6, wear=1.); m.put(lathe([(.08, .56), (.26, .66), (.32, .8), (.29, .8), (.22, .68), (.001, .64)], 14, sm=False), 'iron', '#4a4b52', wear=1.2); m.put(ball((.23, .07, .23), 6, (0, .74, 0)).noise(.05, 9), 'rock', '#c43a0c', glow=.34, wear=0, dens=3); [m.put(tube([(np.sin(a) * .26, .66, np.cos(a) * .26), (np.sin(a) * .36, .9, np.cos(a) * .36)], .016, 5, 2), 'iron', '#4a4b52') for a in np.arange(4) * PI / 2]; m.mark('fire0', (0, .84, 0)); return m
def statue():
    """the first king, in stone, with his spear of the falls"""
    m = Prop('statue'); st = '#8f979e'; ms = lambda V: np.clip(noise3(V, 3) * .8, 0, 1); m.put(box(1.1, .9, 1.1, .04, 1, (0, .3, 0), 3), 'masonry', KS, dens=1.2, wear=1.); m.put(box(1.25, .12, 1.25, .02, 1, (0, .78, 0)), 'rock', '#98a0a8', wear=1.); crest(m, 0, .4, .56, .8); m.put(lathe([(.4, .84), (.36, 1.1), (.24, 1.6), (.3, 1.95), (.24, 2.1)], 14).noise(.012, 5), 'rock', st, dens=1.4, wear=1.2, col2='#5d6e5a', pat=ms); m.put(ball((.32, .30, .32), 8, (0, 2.38, 0)), 'rock', st, dens=1.4, wear=1.2); m.put(ball((.24, .30, .12), 6, (0, 2.14, .24)), 'rock', st, wear=1.2); m.put(lathe([(.3, 2.5), (.33, 2.72)], 12, sm=False), 'rock', st); [m.put(box(.1, .16, .05, .01, 1).move(0, 2.78, .31).rot('y', a), 'rock', st) for a in np.arange(7) * .898]; m.put(tube([(.3, 1.85, .05), (.5, 1.6, .2), (.52, 1.72, .36)], [.1, .09, .07], 7, 6), 'rock', st, wear=1.2); m.put(tube([(-.3, 1.85, .05), (-.44, 1.5, .1), (-.3, 1.3, .26)], [.1, .09, .07], 7, 6), 'rock', st, wear=1.2); m.put(tube([(.54, .84, .38), (.54, 3.0, .38)], .035, 7, 2), 'iron', '#5a6a70', wear=1.2); [m.put(tube([(.54 + x, 2.95, .38), (.54 + x * 1.1, 3.35 + .08 * (x == 0), .38)], [.03, .003], 6, 2), 'gold', KG) for x in (-.14, 0, .14)]; m.put(tube([(.40, 2.95, .38), (.68, 2.95, .38)], .025, 6, 2), 'gold', KG); m.put(sheet(lambda u, v: np.stack([(u - .5) * (.7 + .5 * v), 2.05 - v * 1.2, -.22 - .16 * v], -1), 8, 6, .04), 'rock', st, dens=1.4, wear=1.); return m
def kbanner():
    m = Prop('banner2'); m.put(box(.36, .16, .36, .03, 1, (0, .05, 0)), 'rock', '#8a929c', wear=1.); m.put(tube([(0, 0, 0), (0, 2.6, 0)], [.04, .03], 7, 2), 'wood', '#2a2320'); m.put(ball((.06, .1, .06), 5, (0, 2.68, 0)), 'gold', KG); hang(m, .0, 2.4, .04, .7, 1.5); return m
def rubble(seed=0):
    """broken stone where a pick has been at work"""
    r = np.random.default_rng(seed + 77); m = Prop(f'rubble{seed}')
    for i in range(11):
        a, d = r.random() * 6.283, .08 + .62 * r.random() ** .8; k = r.uniform(.05, .16) * (1.2 - d * .8); g = i % 5 == 0 and seed == 1; m.put(boxuv(chip(ball(k, 4, (0, 0, 0), 2.4), r, (k * 2,) * 3, 7, .55, .9)).rot('y', r.random() * 6).move(np.sin(a) * d, k * .35, np.cos(a) * d * .8), 'rock', mix('#6e6961', '#48443f', r.random()), crease=26, dens=2.6, wear=1.4, col2='#e0a53a', pat=(lambda V: (noise3(V, 14, 3) > .25) * .9) if g else (lambda V: 0 * V[:, 0]))
    return m
def scrap(seed=0):
    """what miners leave: split planks, a coil, a spike, a bent hoop"""
    r = np.random.default_rng(seed + 91); m = Prop(f'scrap{seed}'); [m.put(box(r.uniform(.5, .9), .04, .12, .008, 1).rot('z', r.normal() * .05).rot('y', r.random() * 3.1).move(r.normal() * .16, .03 + .045 * i, r.normal() * .14), 'planks', mix('#8a6440', '#5c452f', r.random()), dens=2.2, wear=1.2) for i in range(3)]
    if seed == 0: m.put(join([ring(.13 - .012 * i, .022, 18, 6, 1., (.38, .03 + .034 * i, .22)) for i in range(3)]), 'rope', '#b8965a', dens=2)
    else: m.put(ring(.17, .014, 18, 5, 1.8).rot('x', .25).move(-.34, .06, .2), 'iron', '#6a6c74', wear=1.3); m.put(tube([(.2, .12, .25), (.48, .1, .32)], [.02, .012], 6, 2), 'iron', '#77797f', wear=1.3)
    return m
def pier():
    """what holds the causeway up: a great arch going down into the spray"""
    m = Prop('pier'); [m.put(box(.8, 7, 2.9, .04, 1, (x, -3.6, 0), 8), 'masonry', '#6f7780', dens=.9, grad=(.45, 1.05), wear=1.) for x in (-1.75, 1.75)]
    for q in (-1, 1):
        for i in range(13): a = (i / 12 - .5) * PI; key = i == 6; m.put(box(.375, .5 + .16 * key, .32 + .05 * key, .022, 1).warp(lambda V: np.c_[V[:, 0] * (1 + V[:, 1] * .62), V[:, 1:]]).move(0, 1.4 + .06 * key, 0).rot('z', -a).move(0, -1.75, q * 1.36), 'rock', mix('#98a0a8', '#7a828a', (i % 3) / 3), dens=1.3, wear=1.)
        for i in range(16): x = -2.0 + i * .2667; t = -1.75 + np.sqrt(max(0, 1.4 ** 2 - min(1.4, abs(x)) ** 2)); m.put(box(.27, -.06 - t + .1, .22, .006, 1, (x, (-.06 + t) / 2, q * 1.32)), 'masonry', KS, dens=1.1, wear=.8, ao=.12)
    m.put(box(4.3, .16, 2.86, .012, 1, (0, -.07, 0), 4), 'cobble', '#8b9199', dens=1., wear=.8); m.put(sheet(lambda u, v: np.stack([np.sin((u - .5) * PI) * 1.4, np.cos((u - .5) * PI) * 1.4 - 1.75, (v - .5) * 2.7], -1), 14, 2, .02).flip(), 'masonry', '#4a5058', dens=1.); return m
def kspan(n=0):
    """the king's road over the falls: worn paving in one piece, kerbs, bands of dressed stone above the piers, his sign let into the middle, damp in the hollows, his colours over the wall"""
    from land import resample; import maps2; m = Prop(f'kspan{n}'); r = RR(140 + n); R = resample([(p[0], p[2], p[1]) for p in maps2.KEEP_A]); z0 = (-1.6, 6.1)[n]; P = R[(np.abs(R[:, 0]) < 9.4) & (np.abs(R[:, 2] - z0) < 1.3)]; P = P[P[:, 0].argsort()]; at = lambda x: A(x, np.interp(x, P[:, 0], P[:, 1]), np.interp(x, P[:, 0], P[:, 2])); L = 17.3; ST_ = '#84888a'
    f = lambda u, v: np.stack([(u - .5) * L, np.interp((u - .5) * L, P[:, 0], P[:, 1]) - .055 + .012 * (1 - (2 * v - 1) ** 2), np.interp((u - .5) * L, P[:, 0], P[:, 2]) + (v - .5) * 2.66], -1); m.put(sheet(f, 70, 9, .07), 'masonry', ST_, dens=.86, wear=.9, col2='#3d474c', pat=lambda V: np.clip(noise3(V * np.array([1, 0, 1.6]), .9, n + 3) * 2.6 - .75 + noise3(V, 5) * .3, 0, 1) * .72, vary=0)
    for x in (-8.5, -4.3, 0, 4.3, 8.5): # bands
        for i in range(8 if x else 0): c = at(x + r.normal() * .008); m.put(box(.34 + r.normal() * .02, .10, .315, .02, 1).noise(.004, 7, 2, i).move(c[0], c[1] - .018 + r.normal() * .004, c[2] + (i - 3.5) * .322), 'rock', mix('#a3a7a8', '#7c8184', r.random()), dens=1.8, wear=1.2)
    for g in (-1, 1): # kerbs
        x = -8.3
        while x < 8.3: l = r.uniform(.42, .62); c = at(x + l / 2); m.put(box(l - .02, .12, .17, .02, 1).move(c[0], c[1] + .012 + r.normal() * .005, c[2] + g * 1.15), 'rock', mix('#979c9d', '#6f7578', r.random()), dens=1.8, wear=1.2); x += l
    c = at(0.) + A(0, .016, 0); m.put(sole(1.0, 1.0, .022, 30).move(*c), 'rock', '#3f4a50', dens=1.4, wear=.8); fl = lambda V: np.c_[V[:, 0], V[:, 1] * .35, V[:, 2]]; an = np.linspace(0, 2 * PI, 41); [m.put(tube([(np.sin(a) * R_, 0, np.cos(a) * R_) for a in an], w_, 6, 40, caps=(0, 0)).warp(fl).move(c[0], c[1] + .026, c[2]), 'gold', '#b98a3e', wear=1.) for R_, w_ in ((.93, .036), (.80, .014))]
    T = [([(0, .60), (0, -.50)], .038), ([(-.27, -.06), (-.30, -.42)], .032), ([(.27, -.06), (.30, -.42)], .032), ([(-.30, -.04), (0, .10), (.30, -.04)], .034), ([(-.16, .40), (.16, .40)], .028)]; [m.put(tube([(a, 0, b) for a, b in q], w, 6, 7).warp(fl).move(c[0], c[1] + .026, c[2]), 'gold', '#d8a93e', wear=1.) for q, w in T]; [m.put(tube([(a, 0, b), (a * 1.02, 0, b - .15)], [.075, .002], 6, 2).warp(fl).move(c[0], c[1] + .026, c[2]), 'gold', '#d8a93e', wear=1.) for a, b in ((0, -.50), (-.30, -.42), (.30, -.42))]
    for x in ((-6.45, -2.15, 2.15, 6.45) if n else (-6.45, 6.45)): c = at(x); hang(m, x, c[1] + .40, c[2] + 1.55, .66, 1.45)
    return m
def parapet():
    m = Prop('parapet'); m.put(box(1.12, .2, .24, .02, 1, (0, .06, 0)), 'masonry', KS, dens=1.3, wear=1.); m.put(box(1.12, .09, .28, .02, 1, (0, .46, 0)), 'rock', '#98a0a8', dens=1.4, wear=1.); [m.put(lathe([(.05, .15), (.08, .22), (.045, .32), (.06, .42)], 8).move((i - 1.5) * .27, 0, 0), 'rock', '#98a0a8', dens=1.6) for i in range(4)]; m.put(box(.2, .62, .3, .03, 1, (.5, .3, 0)), 'masonry', KS, dens=1.3, wear=1.); m.put(ball((.1, .1, .1), 5, (.5, .68, 0)), 'rock', '#98a0a8'); return m
def rod():
    """a copper spire on a tripod; it calls the lightning down"""
    m = Prop('rod'); m.put(lathe([(.62, 0), (.62, .14), (.5, .2), (.5, .42), (.42, .46), (.001, .46)], 12, sm=False), 'masonry', KS, dens=1.3, wear=1.); [m.put(tube([(np.sin(a) * .44, .42, np.cos(a) * .44), (np.sin(a) * .12, 1.7, np.cos(a) * .12)], .05, 7, 3), 'iron', '#5a5b62', wear=1.) for a in np.arange(3) * 2.094]; m.put(tube([(0, .46, 0), (0, 3.2, 0)], [.05, .03], 8, 3), 'gold', '#b8703a', wear=1.); m.put(tube([(np.sin(t * 34) * (.17 - .08 * t), .7 + t * 1.5, np.cos(t * 34) * (.17 - .08 * t)) for t in np.linspace(0, 1, 60)], .018, 5, 150), 'gold', '#d88a4a', wear=.6); [m.put(ring(R_, .03, 18, 6, 1., (0, y, 0)), 'gold', KG) for R_, y in ((.3, 2.3), (.22, 2.6), (.14, 2.85))]; [m.put(tube([(0, y, 0), (np.sin(a) * R_, y, np.cos(a) * R_)], .012, 4, 2), 'gold', KG) for R_, y in ((.3, 2.3), (.22, 2.6)) for a in np.arange(3) * 2.094]; m.put(ball(.1, 6, (0, 3.25, 0)), 'glaze', '#9ad8ff', glow=.7, wear=0); m.put(tube([(0, 3.3, 0), (0, 3.75, 0)], [.025, .002], 6, 2), 'gold', KG); m.mark('fire', (0, 3.6, 0)); return m
def ktent(seed=0):
    """a tent of the king's guard: blue and ivory canvas, a scalloped skirt, gold on the pole, ropes to pegs"""
    m = Prop(f'ktent{seed}'); n = 8; bl, iv = (('#24406e', '#e6dcc2'), ('#5a1f24', '#e6dcc2'))[seed % 2]; st = lambda V: (np.sin(np.arctan2(V[:, 0], V[:, 2]) * n) > 0) * 1.; w = lambda V: np.full(len(V), .10)
    R = .74; W_ = [(R * 1.05, 0), (R, .34), (R * .96, .66)]; T_ = [(R * 1.16, .60), (R * .66, .98), (R * .30, 1.34), (.03, 1.74)] # sewn from panels, one colour each, so the stripes stay sharp on the light copy too
    wall, roof = [[], []], [[], []]
    for i in range(2 * n):
        a0, a1 = i * PI / n, (i + 1) * PI / n; b0, b1 = max(a0, .36), min(a1, 2 * PI - .36); b1 > b0 + .02 and wall[i % 2].append(lathe(W_, 2, (1, 1), None, (b0, b1), 4)); P_ = lathe(T_, 3, (1, 1), None, (a0, a1), 8); V = P_.V; a = np.arctan2(V[:, 0], V[:, 2]); k = 1 - .07 * np.abs(np.sin(a * n / 2)) * np.clip((1.5 - V[:, 1]) / .9, 0, 1); V[:, 0] *= k; V[:, 2] *= k; roof[i % 2].append(P_)
    for q, c in ((0, iv), (1, bl)): m.put(join(wall[q]), 'cloth', c, dens=2, wear=.2, wind=w); m.put(join(roof[q]), 'cloth', c, dens=2, wear=.2, wind=w, crease=60)
    I_ = lathe(W_, n * 2, (1, 1), None, (.36, 2 * PI - .36), 4).flip(); I_.V = I_.V * A(.96, 1, .96); m.put(I_, 'cloth', '#1a1c24', dens=2, wear=0); u = lathe(T_, n * 2, m=5).flip(); u.V = u.V * A(.93, 1, .93) - A(0, .03, 0); m.put(u, 'cloth', '#1a1c24', dens=2, wear=0)
    nn = n * 6 if fine() else n * 3; t = np.linspace(0, 2 * PI, nn + 1); sc = lambda x, yy: np.stack([np.sin(x) * R * 1.165, yy, np.cos(x) * R * 1.165], -1); m.put(sheet(lambda u, v: sc(u * 2 * PI, .63 - v * (.10 + .07 * np.abs(np.sin(u * 2 * PI * n)))), nn, 2, .012), 'cloth', '#d8a93e', dens=2, wear=.2, wind=w)
    m.put(tube([(0, 1.66, 0), (0, 2.02, 0)], [.022, .014], 6, 2), 'wood', '#4a2f1c'); m.put(ball(.05, 5, (0, 1.76, 0)), 'gold', '#d8a93e'); m.put(sheet(lambda u, v: np.stack([.02 + v * .36, 1.99 - u * .17 * (1 - v) - .02 * v, .02 * np.sin(v * 6)], -1), 3, 7, .01), 'cloth', bl, dens=3, wear=0, wind=lambda V: np.clip(V[:, 0] / .36, 0, 1))
    for q in (-1, 1): m.put(tube([(q * .27, .02, R * 1.0), (q * .27, .72, R * .93)], .025, 6, 2), 'wood', '#5a3c26'); m.put(sheet(lambda u, v, q=q: np.stack([q * (.27 + .16 * v * u), .70 - u * .66, R * (.97 + .10 * v)], -1), 5, 3, .012), 'cloth', iv, col2=bl, pat=lambda V: np.zeros(len(V)), dens=2, wear=.2, wind=w)
    for i in range(6): a = i / 6 * 2 * PI + .52; e = A(np.sin(a), 0, np.cos(a)); m.put(tube([e * R * 1.14 + A(0, .62, 0), e * R * 1.62 + A(0, .02, 0)], .009, 3, 2), 'rope', '#c9ae78'); m.put(tube([e * R * 1.60 + A(0, -.04, 0), e * R * 1.66 + A(0, .10, 0)], .018, 4, 2), 'wood', '#6b4a2c')
    m.put(box(.5, .05, .5, .02, 1, (0, .03, .1)), 'cloth', '#7a2a24', dens=2); return m
def krack():
    """spears, shields and a helmet left ready beside the road"""
    m = Prop('krack'); [m.put(tube([(q * .5, -.05, d), (q * .5, .78, 0)], .032, 6, 2), 'wood', '#5a3c26') for q in (-1, 1) for d in (-.18, .18)]; [m.put(tube([(-.58, y_, 0), (.58, y_, 0)], .026, 6, 2), 'wood', '#6b4a2c') for y_ in (.40, .76)]
    for i in range(6): x = -.42 + i * .17; m.put(tube([(x, .02, .17), (x + .02, 1.18, -.06)], .013, 5, 2), 'wood', '#7a5434'); m.put(tube([(x + .02, 1.16, -.055), (x + .024, 1.36, -.095)], [.034, .001], 4, 2, flat=.35), 'steel', '#c8ccd2', wear=.8)
    for x, c in ((-.26, '#24406e'), (.26, '#24406e')): o = [(-.17, .16), (0, .22), (.17, .16), (.16, -.06), (0, -.25), (-.16, -.06)]; m.put(slab(o[::-1], .035, .012).rot('x', PI / 2 - .25).move(x, .30, .22), 'steel', c, wear=1.); m.put(ball((.05, .05, .02), 4, (x, .31, .26)), 'gold', '#d8a93e')
    return m
def kfire():
    """a cooking fire under a tripod, two logs to sit on"""
    m = Prop('kfire'); [m.put(ball((.09, .07, .08), 4, (np.sin(a) * .27, .03, np.cos(a) * .27)).noise(.02, 9, 2, i), 'rock', '#7f8488', dens=2, wear=1.) for i, a in enumerate(np.linspace(0, 2 * PI, 9)[:-1])]; [m.put(tube([(np.sin(a) * .2, .03, np.cos(a) * .2), (-np.sin(a) * .06, .12, -np.cos(a) * .06)], .032, 6, 2, caps=(2, 2)), 'bark', '#3a2a20', dens=2) for a in (0, 1.3, 2.6, 4.1)]
    for a, h_ in ((0, .30), (2.1, .24), (4.2, .26)): m.put(ball((.055, h_ * .55, .055), 5, (np.sin(a) * .05, .10 + h_ * .4, np.cos(a) * .05)), 'glaze', '#ff8a2a', glow=1.3, wear=0, vary=0, wind=.5)
    [m.put(tube([(np.sin(a) * .42, 0, np.cos(a) * .42), (0, .98, 0)], .017, 5, 2), 'iron', '#3a393f') for a in (.5, 2.6, 4.7)]; m.put(tube([(0, .96, 0), (0, .66, 0)], .008, 4, 2), 'iron', '#3a393f'); m.put(lathe([(.001, .42), (.12, .45), (.155, .54), (.14, .64), (.16, .66)], 12), 'iron', '#2c2c32', wear=1.); m.put(sole(.13, .13, .01, 12).move(0, .62, 0), 'glaze', '#8a5a2a')
    [m.put(tube([(q * .74, .11, -.34), (q * .70, .11, .36)], .11, 8, 3, caps=(2, 2)), 'bark', '#6b4f36', uvrot=True, dens=1.4) for q in (-1, 1)]; return m
def kruin(seed=0):
    """what is left of an older wall, with ivy on it"""
    r = RR(seed + 1300); m = Prop(f'kruin{seed}'); W = 2.2; n = 7; H = [1.25, 1.05, 1.1, .7, .78, .4, .22] if seed == 0 else [.3, .75, 1.3, 1.36, .8, .55, .2]
    for i, h_ in enumerate(H):
        x = -W / 2 + (i + .5) * W / n; k = max(1, int(round(h_ / .23)))
        for j in range(k): m.put(box(W / n * (1.02 if j % 2 else .96), .225, .34 + .03 * (j % 2), .03, 1, (x + (.05 if j % 2 else -.03), .10 + j * .225, r.normal() * .012)).rot('y', r.normal() * .02), 'rock', mix('#8a929c', '#6d757e', r.random()), dens=1.6, wear=1.2, vary=.14, col2='#5f7a3a', pat=lambda V, h_=h_: np.clip((V[:, 1] - h_ + .28) * 2.4 + noise3(V, 4) * .7 - .3, 0, 1))
    cs = [((-W * .30 + i * .22, H[1 + i % 4] * r.uniform(.5, .95), .17), (.2, .16, .06)) for i in range(5)]; leaves(m, cs, 190, .06, '#33521f', '#7fa040', seed, .25, .6); [m.put(box(.22, .16, .2, .04, 1).rot('y', r.random() * 6).move(r.uniform(-1, 1.2), .06, r.uniform(.3, .6)), 'rock', '#7f8890', dens=2, wear=1.2) for _ in range(4)]; return m
def snag(seed=0):
    r = RR(seed + 1200); m = Prop(f'snag{seed}'); m.put(tube([(0, -.1, 0), (.1, .7, .04), (-.06, 1.5, 0), (.12, 2.3, .06)], [.2, .13, .09, .02], 8, 10).noise(.015, 6), 'bark', '#4b4742', uvrot=True, dens=1.)
    for i in range(8): a = i * 2.4; p = A(.02, .8 + i * .17, 0); L = r.uniform(.4, .9) * (1 - i * .06); e = p + A(np.sin(a) * L, L * .6, np.cos(a) * L); m.put(tube([p, (p + e) / 2 + A(r.normal() * .08, .0, r.normal() * .08), e], [.055, .03, .006], 6, 6), 'bark', '#4b4742', uvrot=True); m.put(tube([(p + e) / 2, (p + e) / 2 + A(r.normal() * .25, .25, r.normal() * .25)], [.022, .003], 4, 3), 'bark', '#4b4742')
    return m
def kcrys(): m = crys(1); m.name = 'crys1'; return m
def stairs():
    m = Prop('stairs'); [m.put(box(2.4, .16, .4, .02, 1, (0, -i * .16, i * .34)), 'rock', '#8a929c', dens=1.3, wear=1.) for i in range(8)]; [m.put(box(.26, .4, 3.0, .03, 1).rot('x', .44).move(q * 1.3, -.42, 1.2), 'masonry', KS, dens=1.2, wear=1.) for q in (-1, 1)]; return m
P1.PROPS.update({**{f'jungle{i}': (lambda i=i: jungle(i, 5. + .7 * i)) for i in range(3)}, 'palm0': lambda: palm(0), 'palm1': lambda: palm(1, 2.5), 'fern0': lambda: fern(0), 'fern1': lambda: fern(1, .62), 'bush2': lambda: taro(2), 'bush3': lambda: P1.bush(3, ('#2f5420', '#8fb544'), '#e8a83a'), 'lilies0': lambda: lilies(0), 'heli0': lambda: heli(0), 'heli1': lambda: heli(1, ('#e8a02c', '#f6e08a')), 'mlog0': lambda: mlog(0), 'roots0': lambda: roots(0), 'reed0': lambda: reed(0), 'idol': idol, 'ruin0': lambda: ruin(0), 'ruin1': lambda: ruin(1), 'hut': hut, 'canoe': canoe, 'jetty': jetty, 'dam': dam, 'jgate': lambda: P1.gate('jgate', '#787560', '#3a4a2a', '#24402c', '#d8a93e'),
    **{f'stal{i}': (lambda i=i: stal(i)) for i in range(3)}, 'scaff': scaff, 'tools': tools, 'hoist': hoist, 'bigcrys': bigcrys, 'vein0': lambda: vein(0), 'vein1': lambda: vein(1), 'crys0': lambda: crys(0), 'crys1': lambda: crys(1), 'timber': frame_, 'pool_walk': pool_walk, 'terr0': lambda: terr(0), 'terr1': lambda: terr(1), 'terrstep': terrstep, 'kspan0': lambda: kspan(0), 'kspan1': lambda: kspan(1), 'rail': rail, 'mcart': mcart, 'ore0': lambda: ore(0), 'headframe': headframe, 'shack': shack, 'gshroom0': lambda: gshroom(0), 'tunnel': tunnel, 'mgate': lambda: P1.gate('mgate', '#625a54', '#33291f', '#3a1a12', '#e0a03a'),
    'town0': lambda: town('town0', seed=1), 'town1': lambda: town('town1', 1.5, 1.4, 3, '#24443c', '#c9ae88', '#6b2a1a', '#8a2a1c', 2), 'town2': lambda: town('town2', 2.2, 1.3, 2, '#4a2a22', '#d3bf9c', '#4a2418', '#2f5a4a', 3), 'lstring': lstring, 'rowlamp': rowlamp, 'slantern': slantern, 'willow0': lambda: willow(0), 'maple0': lambda: maple(0), 'maple1': lambda: maple(1), 'launcher': launcher, 'bigdrum': bigdrum, 'banner0': lambda: nobori(0), 'banner1': lambda: nobori(1), 'redbridge': redbridge, 'boat': boat, 'rgate': lambda: P1.gate('rgate', '#6d6a70', '#24302e', '#8a1f16', '#e8b04a'),
    'ktower0': lambda: ktower(0), 'ktower1': lambda: ktower(1), 'kwall': kwall, 'palace': palace, 'kgate': kgate, 'brazier': brazier, 'statue': statue, 'banner2': kbanner, 'pier': pier, 'rubble0': lambda: rubble(0), 'rubble1': lambda: rubble(1), 'scrap0': lambda: scrap(0), 'scrap1': lambda: scrap(1), 'parapet': parapet, 'rod': rod, 'ktent0': lambda: ktent(0), 'ktent1': lambda: ktent(1), 'krack': krack, 'kfire': kfire, 'kruin0': lambda: kruin(0), 'kruin1': lambda: kruin(1), 'snag0': lambda: snag(0), 'snag1': lambda: snag(1), 'stairs': stairs})
