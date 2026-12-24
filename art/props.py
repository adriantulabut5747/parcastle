"""Things the world is made of: trees, stones, houses, carts, lamps. Static: aK.x carries how much the wind moves a point."""
from kit import *
STONE = '#7f7b74'; TIMBER = '#5c4128'; DARKW = '#3f2c1c'; PLASTER = '#cbbb9c'
class Prop(Model):
    def __init__(s, name, dens=.6): super().__init__(name, dens=dens)
def leaves(m, centers, n, size, col, col2, seed=0, wind=.6, flat=.55, mat='leaf', up=.25, glow=0.):
    """a crown of real leaves: little folded blades standing on soft lumps, each facing its lump's outside"""
    r = np.random.default_rng(seed); V, F, U, C, N_ = [], [], [], [], []; tot = sum(c[1][0] * c[1][1] for c in centers); n = max(8, int(n * S.Q ** 1.3)); size = size / S.Q ** .55
    P, D = [], []
    for c, rad in centers:
        k = max(4, int(n * rad[0] * rad[1] / tot)); d = r.normal(size=(k, 3)); d[:, 1] = np.abs(d[:, 1]) * 1. - .35 * (r.random(k) < .45); d /= np.linalg.norm(d, axis=1, keepdims=True); q = r.random(k) ** .28; P.append(np.array(c) + d * np.array(rad) * (.62 + .42 * q)[:, None]); D.append(d)
    P, D = np.vstack(P), np.vstack(D); k = len(P); t = np.cross(D, r.normal(size=(k, 3))); t /= np.linalg.norm(t, axis=1, keepdims=True) + 1e-9; b = np.cross(D, t); tilt = D * up + np.array([0, -.15, 0]); s = size * r.uniform(.7, 1.3, k)[:, None]
    a0 = P - t * s; a1 = P + t * s + tilt * s; w = b * s * flat; mid = P + D * s * .16; tri = np.stack([a0, mid + w, a1, a0, a1, mid - w], 1); V = tri.reshape(-1, 3); F = np.arange(len(V)).reshape(-1, 3); fn = fnorm(V, F); o = (fn * np.repeat(D, 2, 0)).sum(1) < 0; F[o] = F[o][:, ::-1]; uv = np.tile([[0, 0], [.5, .5], [0, 1], [0, 0], [0, 1], [-.5, .5]], (k, 1)) * .24
    M = Mesh(V, F, uv); M.tag = np.repeat(D, 6, 0); y = P[:, 1]; hy = (y - y.min()) / (np.ptp(y) + 1e-6); mixv = np.clip(hy * .75 + r.random(k) * .45 - .1, 0, 1); cv = np.repeat(mixv, 6)
    m.put(M, mat, col, col2=col2, pat=lambda V: cv[:len(V)] if len(V) == len(cv) else np.full(len(V), .5), vary=0, wear=0, wind=wind, crease=180, dens=1, glow=glow); m.parts[-1]['soft'] = M.tag; m.parts[-1]['cv'] = cv
def larch(seed=0, h=3.6, gold=1.):
    r = np.random.default_rng(seed); m = Prop(f'larch{seed}'); bend = r.normal(size=2) * .12; P = lambda t: A(bend[0] * t ** 2 * h * .4, t * h, bend[1] * t ** 2 * h * .4)
    m.put(tube([P(t) for t in (0, .15, .4, .7, 1.)], [.13, .095, .07, .045, .012], 8, 9), 'bark', '#6b5038', wind=lambda V: np.clip(V[:, 1] / h, 0, 1) ** 2 * .35, uvrot=True, dens=.7); m.put(tube([A(0, -.05, 0), A(0, .16, 0)], [.24, .11], 8, 3, caps=(0, 0)).warp(lambda V: V * np.c_[1 + .25 * np.cos(np.arctan2(V[:, 0], V[:, 2]) * 5), np.ones(len(V)), 1 + .25 * np.cos(np.arctan2(V[:, 0], V[:, 2]) * 5)]), 'bark', '#5d452f', dens=.7, uvrot=True)
    cs = []; tiers = 9
    for i in range(tiers):
        t = .2 + .78 * i / (tiers - 1); R = (1 - t) ** .8 * h * .27 + .06; nb = 5 if i < 7 else 3
        for j in range(nb):
            a = i * 2.4 + j * 2 * PI / nb + r.normal() * .2; L = R * r.uniform(.8, 1.15); p = P(t); e = p + A(np.sin(a) * L, -.10 * L + .03, np.cos(a) * L)
            if fine(): m.put(tube([p, (p + e) / 2 + A(0, .03, 0), e], [.018, .012, .004], 4, 3), 'bark', '#5d452f', wind=lambda V, t=t: np.full(len(V), .3 * t + .1), wear=0)
            cs.append((tuple(p * .42 + e * .58), (L * .42, .085 + .05 * L, L * .42)))
        cs.append((tuple(P(t)), (R * .45, .13, R * .45)))
    c = (('#a8621c', '#f2b640'), ('#b5701f', '#f7cb58'), ('#8c4f1a', '#e59a30'))[seed % 3] if gold else ('#49602a', '#9bb04a'); dk = mix(c[0], '#3a2410', .45); BV, BU, BC, BF = [], [], [], []; nb0 = 0
    for i in range(11 if fine() else 9): # boughs that sweep out and hang, each cut into fingers of needles
        q = i / (10 if fine() else 8); t = .19 + .76 * q; R = (1 - t) ** .78 * h * .30 + .07; nb = (7 if q < .5 else 5) if fine() else 6
        for j in range(nb):
            a = i * 1.37 + j * 2 * PI / nb + r.normal() * .16; L = R * r.uniform(.84, 1.14); w = L * .46 + .04; nv = 9 if fine() else 5; v = np.linspace(0, 1, nv)[:, None]; u = np.linspace(-1, 1, 4 if fine() else 3)[None]; wd = w * np.sin(np.clip(v * .86 + .14, 0, 1) * PI) ** .6 * np.where(np.arange(nv)[:, None] % 2 == 0, 1., .52) * (1 - .85 * (v == 1)); up_ = .10 * L * np.sin(v * PI) - .40 * L * v ** 2.1 - np.abs(u) ** 1.6 * wd * .55
            x = u * wd * .5; z = v * L + np.abs(u) * -.10 * L * (v > 0); p = P(t); X = np.stack([p[0] + np.sin(a) * z + np.cos(a) * x, p[1] + up_ + .02 * r.normal(), p[2] + np.cos(a) * z - np.sin(a) * x], -1); BV.append(X); BC.append(np.clip((v ** 1.1) * .9 + .3 * np.abs(u) * v + r.normal() * .10, 0, 1) * np.ones_like(x)); BU.append(np.stack([v * L * np.ones_like(x), x], -1))
    Ms = [grid(X, U) for X, U in zip(BV, BU)]
    for M_ in Ms:
        if fnorm(M_.V, M_.F)[:, 1].sum() < 0: M_.flip()
    M = join(Ms); cv = np.concatenate([C_.ravel() for C_ in BC]); WD = lambda V: np.clip(V[:, 1] / h, 0, 1) * .5 + .12; m.put(M, 'needles', dk, col2=c[1], wind=WD, wear=0, crease=80, dens=2.4, vary=.1); m.parts[-1]['cv'] = cv; U_ = M.copy().flip(); U_.V = U_.V - A(0, .022, 0); fine() and m.put(U_, 'needles', mix(c[0], '#2a1808', .5), wind=WD, wear=0, crease=80, dens=2.4, vary=0)
    for i in range(5 if fine() else 3): t = .24 + .62 * i / (4 if fine() else 2); R = (1 - t) ** .8 * h * .085 + .03; m.put(ball((R, h * .10, R), 3, tuple(P(t) + A(0, -.02, 0))).noise(.04, 4, 2, i), 'needles', dk, wind=.3 * t + .1, wear=0, dens=1.5)
    leaves(m, cs, 980, .05, mix(c[0], c[1], .35), mix(c[1], '#ffffff', .12), seed, .7, .5); return m
def pine(seed=0, h=4., snow=0.):
    """dark firs: boughs in rings that lift, bend and hang at the tip, each cut into fingers of needles, over a dark heart"""
    r = np.random.default_rng(seed + 50); m = Prop(f'pine{seed}' + ('s' if snow else '')); m.put(tube([A(0, -.05, 0), A(0, h * .5, 0), A(0, h * .97, 0)], [.15, .09, .012], 8, 5), 'bark', '#4d392a', uvrot=True, dens=.7, wind=lambda V: np.clip(V[:, 1] / h, 0, 1) ** 2 * .3)
    m.put(tube([A(0, h * .16, 0), A(0, h * .3, 0), A(0, h * .92, 0)], [.05, h * .115, .02], 9 if fine() else 6, 4), 'needles', '#1a3325' if not snow else '#31483a', wear=0, vary=.1, dens=2.4, wind=lambda V: np.clip(V[:, 1] / h, 0, 1) ** 2 * .3)
    lo, hi = ('#143023', '#5f8a4a') if not snow else ('#27402f', '#f2f6fa'); BV, BU, BC, BF = [], [], [], []; nb0 = 0; T = 13 if fine() else 11
    for i in range(T):
        q = i / (T - 1); t = .14 + .80 * q; R = (1 - t) ** .86 * h * .30 + .08; nb = max(5, int((10 if fine() else 8) - 3 * q))
        for j in range(nb):
            a = i * 1.17 + j * 2 * PI / nb + r.normal() * .12; L = R * r.uniform(.86, 1.12); w = L * (.70 if fine() else .84) + .07; nv = 9 if fine() else 7; v = np.linspace(0, 1, nv)[:, None]; u = np.linspace(-1, 1, 4 if fine() else 3)[None]; wd = w * np.sin(np.clip(v * .84 + .16, 0, 1) * PI) ** .55 * np.where(np.arange(nv)[:, None] % 2 == 0, 1., .46) * (1 - .9 * (v == 1)); up_ = .16 * L * np.sin(v * PI) - .46 * L * v ** 2. - np.abs(u) ** 1.5 * wd * .62
            x = u * wd * .5; z = v * L - np.abs(u) * .16 * L * (v > 0); y0 = t * h + r.normal() * .02; X = np.stack([np.sin(a) * z + np.cos(a) * x, y0 + up_, np.cos(a) * z - np.sin(a) * x], -1); BV.append(X); g_ = np.clip(v ** 1.3 * (.86 + .3 * np.abs(u)) + r.normal() * .10, 0, 1) * np.ones_like(x); BC.append(np.clip(g_ * 1.5 * snow - .2 * np.abs(u), 0, 1) if snow else g_ * .85); BU.append(np.stack([v * L * np.ones_like(x), x], -1))
    Ms = [grid(X, U) for X, U in zip(BV, BU)]
    for M_ in Ms:
        if fnorm(M_.V, M_.F)[:, 1].sum() < 0: M_.flip()
    M = join(Ms); cv = np.concatenate([C_.ravel() for C_ in BC]); WD = lambda V: .1 + .4 * np.clip(V[:, 1] / h, 0, 1) + .2 * np.clip(np.hypot(V[:, 0], V[:, 2]) / (h * .3), 0, 1); m.put(M, 'needles', lo, col2=hi, pat=None, wind=WD, wear=0, crease=80, dens=2.4, vary=.08); m.parts[-1]['cv'] = cv
    def soft(M_, dn=0.): # light runs over the whole tree as over one shaggy cone, not over each bough as if it were a sheet of tin
        fn = fnorm(M_.V, M_.F); n_ = np.zeros_like(M_.V); [np.add.at(n_, M_.F[:, k], fn) for k in range(3)]; n_ /= np.linalg.norm(n_, axis=1, keepdims=True) + 1e-9; n_[n_[:, 1] < 0] *= -1; o_ = np.c_[M_.V[:, 0], 0 * M_.V[:, 1] + .001, M_.V[:, 2]]; o_ /= np.linalg.norm(o_, axis=1, keepdims=True) + 1e-9; q_ = n_ * .55 + o_ * .75 + np.array([0, .42 - dn, 0]); return q_ / np.linalg.norm(q_, axis=1, keepdims=True)
    m.parts[-1]['soft'] = soft(M)
    if fine(): U_ = M.copy().flip(); U_.V = U_.V - A(0, .02, 0); m.put(U_, 'needles', '#12241b', wind=WD, wear=0, crease=80, dens=2.4, vary=0); m.parts[-1]['soft'] = soft(U_, 1.1)
    return m
def bush(seed=0, col=('#3f5a26', '#86a340'), berry=None):
    r = np.random.default_rng(seed + 90); m = Prop(f'bush{seed}'); cs = [((r.normal() * .16, .17 + r.random() * .1, r.normal() * .16), (r.uniform(.17, .27),) * 3) for _ in range(5)]; m.put(blob([(c[0], c[1][0] * .72) for c in cs], .07, .08), 'moss', mix(col[0], '#000000', .45), wear=0, wind=.15); leaves(m, cs, 330, .055, col[0], col[1], seed, .45, .6)
    if berry and fine():
        for i in range(16): c = cs[i % 5]; d = r.normal(size=3); d[1] = abs(d[1]); d /= np.linalg.norm(d); m.put(ball(.018, 2, A(*c[0]) + d * c[1][0] * 1.05), 'glaze', berry, wear=0, wind=.4)
    return m
def chip(M, r, s, n, lo, hi, flat=1.):
    """knock flat faces off a lump"""
    V = M.V
    for _ in range(n): d = r.normal(size=3) * A(1, flat, 1); d /= np.linalg.norm(d); q = V @ d - r.uniform(lo, hi) * np.sqrt(((d * np.array(s)) ** 2).sum()) * .5; V = V - np.where(q > 0, q, 0)[:, None] * d
    M.V = V; return M
def rock(seed=0, s=(1, .75, .9), col=STONE, moss='#66722f', k=1., name='rock', mat='rock'):
    """broken stone: a lump with flat faces knocked off, then a little weather"""
    r = np.random.default_rng(seed + 200); m = Prop(f'{name}{seed}'); M = chip(ball(np.array(s) * .5, 11, pw=2.6), r, s, 24, .6, .92); M.noise(.012, 5, 3, seed); M.V[:, 1] += s[1] * .3; M = boxuv(M)
    m.put(M, mat, col, col2=moss, pat=lambda V: np.clip((vtop(V, s) - .72) * 3 + .9 * noise3(V, 4, seed), 0, 1) * k * .85, crease=24, wear=1.2, vary=.16, dens=1.3, grad=(.62, 1.05)); return m
def vtop(V, s): return np.clip((V[:, 1] - V[:, 1].min()) / (np.ptp(V[:, 1]) + 1e-6), 0, 1)
def cliff(seed=0, col='#7f776e', moss='#66722f', name='cliff', mat='strata'):
    """a tall broken face to stand against the steep ground"""
    r = np.random.default_rng(seed + 300); m = Prop(f'{name}{seed}'); N = 7 if fine() else 5
    for i in range(N):
        w, h, d = r.uniform(.5, .95), r.uniform(1.0, 2.1), r.uniform(.5, .85); x = (i - (N - 1) / 2) * (2.6 / N) + r.normal() * .08; M = chip(ball(A(w, h, d) * .5, 9, pw=4), r, (w, h, d), 16, .66, .95, .45); q = np.floor(M.V[:, 1] * 3.2 + r.random() * 2 + .25 * M.V[:, 0]); M.V[:, 0] += (hash3(np.c_[q, q, q]) - .5) * .07; M.V[:, 2] += (hash3(np.c_[q + 3, q, q]) - .5) * .07; M.noise(.014, 4, 3, seed + i); M.rot('y', r.normal() * .4).rot('z', r.normal() * .1).move(x, h * .36 + r.normal() * .1, r.normal() * .14)
        m.put(boxuv(M), mat, mix(col, '#4f4a44', r.random() * .5), col2=moss, pat=lambda V, h=h: np.clip((V[:, 1] - h * .74) * 6 + noise3(V, 5, i) * .8, 0, 1) * .8, crease=24, wear=1.1, vary=.16, dens=1.5, grad=(.5, 1.08))
    return m
def tuft(seed=0, col=('#4b6126', '#a5b04c'), n=9, h=.2, w=.012, flower=None, name='tuft'):
    r = np.random.default_rng(seed + 400); m = Prop(f'{name}{seed}'); V, F, U, cv = [], [], [], []; n = max(4, int(n * S.Q))
    for i in range(n):
        a = r.random() * 6.283; L = h * r.uniform(.6, 1.2); b = r.uniform(.25, .75) * L; c = A(np.sin(a), 0, np.cos(a)); p = c * r.random() * .05 + A(r.normal() * .03, -.01, r.normal() * .03); t = np.cross([0, 1, 0], c) * w * r.uniform(.8, 1.4); q = p + A(0, L * .55, 0) + c * b * .3; e = p + A(0, L, 0) + c * b; k = len(V); V += [p - t, p + t, q - t * .75, q + t * .75, e]; F += [[k, k + 1, k + 3], [k, k + 3, k + 2], [k + 2, k + 3, k + 4]]; U += [[0, 0], [.02, 0], [0, .1], [.02, .1], [.01, .2]]; cv += [0, 0, .55, .55, 1]
    M = Mesh(V, F, U); cv = np.array(cv); m.put(M, 'leaf', col[0], col2=col[1], pat=lambda V: np.clip(V[:, 1] / h, 0, 1), vary=0, wear=0, wind=lambda V: np.clip(V[:, 1] / h, 0, 1.2) * .8, crease=180, dens=1); m.parts[-1]['soft'] = np.tile([[0, 1., 0]], (len(M.V), 1))
    if flower:
        for i in range(3 if fine() else 2): x, z = r.normal(size=2) * .05; y = h * r.uniform(.8, 1.15); m.put(lathe([(.001, 0), (.022, .012), (.001, .014)], 5, sm=False).move(x, y, z), 'leaf', flower, wind=.8, wear=0); m.put(tube([(x * .4, 0, z * .4), (x, y, z)], .004, 3, 2, caps=(0, 0)), 'leaf', col[0], wind=lambda V: np.clip(V[:, 1] / h, 0, 1) * .8, wear=0)
    return m
# ---------------------------------------------------------------- buildings
def beam(m, a, b, w=.09, d=.07, col=TIMBER, mat='wood', **k):
    a, b = A(*a), A(*b); L = np.linalg.norm(b - a); M = box(L, w, d, .012, 1).rot('z', np.arctan2(b[1] - a[1], np.hypot(b[0] - a[0], b[2] - a[2]))).rot('y', -np.arctan2(b[2] - a[2], b[0] - a[0])).move(*((a + b) / 2)); m.put(M, mat, col, dens=1.6, wear=1., vary=.14, **k)
def window(m, x, y, z, w=.24, h=.3, face='z', lit=1., sg=1, shut='#5b2f22', box_=None, T=None):
    g = []; g.append((box(w, h, .02, .004), 'glaze', '#f2b65a' if lit else '#26313a', dict(glow=lit * .3, wear=0, ao=.3))); g += [(frame(w + .07, h + .07, .04, .06), 'wood', DARKW, {}), (box(.018, h, .035, .004), 'wood', DARKW, {}), (box(w, .018, .035, .004), 'wood', DARKW, {}), (box(w + .16, .035, .1, .01, 1, (0, -h / 2 - .045, .02)), 'wood', TIMBER, {})]
    if shut:
        for q in (-1, 1): g.append((box(w * .5, h + .04, .026, .006, 1, (q * (w * .75 + .045), 0, .02)), 'planks', shut, dict(uvrot=True, dens=3))); g.append((box(w * .42, .022, .034, .004, 1, (q * (w * .75 + .045), h * .28, .024)), 'iron', '#2b2a2c', {}))
    if box_: g.append((box(w + .14, .07, .09, .012, 1, (0, -h / 2 - .1, .075)), 'wood', '#6b4a2e', {})); g += [(ball((.045, .04, .04), 3, ((i - 2.5) * (w + .06) / 6, -h / 2 - .045 + .012 * (i % 2), .08)), 'leaf', box_[i % len(box_)], dict(wear=0)) for i in range(6 if fine() else 3)]
    R = T if T is not None else {('z', 1): np.eye(3), ('z', -1): rotm('y', PI), ('x', 1): rotm('y', PI / 2), ('x', -1): rotm('y', -PI / 2)}[(face, sg)]
    for M, mt, c, k in g: m.put(M.mat(R).move(x, y, z), mt, c, **k)
def gable(m, W, D, y, H, over=.22, th=.07, col='#6a4a34', mat='shingle', sag=.05, snow=0., ridge=True, x0=0., z0=0., axis='x'):
    """a pitched roof along x: two thick sagging slopes with ragged feet, boards, rafters' ends"""
    L = W + over * 2; hd = D / 2 + over; sl = np.arctan2(H, D / 2); fy = H / (D / 2)
    for q in (1, -1):
        def f(u, v, q=q): xx = (u - .5) * L; zz = v * hd; dip = sag * (np.cos((u - .5) * PI) * 1.) * (1 - v * .4); return np.stack([xx * (1 + .02 * v), y + H - zz * fy * (1 - .06 * np.sin(v * PI)) - dip + .012 * np.sin(u * 23 + v * 5), q * zz], -1)
        M = sheet(f if q > 0 else (lambda u, v, f=f: f(1 - u, v)), 12, 9, th); m.put(_ax(M, axis, x0, z0), mat, col, col2='#f2f5fa' if snow else mix(col, '#2c2620', .5), pat=(lambda V: np.clip(snow * 1.6 - .5 + noise3(V, 1.6, 3) * .9 + (V[:, 1] - y) / H * .4, 0, 1)) if snow else (lambda V: np.clip(noise3(V, 1.3, 5) * .8, 0, 1)), dens=1.0, crease=40, wear=.5, vary=.12)
        for e in (0, 1): p = [f(np.array(float(e)), np.array(t)) + A(.0, .015, 0) for t in np.linspace(0, 1.02, 5)]; m.put(_ax(strap(p, [(1 if e else -1, 0, 0)] * 5, .1, .04, 6), axis, x0, z0), 'wood', DARKW, dens=1.6, wear=1.)
        if fine():
            for i in range(int(L / .3)): xx = (i + .5) / int(L / .3) * W - W / 2; m.put(_ax(box(.05, .06, .2, .01, 1).rot('x', -q * -sl * .9 if q > 0 else sl * -.9).move(xx, y + H - hd * fy * .94 - .05, q * hd * .92), axis, x0, z0), 'wood', DARKW, dens=1.6)
    if ridge: m.put(_ax(tube([(-L / 2 - .02, y + H + .03, 0), (0, y + H + .03 - sag, 0), (L / 2 + .02, y + H + .03, 0)], .055, 7, 7, caps=(2, 2)), axis, x0, z0), mat, mix(col, '#000000', .2), dens=1.)
def _ax(M, axis, x0, z0):
    if axis == 'z': M.V = np.c_[M.V[:, 2], M.V[:, 1], -M.V[:, 0]]
    return M.move(x0, 0, z0)
def chimney(m, x, z, y0, y1, w=.26, col='#8a7f74'):
    m.put(box(w, y1 - y0, w, .02, 1, (x, (y0 + y1) / 2, z), 2), 'masonry', col, dens=1.5, wear=.8); m.put(box(w + .08, .07, w + .08, .015, 1, (x, y1, z)), 'masonry', mix(col, '#000000', .15), dens=1.5); [m.put(tube([(x + q * .055, y1, z), (x + q * .055, y1 + .12, z)], [.042, .036], 8, 2, caps=(0, 0)), 'tile', '#8a4a30', dens=2) for q in (-1, 1)]; m.mark('smoke', (x, y1 + .14, z))
def house(name, W=1.7, D=1.35, st=.62, up=.62, H=.95, roof='#6e4b35', rmat='shingle', plaster=PLASTER, shut='#5b2f22', jet=.1, seed=0, balcony=False, flowers=('#d8504a', '#f0c24a', '#e8e2d4'), snow=0., lit=1.):
    """a mountain house: stone foot, timbered upper floor that leans out a little, deep roof"""
    m = Prop(name); r = np.random.default_rng(seed); m.put(box(W, st + .12, D, .035, 2, (0, st / 2 - .06, 0), 5), 'masonry', '#7f776b', dens=1.15, wear=1., grad=(.72, 1.05), vary=.12)
    for x in (-1, 1):
        for z in (-1, 1):
            for i in range(4): s_ = .15 + .03 * ((i + (x > 0)) % 2); m.put(box(s_, st / 4 - .012, .33 - s_ + .02, .015, 1, (x * (W / 2 - .05), (i + .5) * st / 4, z * (D / 2 - .05))), 'rock', '#8f8677', dens=1.4, wear=1.)
    W2, D2 = W + jet * 2, D + jet * 2; y = st; m.put(box(W2, up, D2, .012, 1, (0, y + up / 2, 0), 4), 'plain', plaster, dens=.9, vary=.1, wear=.2, grad=(.86, 1.02)); m.put(box(W2 + .06, .09, D2 + .06, .015, 1, (0, y, 0)), 'wood', TIMBER, dens=1.6, wear=1.)
    # timber frame on each side
    for z, sz in ((D2 / 2 + .012, 1), (-D2 / 2 - .012, -1)):
        beam(m, (-W2 / 2, y + up - .03, z), (W2 / 2, y + up - .03, z)); n = 5
        for i in range(n): xx = -W2 / 2 + .045 + i * (W2 - .09) / (n - 1); beam(m, (xx, y, z), (xx, y + up, z))
        for q in (-1, 1): beam(m, (q * W2 / 2 * .96, y + .05, z), (q * (W2 / 2 - (W2 - .09) / (n - 1)), y + up - .08, z), .07)
    for x, sx in ((W2 / 2 + .012, 1), (-W2 / 2 - .012, -1)):
        beam(m, (x, y + up - .03, -D2 / 2), (x, y + up - .03, D2 / 2)); [beam(m, (x, y, zz), (x, y + up, zz)) for zz in (-D2 / 2 + .045, 0, D2 / 2 - .045)]; [beam(m, (x, y + .05, q * (D2 / 2 - .08)), (x, y + up - .08, q * .06), .07) for q in (-1, 1)]
        # gable end
        g = extrude([(-D2 / 2, 0), (D2 / 2, 0), (0, H)], .05, .004).rot('y', PI / 2).move(sx * (W2 / 2 - .03), y + up, 0); m.put(g, 'planks', '#7a5a3c', dens=1.4, uvrot=True, vary=.12); beam(m, (x, y + up, 0), (x, y + up + H * .9, 0)); window(m, x + sx * .0, y + up + H * .36, 0, .2, .24, 'x', lit, sx, None)
    for i, xx in enumerate((-.29, .29)): window(m, xx * W2, y + up * .54, D2 / 2 + .02, .25, .3, 'z', lit if r.random() < .8 else 0, 1, shut, flowers); window(m, xx * W2, y + up * .54, -D2 / 2 - .02, .25, .3, 'z', lit, -1, shut)
    for sx in (1, -1): window(m, sx * (W2 / 2 + .02), y + up * .54, .0 + D2 * .25, .2, .28, 'x', lit, sx, shut)
    # door under its little hood
    dx = -W * .22; m.put(box(.36, .5, .05, .02, 1, (dx, .25, D / 2 + .012)), 'planks', '#6b4326', dens=2.6, uvrot=True, wear=1.); m.put(frame(.46, .56, .06, .09).move(dx, .27, D / 2 + .02), 'rock', '#8f8677', dens=1.6, wear=1.); m.put(ball(.022, 3, (dx + .11, .25, D / 2 + .05)), 'gold', '#c79c44'); m.put(box(.56, .06, .24, .015, 1, (dx, .03, D / 2 + .13)), 'rock', '#9a9184', dens=1.4)
    m.put(sheet(lambda u, v: np.stack([dx + (u - .5) * .62, .72 - v * .12, D / 2 + .02 + v * .3], -1), 4, 3, .04), rmat, roof, dens=1.3); [beam(m, (dx + q * .25, .48, D / 2 + .03), (dx + q * .25, .62, D / 2 + .25), .04, .04) for q in (-1, 1)]
    window(m, W * .22, st * .52, D / 2 + .02, .24, .24, 'z', lit, 1, None); m.put(ball((.05, .07, .05), 4, (dx + .3, .55, D / 2 + .07)), 'glaze', '#ffcf7a', glow=1., wear=0); m.mark('lamp', (dx + .3, .55, D / 2 + .12)); m.put(ring(.045, .008, 8, 4, 1, (dx + .3, .62, D / 2 + .07)), 'iron', '#2b2a2c')
    if balcony:
        m.put(box(W2 * .62, .05, .34, .01, 1, (.1, y + .02, D2 / 2 + .17)), 'planks', '#6b4a2e', dens=2, wear=1.); [beam(m, (.1 + q * W2 * .31, y + .02, D2 / 2 + .32), (.1 + q * W2 * .31, y + .28, D2 / 2 + .32), .04, .04) for q in (-1, -.5, 0, .5, 1)]; beam(m, (.1 - W2 * .32, y + .28, D2 / 2 + .32), (.1 + W2 * .32, y + .28, D2 / 2 + .32), .045, .05)
    gable(m, W2, D2, y + up + .025, H, .24, .075, roof, rmat, .05, snow); chimney(m, W * .28, -D * .18, y + up, y + up + H + .28); return m
def gate(name='gate', stone='#7d7770', roof='#2c2a30', cloth='#17161a', trim='#d8a93e'):
    """the castle's outer gate: twin towers, a portcullis, banners in black and gold. The road runs in along +X"""
    m = Prop(name, .6); r = np.random.default_rng(4)
    for q in (-1, 1):
        z = q * 1.75; m.put(lathe([(1.0, -.6), (.93, .0), (.84, .35), (.8, 1.6), (.8, 2.5), (.92, 2.72), (.95, 2.95)], 26).move(0, 0, z), 'masonry', stone, dens=1.1, crease=50, wear=.8, grad=(.6, 1.06), vary=.12); m.put(ring(.85, .06, 26, 6, 1.4, (0, .38, z)), 'rock', '#99928a', dens=1.4); m.put(ring(.82, .05, 26, 6, 1.4, (0, 1.75, z)), 'rock', '#99928a', dens=1.4)
        for i in range(10): a = i / 10 * 2 * PI; m.put(box(.3, .34, .2, .03, 1).rot('y', a).move(np.sin(a) * .87, 3.1, z + np.cos(a) * .87), 'masonry', stone, dens=1.2, wear=1.)
        m.put(lathe([(1.02, 3.2), (.86, 3.34), (.5, 4.05), (.2, 4.65), (.05, 5.0)], 24).move(0, 0, z), 'shingle', roof, dens=1.2, crease=50, col2='#4a4038', pat=lambda V: np.clip(noise3(V, 2, 2), 0, 1)); m.put(tube([(0, 4.95, z), (0, 5.35, z)], .025, 6, 2), 'gold', trim); m.put(ball(.07, 4, (0, 5.08, z)), 'gold', trim); m.mark('flag' + ('a' if q < 0 else 'b'), (0, 5.32, z))
        for a in (PI * 1.5, PI * 1.12, PI * 1.88): p = A(np.sin(a) * .81, 2.1, z + np.cos(a) * .81); m.put(box(.13, .42, .06, .02, 1).rot('y', a).move(*p), 'glaze', '#f0b050', glow=.35, wear=0); m.put(frame(.22, .52, .05, .09).rot('y', a).move(*p), 'rock', '#99928a', dens=1.6)
        # banner on the road side
        [m.put(M_.rot('y', -PI / 2).move(-.88, 1.62, z), 'cloth', cloth if k_ == 'cloth' else trim, wind=lambda V: np.clip((1.6 - V[:, 1]) * .25, 0, .3), dens=2, vary=.04, wear=.2) for M_, k_ in pennon(.5, 1.02, 'star')]; m.put(tube([(-.88, 1.64, z - .31), (-.88, 1.64, z + .31)], .022, 6, 2), 'gold', trim)
        m.mark('torch' + ('a' if q < 0 else 'b'), (-.98, 1.0, z - q * .6)); p = A(-.9, .92, z - q * .6); m.put(tube([p, p + A(-.1, .1, 0)], [.02, .035], 6, 2), 'iron', '#2b2a2c'); m.put(lathe([(.03, 0), (.07, .1)], 8).move(*(p + A(-.1, .06, 0))), 'iron', '#2b2a2c')
    # arch and gatehouse
    m.put(box(.95, 1.15, 2.2, .03, 1, (.05, 2.45, 0), 5), 'masonry', stone, dens=1.1, wear=.9); 
    for i in range(11): a = (i / 10 - .5) * PI; m.put(box(1.06, .24, .3, .02, 1).rot('x', a).move(.05, 1.18 + np.cos(a) * .93, np.sin(a) * .98), 'rock', mix('#a09890', '#7d766e', r.random()), dens=1.5, wear=1.)
    for i in range(7): m.put(box(.3, .32, .2, .03, 1, (-.36, 3.16, (i - 3) * .32)), 'masonry', stone, dens=1.2, wear=1.)
    for i in range(7): z = (i - 3) * .255; m.put(tube([(.1, .86, z), (.1, 2.1, z)], .026, 6, 2), 'iron', '#35343a'); m.put(tube([(.1, .86, z), (.1, .74, z)], [.03, .002], 6, 2), 'iron', '#4a4950')
    for y in (1.05, 1.4, 1.75): m.put(box(.05, .06, 1.85, .008, 1, (.1, y, 0)), 'iron', '#35343a')
    s_ = ball((.09, .27, .27), 6, (-.46, 2.62, 0), 2.6); m.put(s_, 'gold', trim); m.put(ball((.06, .2, .2), 6, (-.5, 2.62, 0), 2.6), 'glaze', '#17161a'); m.put(join([box(.03, .2, .05, .008, 1, (-.56, 2.62, 0)), box(.03, .05, .2, .008, 1, (-.56, 2.66, 0))]), 'gold', trim); 
    # walls running off to both sides
    for q in (-1, 1):
        for i in range(5): z = q * (3.05 + i * 1.1); m.put(box(.66, 2.4 - i * .06, 1.14, .02, 1, (.25 + i * .05, .8, z), 3), 'masonry', stone, dens=1.1, grad=(.6, 1.05), wear=.8); [m.put(box(.24, .3, .32, .03, 1, (-.02 + i * .05, 2.12 - i * .03, z + k * .28)), 'masonry', stone, dens=1.2, wear=1.) for k in (-1, 1)]
    return m
def fence(n=3):
    m = Prop('fence'); r = np.random.default_rng(6)
    for i in range(n): x = (i - (n - 1) / 2) * .55; m.put(box(.07, .46, .07, .014, 1).rot('z', r.normal() * .05).move(x, .2, 0), 'wood', '#7a5c3e', dens=1.8, wear=1., vary=.16, uvrot=False)
    for y in (.18, .33): m.put(tube([(-.8, y + .01, .045), (0, y - .012, .05), (.8, y + .015, .045)], [.026, .03, .024], 6, 5), 'wood', '#8a6a48', dens=1.6, wear=.8, vary=.16)
    return m
def barrel():
    m = Prop('barrel'); m.put(lathe([(.001, 0), (.135, 0), (.165, .13), (.172, .2), (.165, .27), (.135, .4), (.12, .4), (.12, .375), (.001, .375)], 14, sm=False), 'planks', '#7d5634', dens=2.4, uvrot=True, wear=.6, crease=40); [m.put(ring(R, .009, 16, 5, 2.4, (0, y, 0)), 'iron', '#45444a') for R, y in ((.15, .05), (.17, .14), (.17, .26), (.15, .35))]; return m
def crate():
    m = Prop('crate'); m.put(box(.34, .34, .34, .012, 1, (0, .17, 0)), 'planks', '#86623c', dens=2.6, wear=1.)
    for q in (-1, 1):
        for f in (0, 1): M = frame(.36, .36, .05, .025).move(0, .17, q * .172); m.put(M.rot('y', f * PI / 2), 'wood', '#6b4a2c', dens=2, wear=1.)
    return m
def hay():
    m = Prop('hay'); m.put(lathe([(.001, -.24), (.29, -.24), (.32, -.2), (.32, .2), (.29, .24), (.001, .24)], 20, sm=False).rot('z', PI / 2).move(0, .31, 0).noise(.02, 9), 'thatch', '#d2a848', dens=1.6, crease=60, wear=.4); [m.put(ring(.325, .01, 20, 4).rot('z', PI / 2).move(x, .31, 0), 'rope', '#8a6a3c') for x in (-.12, .12)]; return m
def cart():
    m = Prop('cart'); m.put(box(1.0, .05, .56, .01, 1, (0, .36, 0)), 'planks', '#7d5a38', dens=2, wear=1.); [m.put(box(1.04, .2, .035, .008, 1, (0, .47, z)), 'planks', '#86623c', dens=2, wear=1.) for z in (-.28, .28)]; m.put(box(.035, .2, .56, .008, 1, (-.5, .47, 0)), 'planks', '#86623c', dens=2, wear=1.)
    for z in (-.36, .36):
        m.put(ring(.25, .028, 20, 6, 1).rot('x', PI / 2).move(.05, .25, z), 'wood', '#5d4027', wear=1.); m.put(ball(.05, 4, (.05, .25, z)), 'iron', '#45444a')
        for i in range(8): a = i * PI / 4; m.put(tube([(.05, .25, z), (.05 + np.cos(a) * .24, .25 + np.sin(a) * .24, z)], .014, 5, 2), 'wood', '#6b4a2c')
    for z in (-.18, .18): m.put(tube([(.45, .36, z), (.9, .3, z), (1.25, .12, z)], .024, 6, 5), 'wood', '#6b4a2c')
    m.put(ball((.42, .2, .24), 6, (-.05, .5, 0)).noise(.03, 7), 'thatch', '#d2a848', dens=1.6); return m
def lamp(glow=1., col='#ffc774', name='lamp', h=1.15, post=DARKW):
    m = Prop(name); m.put(tube([(0, -.05, 0), (0, h, 0)], [.045, .035], 7, 2), 'wood', post, dens=1.6, uvrot=False, wear=.8); m.put(box(.16, .1, .16, .02, 1, (0, .03, 0)), 'rock', '#8d867c', dens=1.5); beam(m, (-.02, h - .04, 0), (.3, h - .04, 0), .045, .045); beam(m, (0, h - .26, 0), (.18, h - .06, 0), .035, .035); lantern(m, .25, h - .12, 0, 1., glow, col); return m
def lantern(m, x, y, z, k=1., glow=1., col='#ffc774'):
    m.put(tube([(x, y, z), (x, y + .07 * k, z)], .006, 4, 2), 'iron', '#2b2a2c'); m.put(lathe([(.012 * k, y), (.075 * k, y - .035 * k), (.07 * k, y - .045 * k)], 8, sm=False).move(x, 0, z), 'iron', '#2b2a2c'); m.put(lathe([(.045 * k, y - .17 * k), (.055 * k, y - .05 * k)], 8, sm=False).move(x, 0, z), 'glaze', col, glow=glow, wear=0, vary=0, ao=.2); m.put(lathe([(.001, y - .19 * k), (.06 * k, y - .185 * k), (.06 * k, y - .165 * k), (.001, y - .165 * k)], 8, sm=False).move(x, 0, z), 'iron', '#2b2a2c'); [m.put(tube([(x + np.sin(a) * .058 * k, y - .17 * k, z + np.cos(a) * .058 * k), (x + np.sin(a) * .064 * k, y - .045 * k, z + np.cos(a) * .064 * k)], .005 * k, 4, 2), 'iron', '#2b2a2c') for a in (0, PI / 2, PI, PI * 1.5)]; m.mark('lamp', (x, y - .1 * k, z))
def logs():
    m = Prop('logs'); k = 0
    for row, n in ((0, 4), (1, 3), (2, 2)):
        for i in range(n): r_ = .085 + .012 * ((i * 7 + row * 3) % 3); m.put(tube([(-.42, .09 + row * .15, (i - (n - 1) / 2) * .18), (.42 + .03 * (i % 2), .09 + row * .15, (i - (n - 1) / 2) * .18)], r_, 9, 2, caps=(2, 2)), 'bark', '#6b4f36', dens=1.4, wear=.6, vary=.12); [m.put(tube([(q * (.425 + .03 * (i % 2) * (q > 0)), .09 + row * .15, (i - (n - 1) / 2) * .18), (q * (.43 + .03 * (i % 2) * (q > 0)), .09 + row * .15, (i - (n - 1) / 2) * .18)], r_ * .88, 9, 2, caps=(2, 2)), 'wood', '#d0a468', dens=3) for q in (-1, 1)]
    return m
def well():
    m = Prop('well'); m.put(lathe([(.42, -.1), (.42, .4), (.4, .44), (.3, .44), (.29, .4), (.29, .1)], 18, sm=False), 'masonry', '#8d857a', dens=1.5, wear=1., crease=40); m.put(lathe([(.001, .16), (.29, .16)], 16), 'glaze', '#1c3038'); [beam(m, (q * .36, .3, 0), (q * .36, 1.05, 0), .07, .07) for q in (-1, 1)]; beam(m, (-.42, .82, 0), (.42, .82, 0), .06, .06); m.put(tube([(-.3, .82, 0), (.3, .82, 0)], .07, 10, 2, caps=(2, 2)), 'rope', '#b99d68', dens=1.4, uvrot=True); m.put(tube([(.05, .8, .06), (.05, .5, .06)], .008, 4, 2), 'rope', '#b99d68'); m.put(lathe([(.06, .4), (.08, .52), (.07, .52), (.055, .42)], 10, sm=False).move(.05, 0, .06), 'planks', '#7d5634', dens=3); gable(m, .75, .6, 1.02, .3, .12, .05, '#6e4b35', sag=.02); return m
def sign():
    m = Prop('sign'); m.put(box(.08, .8, .08, .015, 1, (0, .38, 0)), 'wood', DARKW, dens=1.8, wear=1.); m.put(extrude([(-.12, -.07), (.3, -.07), (.38, 0), (.3, .07), (-.12, .07)], .035, .008).move(.02, .66, .05), 'wood', '#8a6a48', dens=1.6, wear=1.); m.put(extrude([(.12, -.06), (-.26, -.06), (-.33, 0), (-.26, .06), (.12, .06)], .035, .008).rot('y', .3).move(-.02, .47, .05), 'wood', '#7d5f3f', dens=1.6, wear=1.); return m
def belltower(snow=0.):
    """the village chapel's tower; its bell can be rung"""
    m = Prop('belltower'); m.put(box(1.0, 1.9, 1.0, .03, 2, (0, .85, 0), 6), 'masonry', '#827a6d', dens=1.1, wear=1., grad=(.7, 1.06)); m.put(box(1.12, .1, 1.12, .02, 1, (0, 1.84, 0)), 'rock', '#928878', dens=1.4, wear=1.); m.put(box(1.1, .12, 1.1, .02, 1, (0, .02, 0)), 'rock', '#8b8377', dens=1.4)
    for x in (-1, 1):
        for z in (-1, 1): m.put(box(.13, .8, .13, .015, 1, (x * .42, 2.26, z * .42)), 'wood', TIMBER, dens=1.6, wear=1.); [m.put(box(.18, .28, .06, .02, 1, (x * .43, y, z * .5)), 'rock', '#928878', dens=1.4, wear=1.) for y in (.3, .75, 1.2, 1.6)]
    for a in range(4): R = rotm('y', a * PI / 2); window(m, *(R @ A(0, 1.2, .51)), .2, .46, T=R, lit=.8, shut=None); b1, b2 = R @ A(-.4, 2.62, .42), R @ A(.4, 2.62, .42); beam(m, b1, b2, .09, .09)
    m.put(box(.4, .62, .07, .03, 1, (0, .3, .51)), 'planks', '#5d3a22', dens=2.6, uvrot=True, wear=1.); m.put(frame(.52, .7, .07, .1).move(0, .33, .52), 'rock', '#928878', dens=1.6)
    pr = [(.82, 2.6), (.66, 2.78), (.42, 3.3), (.16, 4.0), (.03, 4.35)]; M = lathe(pr, 4, sm=True, m=9); M = lathe(pr, 8, m=9); M.V = np.c_[M.V[:, 0], M.V[:, 1], M.V[:, 2]]; m.put(M, 'shingle', '#5d4334', dens=1.2, crease=30, wear=.6, col2='#f2f5fa' if snow else '#3f4a3a', pat=lambda V: np.clip(noise3(V, 2.2, 4) + snow, 0, 1)); m.put(tube([(0, 4.3, 0), (0, 4.75, 0)], .02, 5, 2), 'gold', '#d8a93e'); m.put(ball(.06, 4, (0, 4.42, 0)), 'gold', '#d8a93e'); m.put(join([box(.2, .03, .012, .004, 1, (.03, 4.66, 0)), extrude([(.13, 4.63), (.2, 4.66), (.13, 4.69)], .012, .002)]), 'gold', '#d8a93e'); m.mark('bell', (0, 2.45, 0)); return m
def bell():
    m = Prop('bell'); m.put(lathe([(.2, -.36), (.205, -.33), (.165, -.24), (.125, -.12), (.1, -.05), (.03, 0), (.001, .01)], 18), 'gold', '#b98a3a', wear=.6, dens=1.); m.put(lathe([(.185, -.355), (.14, -.24), (.1, -.1), (.001, -.03)], 18).flip(), 'gold', '#6b4a20'); m.put(ball(.045, 4, (0, -.36, 0)), 'iron', '#3a393f'); m.put(tube([(0, -.05, 0), (0, -.34, 0)], .012, 5, 2), 'iron', '#3a393f'); m.put(box(.3, .07, .08, .015, 1, (0, .04, 0)), 'wood', DARKW, dens=2); return m
def stall(col=('#8c2a22', '#e6dcc6'), name='stall'):
    m = Prop(name); [beam(m, (x * .5, 0, z * .3), (x * .5, .78 - z * .07, z * .3), .05, .05) for x in (-1, 1) for z in (-1, 1)]; m.put(box(1.1, .05, .5, .01, 1, (0, .34, .05)), 'planks', '#86623c', dens=2, wear=1.); m.put(box(1.06, .3, .03, .008, 1, (0, .18, .27)), 'planks', '#7d5a38', dens=2, wear=1.); m.put(sheet(lambda u, v: np.stack([(u - .5) * 1.3, .92 - v * .26 + .03 * np.cos(u * 6 * PI * 2) * (v > .9) - .02 * np.sin(u * PI), -.42 + v * .92], -1), 24, 8, .015), 'cloth', col[0], col2=col[1], pat=lambda V: ((V[:, 0] * 5 + 50) % 1 > .5) * 1., dens=.55, vary=.05, wear=.35, wind=lambda V: np.clip(V[:, 2] * .3, 0, .15))
    r = np.random.default_rng(3); [m.put(ball(r.uniform(.035, .05), 3, ((i % 9 - 4) * .11, .4 + .035 * (i > 8), .0 + (i // 9) * .12)), 'glaze', ('#c0392b', '#d98b2b', '#6b8c2f')[i % 3], wear=0) for i in range(18)]; return m
def flagcloth(name='flag', col='#17161a', trim='#d8a93e'):
    m = Prop(name); m.put(sheet(lambda u, v: np.stack([u * .72, .0 - v * .34 * (1 - u * .35), .03 * np.sin(u * 7)], -1), 10, 5, .012), 'cloth', col, col2=trim, pat=lambda V: ((np.abs(V[:, 1] + .17) > .125 - V[:, 0] * .05) | (np.hypot(V[:, 0] - .25, V[:, 1] + .17) < .06)) * 1., wind=lambda V: np.clip(V[:, 0] * 1.3, 0, 1), dens=2, wear=0, crease=80); return m
def mount(seed=0, w=16, h=11, snow=.55, col='#6f7684'):
    """a far mountain"""
    r = np.random.default_rng(seed + 700); m = Prop(f'mount{seed}', 1.); n = 46 if fine() else 22; u, v = np.meshgrid(np.linspace(-1, 1, n), np.linspace(-1, 1, n), indexing='ij'); p = np.stack([u.ravel() * 1.4 + seed, v.ravel() * 1.4, 0 * u.ravel()], 1); rd = sum((1 - np.abs(noise3(p, f, seed + i))) ** 2 * a for i, (f, a) in enumerate(((1.3, .5), (2.7, .28), (5.3, .14), (11, .07)))).reshape(u.shape); d = np.clip(1 - np.maximum(np.abs(u), np.abs(v)) ** 1.5, 0, 1) * np.clip(1.15 - np.hypot(u * .9, v), 0, 1); H = d ** .9 * rd * h * 1.15
    P = np.stack([u * w / 2, H - .4, v * w * .36], -1); M = grid(P, np.stack([u, v], -1)); M.flip() if fnorm(M.V, M.F)[:, 1].sum() < 0 else 0; m.put(boxuv(M), 'strata', col, col2='#eef2f8', pat=lambda V: np.clip((V[:, 1] / h - snow) * 7 + noise3(V, 1.2, seed) * .8, 0, 1), crease=40, dens=.22, vary=.08, wear=0); return m
PROPS = {**{f'larch{i}': (lambda i=i: larch(i, 3.2 + .5 * i)) for i in range(3)}, **{f'pine{i}': (lambda i=i: pine(i, 3.6 + .5 * i)) for i in range(3)}, **{f'pine{i}s': (lambda i=i: pine(i, 3.6 + .5 * i, .85)) for i in range(2)}, 'bush0': lambda: bush(0), 'bush1': lambda: bush(1, ('#6b3c1c', '#c8792c'), '#b3261e'), **{f'rock{i}': (lambda i=i: rock(i, [(1, .75, .9), (1.2, .5, .8), (.8, 1.05, .75), (.6, .4, .55)][i])) for i in range(4)}, **{f'cliff{i}': (lambda i=i: cliff(i)) for i in range(3)}, 'tuft0': lambda: tuft(0), 'tuft1': lambda: tuft(1, ('#5b5a26', '#c9a548'), 10, .24), 'tuft2': lambda: tuft(2, flower='#e8d04c'), 'tuft3': lambda: tuft(3, flower='#d8d6ea'),
    'house0': lambda: house('house0', seed=0, balcony=True), 'house1': lambda: house('house1', 1.5, 1.5, .55, .6, 1.05, '#5d5148', plaster='#d3c4a4', shut='#2f4a3a', seed=1), 'house2': lambda: house('house2', 2.0, 1.3, .7, .58, .9, '#7a4a30', plaster='#cdbb9a', shut='#6b4a1f', seed=2, balcony=True), 'gate': gate, 'fence': fence, 'barrel': barrel, 'crate': crate, 'hay': hay, 'cart': cart, 'lamp': lamp, 'logs': logs, 'well': well, 'sign': sign, 'belltower': belltower, 'bell': bell, 'stall': stall, 'stall1': lambda: stall(('#2f4a3a', '#e6dcc6'), 'stall1'), 'flag': flagcloth, 'mount0': lambda: mount(0), 'mount1': lambda: mount(1, 13, 8, .6)}
def bake(names, path, extra=None):
    out = []
    for n in names: md, l = make(PROPS[n], rays=(80, 40), ao_dist=None); md.name = n; out.append((md, l))
    print(path, [(m.name, [len(d['F']) for d in l]) for m, l in out], pack(path, out, extra))
if __name__ == '__main__':
    import sys; bake(sys.argv[2:] or list(PROPS), sys.argv[1] if len(sys.argv) > 1 else '../assets/props1.pc')
