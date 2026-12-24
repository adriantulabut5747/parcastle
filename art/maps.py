"""The five places. python maps.py larchfall ...   writes assets/m_<name>.pc"""
from land import *; import props as P_, sys, pickle
from people import *
def cached(name, fn):
    p = f'/tmp/pc_{name}.pkl'; m, l = make(fn, rays=(80, 40)); m.name = name; return m, l
class Place:
    def __init__(s, name): s.name = name; s.items = []; s.taken = []; s.kinds = {}
    def add(s, kind, x, z, yaw=0., k=1., y=None, r=None, tint=(1, 1, 1), lean=0.):
        """r: how far others keep off; 0 for none"""
        s.items.append([kind, x, (s.land.at(x, z) if y is None else y), z, k, yaw, lean, *tint]); 
        if r: s.taken.append((x, z, r))
    def many(s, kinds, pts, seed=0, k=(.8, 1.2), tint=.08, sink=0., lean=.04):
        r = np.random.default_rng(seed)
        for x, y, z in pts: t = 1 + r.normal() * tint; s.add(kinds[r.integers(len(kinds))], x, z, r.random() * 6.283, r.uniform(*k), y - sink, None, (t * (1 + r.normal() * tint * .5), t, t * (1 - abs(r.normal()) * tint * .5)), r.normal() * lean)
    def shade(s, lib, small=('tuft',)):
        T, C = [], []
        for it in s.items:
            if it[0].startswith(small) or it[0] not in lib: continue
            d = lib[it[0]][1][-1]; V = d['V'] * it[4]; c, q = np.cos(it[5]), np.sin(it[5]); V = np.c_[V[:, 0] * c + V[:, 2] * q, V[:, 1], -V[:, 0] * q + V[:, 2] * c] + A(it[1], it[2], it[3]); T.append(V[d['F']]); C.append(d['C'][d['F']].mean(1))
        return np.vstack(T), np.vstack(C)
FOLI = ('larch', 'pine', 'bush', 'tuft', 'palm', 'fern', 'vine', 'jungle', 'reed', 'flag', 'gate', 'stall', 'willow', 'maple', 'lilies', 'bamboo')
def larchfall(lib):
    pl = Place('larchfall')
    A_ = [(-25, -7.6, 6.2), (-21, -6.8, 5.9), (-16, -6.2, 5.4), (-11.2, -4.8, 4.9), (-7.4, -6.3, 4.6), (-2.6, -6.9, 4.4), (1.9, -5.6, 3.9), (3.3, -2.1, 3.0), (.4, .9, 2.35), (-5.2, .9, 2.0), (-10.2, 2.2, 1.6), (-11.4, 6., 1.0), (-7.0, 8.1, .6), (-1.2, 6.8, .5), (4.4, 7.0, .55), (9.4, 4.9, .8), (13.6, 4.4, 1.05), (17, 3.5, 1.25), (20.5, 3.2, 1.3)]
    B_ = [(14.6, -17.5, 9.0), (13.2, -13., 7.2), (11.6, -8.8, 5.4), (9.3, -5., 3.9), (8.7, -1.2, 2.4), (9.6, 2.2, 1.3), (11.6, 4.3, 1.0), (13.6, 4.4, 1.05), (17, 3.5, 1.25), (20.5, 3.2, 1.3)]
    def rim(x, z, h, s):
        n = s.n(.12, 4, 9) * 2.2; up = np.clip((-10.2 - z) / 8, 0, 3); h = h + up ** 1.35 * 4.2 * (1 + .25 * s.n(.2, 3, 11)) * np.clip((s.dr - 1.4) / 3, 0, 1) + n * np.clip(up, 0, 1) * .5; w = np.clip((-19 - x) / 7, 0, 2.5) * np.clip((s.dr - 1.5) / 3, 0, 1); h = h + w ** 1.2 * 3.4; e = np.clip((x - 20.5) / 7, 0, 2.5); h = h + e * 1.6; dn = np.clip((z - 11.8) / 5, 0, 2.4); return h - dn ** 1.25 * 3.6 + n * .25 * np.clip(dn, 0, 1)
    d = dict(roads=dict(a=A_, b=B_), width=1.08, rough=.6, bank=8., rim=rim, hills=[(-15.5, -12.2, 7.6, 5, 3.6), (4.6, -10.4, 6.2, 5, 3.0), (-4, -12.2, 6.6, 4, 3.2), (16.5, -5, 3.6, 30, 4.2), (17.2, 10, 1.9, 4, 3.4), (-17.5, 4, 2.3, 20, 4.5), (-15.4, -2.2, 2.9, 30, 1.2), (-8.6, -1.9, 2.25, 30), (-6.4, -2.6, 2.35, 20), (-10.3, -.6, 2.1, 20)],
        spots=[(-13.6, -1.8, 2.9), (-13.0, -8.4, 5.5), (-4.0, -2.6, 2.4), (-.1, -2.5, 2.75), (-.4, -9.4, 4.7), (-7.2, 4.6, 1.35), (-2.4, 3.7, 1.1), (-3.8, 9.8, .6), (5.8, 9.7, .5), (11.9, 7.2, .95), (12.5, 1.3, 1.45)],
        flats=[(-8.6, -1.9, 1.0), (-16.4, 1.0, 1.7), (-17.2, 7.4, 1.8), (-9.6, 11.4, 1.6), (15.8, -4.2, 1.7), (17.4, 9.6, 1.6), (5.6, -9.9, 0.9), (13.2, 10.6, 1.4)],
        streams=[dict(pts=[(6.4, -13.6, 6.9, .55), (6.3, -11.9, 6.5, .55)], w=.55, deep=.4), dict(pts=[(6.3, -10.6, 2.5, .8), (6.2, -8.4, 2.2, .75), (6.0, -5., 1.7, .6), (6.3, -1.6, 1.0, .6), (5.2, 1.8, .42, .65), (2.6, 3.9, .12, .7), (1.35, 6.8, -.06, .62), (1.7, 9.4, -.2, .75), (2.8, 12.4, -.34, .8)], w=.8, over=True, deep=.5, bank=.9)])
    L = pl.land = Land(d); r = np.random.default_rng(11)
    pl.taken += [(x, z, 1.9) for x, _, z in L.spots]
    # the village
    pl.add('belltower', -8.6, -1.9, .35, 1., r=1.0); pl.add('house0', -16.4, 1.0, 1.0, 1.05, r=1.7); pl.add('house2', -17.0, 7.4, 1.35, 1., r=1.8); pl.add('house1', -9.8, 11.5, .15, 1., r=1.6); pl.add('house0', 15.8, -4.2, -.5, 1., r=1.7, tint=(.92, .96, 1.)); pl.add('house1', 17.4, 9.6, -.35, 1.05, r=1.7); pl.add('house2', 13.2, 10.8, .1, .92, r=1.6); pl.add('gate', 20.2, 3.2, 0, 1., y=L.at(19.6, 3.2) - .06, r=3.4)
    pl.add('well', -6.4, -2.6, .3, r=.5); pl.add('stall', -10.7, -1.2, 1.2, r=.7); pl.add('stall1', -9.9, .1, .2, .95, r=.6); pl.add('cart', -14.2, 3.4, .6, r=.8); pl.add('hay', -14.6, 5.3, .4, r=.4); pl.add('hay', -14.9, 4.7, 1.4, .9, r=.4); pl.add('logs', -12.6, 10.6, .5, r=.6); pl.add('logs', 14.2, -2.1, 1.2, r=.6); pl.add('cart', 14.9, 7.9, 2.6, r=.8); pl.add('sign', 7.4, 6.7, .4, r=.3); pl.add('sign', -12.6, -6.9, 1.2, r=.3)
    for x, z in ((-14.9, 2.2), (-15.3, 2.7), (-6.9, -1.4), (11.2, 10.2), (14.9, 9.2), (-8.0, 10.4)): pl.add('barrel', x, z, r.random() * 6, 1., r=.25)
    for x, z in ((-15.5, 2.2), (-11.6, -.9), (11.6, 10.6), (-8.1, 11.0), (16.0, 7.9)): pl.add('crate', x, z, r.random() * 6, 1., r=.3)
    lamps = [(-9.9, -6.7), (-3.9, -5.3), (4.6, -3.7), (-1.9, 2.1), (-8.2, 3.2), (-13.1, 6.6), (-4.6, 5.9), (6.6, 5.0), (11.4, 6.0), (15.6, 5.5), (15.9, 2.1), (10.9, -4.0), (-17.2, -4.7)]
    for x, z in lamps: i = L.rt.query([x, z])[1]; q = L.R[i]; pl.add('lamp', x, z, np.arctan2(-(q[2] - z), q[0] - x), 1., r=.3)
    for x, z, a in ((-13.9, .1, .3), (-12.6, .5, .15), (-14.6, 8.9, -.6), (15.9, 6.6, .1), (10.2, 9.3, .5), (-12.9, 8.9, .5)): pl.add('fence', x, z, a, 1., r=.5)
    # a bridge where the stream goes under the lower road
    pl.add('bridge', 1.42, 6.72, -.03, 1., y=.5)
    # stones worked loose along the verges
    for k in range(150): q = L.R[r.integers(len(L.R))]; a = r.random() * 6.283; x, z = q[0] + np.sin(a) * 1.15, q[2] + np.cos(a) * 1.15; dd = L.rt.query([x, z])[0]; (abs(dd - 1.1) < .22 and abs(x) < 20) and pl.add(['rock3', 'rock1', 'rock0'][r.integers(3)], x, z, r.random() * 6.283, r.uniform(.14, .34), L.at(x, z) - .03)
    # woods, broken rock, grass
    ok = lambda x, z, y, sl, dr, dw: dr > 1.75 and dw > .5 and sl < 1.0 and not (abs(x) < 6 and -3.5 < z < 5.5)
    far = lambda x, z, y, sl, dr, dw: dr > 2.2 and dw > .8 and sl < 1.5 and (z < -9.5 or x < -18.5 or x > 19.5 or z > 10.8)
    pl.many(['larch0', 'larch1', 'larch2'], scatter(L, 34, 1, ok, mind=1.0, taken=pl.taken), 1, (.72, 1.05)); pl.many(['pine0', 'pine1', 'pine2'], scatter(L, 18, 2, ok, mind=1.0, taken=pl.taken + [(i[1], i[3], .8) for i in pl.items]), 2, (.7, 1.0)); T = pl.taken + [(i[1], i[3], .7) for i in pl.items]
    pl.many(['pine0', 'pine1', 'pine2', 'pine0s', 'pine1s', 'larch0', 'larch2'], scatter(L, 150, 3, far, (-32, 32, -27, 15), mind=1.05, taken=T), 3, (.8, 1.35)); T = pl.taken + [(i[1], i[3], .45) for i in pl.items]
    pl.many(['cliff0', 'cliff1', 'cliff2'], scatter(L, 90, 4, lambda x, z, y, sl, dr, dw: sl > .9 and dr > 1.7 and dw > .3, (-24, 24, -17, 13), mind=.62, taken=[(a, b, c * .8) for a, b, c in pl.taken]), 4, (.45, .85), .06, .3); pl.many(['rock0', 'rock1', 'rock2', 'rock3'], scatter(L, 70, 5, lambda x, z, y, sl, dr, dw: dr > 1.35 and (sl > .45 or dw < .35) and dw > -.3, mind=.45, taken=T), 5, (.35, .9), .06, .08)
    pl.many(['bush0', 'bush0', 'bush1'], scatter(L, 90, 6, lambda x, z, y, sl, dr, dw: dr > 1.45 and dw > .3 and sl < .9, mind=.5, taken=T), 6, (.6, 1.15)); pl.many(['tuft0', 'tuft0', 'tuft1', 'tuft1', 'tuft2', 'tuft3'], scatter(L, 1500, 7, lambda x, z, y, sl, dr, dw: dr > 1.12 and dw > .12 and sl < .8 and y < 5, mind=.13, taken=[(a, b, c * .72) for a, b, c in pl.taken]), 7, (.7, 1.5), .1)
    pl.add('mount0', -14, -31, .2, 1.25, y=5); pl.add('mount1', 8, -33, -.3, 1.4, y=6); pl.add('mount0', 27, -27, 1.9, 1.1, y=4); pl.add('mount1', -33, -18, 1.3, 1.2, y=4)
    def paint(l):
        x, z = l.p.T; y = l.h.ravel(); sl = l.slope().ravel(); n1, n2, n3 = l.n(.35, 4, 21), l.n(1.3, 3, 22), l.n(.12, 3, 23); road = np.clip(1.32 - (l.dr + n2 * .16) / l.w * .82, 0, 1) * 1.2; 
        for q in l.spots: i = np.hypot(x - q[0], z - q[2]); road = np.maximum(road, np.clip(1.5 - i / 1.35 + n2 * .1, 0, .62))
        for q in d['flats']: i = np.hypot(x - q[0], z - q[1]); road = np.maximum(road, np.clip(1.35 - i / q[2] + n2 * .25, 0, .7))
        rockw = np.clip((sl - .62) * 1.7 + n2 * .22, 0, 1); snow = np.clip((y - 5.2) * .4 + n1 * .8 + n2 * .3 - rockw * .5, 0, 1); wet = np.clip(.5 - l.dw * 1.3, 0, .8) * (l.dw > -3); rockw = np.maximum(rockw, np.clip(.75 - l.dw * 1.6 + n2 * .4, 0, .9) * (l.dw < 1) * np.clip((l.dr - 1.0) / .35, 0, 1))
        warm = np.clip(.5 + n1 * .5 + n3 * .3, 0, 1)[:, None]; T = np.ones((len(x), 3)) * .5 * (1 + .16 * n2[:, None] + .1 * n1[:, None]); T = T * (np.array([.86, .98, .86]) * (1 - warm) + np.array([1.22, 1.04, .72]) * warm); k = np.clip(road + rockw + snow, 0, 1)[:, None]; T = T * (1 - k) + k * .5 * (1 + .18 * n2[:, None]); ed = np.clip(1 - np.abs(l.dr - l.w * .98) / .4, 0, 1)[:, None]; T = T * (1 - ed * .16); rut = np.exp(-((l.dr - .42) / .13) ** 2)[:, None]; T = T * (1 - rut * .13); return T, np.c_[road, rockw, snow, wet]
    L.mesh(paint, pl.shade(lib)); sp = L.water; w = [river(L, sp[0][0], sp[0][1], 2, 1.2), river(L, sp[1][0], sp[1][1], 2, 1.25, foam=lambda P: np.clip(1 - (P[:, 2] + 10.6) * .9, 0, 1) * .9), fall((6.3, 6.52, -11.85), (6.3, 2.48, -10.5), .6), fall((2.85, -.32, 12.3), (3.4, -5., 13.6), .7)]
    look = dict(dir=[-.62, .52, .42]); ex = dict(name='larchfall', routes=dict(a=['a'], b=['b']), gate=[19.0, 3.25], bounds=[-19, 19, -12, 11.5], lamps=[[it[1], it[2], it[3], it[5], it[4]] for it in pl.items if it[0] == 'lamp']); return pl, L, w, ex
MAPS = dict(larchfall=larchfall)
def bridge():
    """a stone bridge carrying the road (along X) over a stream (along Z)"""
    m = P_.Prop('bridge')
    for q in (-1, 1):
        z = q * 1.24; pts = [(-1.75, -.9), (-1.75, .1), (-.9, .2), (0, .27), (.9, .2), (1.75, .1), (1.75, -.9), (.72, -.9)] + [(np.cos(a) * .72, -.62 + np.sin(a) * .62) for a in np.linspace(0, PI, 9)] + [(-.72, -.9)]
        # wall in columns so the arch stays open
        for i in range(14): x0 = -1.75 + i * .25; xm = x0 + .125; top = .1 + .17 * np.cos(xm / 1.75 * PI / 2); lo = -.62 + np.sqrt(max(0, .72 ** 2 - xm ** 2)) * .86 if abs(xm) < .72 and q > 0 else -.9; m.put(box(.252, top - lo, .26, .004, 1, (xm, (top + lo) / 2, z)), 'masonry', '#857d72', dens=1.3, wear=.6)
        if q > 0:
         for i in range(11): a = (i + .5) / 11 * PI; key = i == 5; m.put(box(.28 + .1 * key, .214, .31 + .05 * key, .014, 1).warp(lambda V: np.c_[V[:, 0], V[:, 1] * (1 + V[:, 0] / .82), V[:, 2]]).rot('z', a).move(np.cos(a) * .80, -.62 + np.sin(a) * (.735 + .03 * key), z), 'rock', mix('#a0978a', '#857c6f', (i % 3) / 2), dens=1.6, wear=1.)
        m.put(strap([(x, .1 + .17 * np.cos(x / 1.75 * PI / 2), z) for x in np.linspace(-1.8, 1.8, 7)], [(0, 1, 0)] * 7, .34, .09, 9), 'rock', '#a0978a', dens=1.4, wear=1.); [m.put(box(.36, .5, .4, .03, 1, (x, .12, z)), 'masonry', '#8d857a', dens=1.4, wear=1.) for x in (-1.75, 1.75)]
    # flagstones from wall to wall, worn lower where the carts go, the last ones at each end sinking into the road
    r = np.random.default_rng(4); rows = 6; d = 2.28 / rows
    for j in range(rows):
        x = -1.86 - .17 * (j % 2) - r.random() * .1; z = -1.14 + d * (j + .5); end = 1.86 + r.random() * .22; rut = .022 * np.exp(-((abs(z) - .45) / .2) ** 2)
        while x < end: w = r.uniform(.36, .60); xc = x + w / 2; sink = .05 * np.clip((abs(xc) - 1.62) / .4, 0, 1); m.put(box(w - .028, .34, d - .028, .032, 1).noise(.006, 6, 2, j * 17 + int(xc * 9)).rot('y', r.normal() * .012).move(xc, -.178 - rut - sink + r.uniform(-.008, .008), z), 'rock', mix('#857c6d', '#a39a88', r.random()), dens=1.5, wear=1.1); x += w
    return m
P_.PROPS['bridge'] = bridge
SETS = dict(larchfall=['larch0', 'larch1', 'larch2', 'pine0', 'pine1', 'pine2', 'pine0s', 'pine1s', 'bush0', 'bush1', 'rock0', 'rock1', 'rock2', 'rock3', 'cliff0', 'cliff1', 'cliff2', 'tuft0', 'tuft1', 'tuft2', 'tuft3', 'house0', 'house1', 'house2', 'gate', 'fence', 'barrel', 'crate', 'hay', 'cart', 'lamp', 'logs', 'well', 'sign', 'belltower', 'bell', 'stall', 'stall1', 'flag', 'mount0', 'mount1', 'bridge'])
if __name__ == '__main__':
    for n in sys.argv[1:] or MAPS:
        lib = {k: cached(k, P_.PROPS[k]) for k in SETS[n]}; print(n, 'props', pack(f'../assets/p_{n}.pc', [lib[k] for k in SETS[n]])); pl, L, w, ex = MAPS[n](lib); pack_map(f'../assets/m_{n}.pc', L, w, pl.items, ex)
        for x, _, z in L.spots: print('spot', x, z, 'road', round(min(np.hypot(L.R[:, 0] - x, L.R[:, 2] - z)), 2), end='; ')
        print({k: round(len(r) * .25, 1) for k, r in L.roads.items()})
