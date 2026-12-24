"""The ground itself: roads laid through hills, banks, streams and falls, shaded and scattered with things."""
from kit import *; from scipy.spatial import cKDTree; from scipy.ndimage import gaussian_filter
def resample(P, step=.25):
    P = np.array(P, float); C = smooth(P, 1200); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C[:, [0, 2]], axis=0), axis=1))]; n = int(L[-1] / step); s = np.linspace(0, L[-1], n + 1); return np.stack([np.interp(s, L, C[:, k]) for k in range(3)], 1)
class Land:
    """d: roads {name: [(x, z, y)...]}, spots [(x, z)], gate, streams, look of the ground"""
    def __init__(s, d, X=(-40, 40), Z=(-34, 24), core=(-21.5, 21.5, -14, 14.5), step=.24, seed=1):
        s.d = d; s.seed = seed; s.roads = {k: resample([(p[0], p[2], p[1]) for p in v]) for k, v in d['roads'].items()}; s.w = d.get('width', 1.05)
        def axis(a, b, c0, c1): 
            core_ = np.arange(c0, c1 + 1e-6, step); g = step; lo, hi = [], []; x = c0
            while x > a: g = min(g * 1.14, 1.6); x -= g; lo.append(x)
            x = c1; g = step
            while x < b: g = min(g * 1.14, 1.6); x += g; hi.append(x)
            return np.r_[lo[::-1], core_, hi]
        s.xs = axis(*X, core[0], core[1]); s.zs = axis(*Z, core[2], core[3]); s.GX, s.GZ = np.meshgrid(s.xs, s.zs, indexing='ij'); s.p = np.stack([s.GX.ravel(), s.GZ.ravel()], 1); s.core = core
        R = np.vstack([r for r in s.roads.values()]); s.R = R; s.rt = cKDTree(R[:, [0, 2]]); s.dr, i = s.rt.query(s.p); s.yr = R[i, 1]; s.shape()
    def n(s, f, o=4, k=0, amp=1.): return fbm(np.c_[s.p, np.full(len(s.p), k * 7.7 + s.seed)], f, o, k) * amp
    def shape(s):
        d = s.d; P = s.R; cand = [P[:, [0, 2, 1]]] + [np.array([[a[0], a[1], a[2]]]) for a in d.get('hills', [])]; cand += [np.array([[q[0], q[1], q[2]]]) for q in d['spots'] if len(q) > 2]; C = np.vstack(cand); w0 = np.r_[np.full(len(P), 1.), [a[3] if len(a) > 3 else 6. for a in d.get('hills', [])], [d.get('pull', 40.) for q in d['spots'] if len(q) > 2]]; t = cKDTree(C[:, :2]); k = min(140, len(C)); dd, ii = t.query(s.p, k=k); pw = d.get('bank', 7.); wt = w0[ii] / (dd + .35) ** pw; h = (wt * C[ii, 2]).sum(1) / wt.sum(1)
        for a in d.get('hills', []): q = np.hypot(s.p[:, 0] - a[0], s.p[:, 1] - a[1]); f = np.clip(1 - q / a[4] if len(a) > 4 else 0 * q, 0, 1); f = f * f * (3 - 2 * f); h = h * (1 - f) + a[2] * f
        off = np.clip((s.dr - s.w * 1.25) / 1.7, 0, 1); off = off * off * (3 - 2 * off); h = h + off * (s.n(.22, 4, 1) * d.get('rough', .55) + s.n(.9, 3, 2) * .12 + .12)
        x, z = s.p.T; h = d['rim'](x, z, h, s) if 'rim' in d else h
        # roads: flat across, a little crowned, worn into the ground
        f = np.clip((s.dr - s.w * .92) / .75, 0, 1); f = f * f * (3 - 2 * f); s.gap = d['gap'](x, z) if 'gap' in d else np.zeros(len(x), bool); f = np.where(s.gap, 1., f); h = (s.yr - .05 + s.n(1.6, 3, 3) * .018) * (1 - f) + h * f
        # streams cut down; a stream may pass under a bridge, where the road stays
        s.water = []
        for st in d.get('streams', []): s.stream(st, h) if False else None
        h = s.streams(h); h = d['ledge'](x, z, h, s) if 'ledge' in d else h  # rock standing up between the roads, cut after they are laid so its edge stays sharp
        # level ground for towers
        s.spots = []
        for q in d['spots']:
            i = np.hypot(x - q[0], z - q[1]); y = q[2] if len(q) > 2 else np.average(h, weights=np.exp(-(i / .8) ** 2)); f = np.clip((i - 1.35) / .8, 0, 1); f = f * f * (3 - 2 * f); h = y * (1 - f) + h * f; s.spots.append((q[0], y, q[1]))
        for q in d.get('flats', []): i = np.hypot(x - q[0], z - q[1]); y = q[3] if len(q) > 3 else np.average(h, weights=np.exp(-(i / (q[2] * .5)) ** 2)); f = np.clip((i - q[2]) / .7, 0, 1); f = f * f * (3 - 2 * f); h = y * (1 - f) + h * f
        s.h = h.reshape(s.GX.shape)
    def streams(s, h):
        s.dw = np.full(len(s.p), 9.); s.wy = np.full(len(s.p), -99.); s.flow = np.zeros((len(s.p), 2))
        for st in s.d.get('streams', []):
            P = resample([(p[0], p[2], p[1]) for p in st['pts']], .2); W = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(st['pts'])), [p[3] if len(p) > 3 else st.get('w', .8) for p in st['pts']]); t = cKDTree(P[:, [0, 2]]); dd, i = t.query(s.p); e = dd - W[i] + s.n(.8, 2, 5) * .16; bed = P[i, 1] - st.get('deep', .55); f = np.clip(e / st.get('bank', .8), 0, 1); f = f * f * (3 - 2 * f); keep = (s.dr < s.w * .95) & (np.array([st.get('over', False)] * len(h))); nh = bed * (1 - f) + np.maximum(h, P[i, 1] + .08 * f - np.maximum(e - st.get('bank', .8) * 1.1, 0) * 3) * f; h = np.where(keep, h, nh); m = e < s.dw; s.dw = np.where(m, e, s.dw); s.wy = np.where(m, P[i, 1], s.wy); T = np.gradient(P[:, [0, 2]], axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; s.flow = np.where(m[:, None], T[i], s.flow); s.water.append((P, W, st))
        for lk in s.d.get('lakes', []): # (polygon-ish: centre, radii, level)
            e = (np.hypot((s.p[:, 0] - lk[0]) / lk[2], (s.p[:, 1] - lk[1]) / lk[3]) - 1) * min(lk[2], lk[3]) + s.n(.5, 3, 6) * .5; f = np.clip(e / 1.1, 0, 1); f = f * f * (3 - 2 * f); h = (lk[4] - (lk[5] if len(lk) > 5 else .7)) * (1 - f) + np.maximum(h, lk[4] + .05 - np.maximum(e - 1.4, 0) * 3) * f; m = e < s.dw; s.dw = np.where(m, e, s.dw); s.wy = np.where(m, lk[4], s.wy)
            if len(lk) > 6: q = np.clip((s.dr - s.w * 1.0) / .6, 0, 1); q = q * q * (3 - 2 * q); h = np.where(e < .4, np.maximum(h, (lk[4] - lk[6]) * (1 - q) + h * q), h)
        return h
    def at(s, x, z):
        i = np.clip(np.searchsorted(s.xs, x) - 1, 0, len(s.xs) - 2); j = np.clip(np.searchsorted(s.zs, z) - 1, 0, len(s.zs) - 2); u = (x - s.xs[i]) / (s.xs[i + 1] - s.xs[i]); v = (z - s.zs[j]) / (s.zs[j + 1] - s.zs[j]); h = s.h; return (h[i, j] * (1 - u) + h[i + 1, j] * u) * (1 - v) + (h[i, j + 1] * (1 - u) + h[i + 1, j + 1] * u) * v
    def slope(s): a = np.gradient(s.h, s.xs, axis=0); b = np.gradient(s.h, s.zs, axis=1); return np.hypot(a, b)
    def mesh(s, paint, ao_extra=None, rays=72):
        """paint(land) -> tint (n x 3, .5 = as is), weights (n x 4: road, rock, extra, wet)"""
        nu, nv = s.GX.shape; V = np.stack([s.GX, s.h, s.GZ], -1).reshape(-1, 3); i = np.arange(nu * nv).reshape(nu, nv); a, b, c, d = i[:-1, :-1].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel(), i[:-1, 1:].ravel(); alt = np.abs(V[a, 1] - V[c, 1]) < np.abs(V[b, 1] - V[d, 1]); F = np.where(alt[:, None], np.stack([a, c, b], 1), np.stack([a, d, b], 1)); F = np.vstack([F, np.where(alt[:, None], np.stack([a, d, c], 1), np.stack([b, d, c], 1))])
        # steep ground gets a broken edge
        N = np.zeros_like(V); fn = fnorm(V, F); [np.add.at(N, F[:, k], fn) for k in range(3)]; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12; T, W = paint(s); ao, bc = trace(V, N, F, np.clip(T, 0, 1), rays, 2.6, False, ao_extra); s.V, s.N, s.F, s.T, s.W, s.AO = V, N, F, T, W, ao ** 1.1; return s
def pack_map(path, land, waters, props, extra):
    """one file for a whole place: ground, water, what stands where, and what the game needs to know"""
    V, N, F = land.V, land.N, land.F; blob_ = []; off = 0; head = dict(extra)
    def add(a):
        nonlocal off
        b = a.tobytes(); pad = -len(b) % 4; o = off; blob_.append(b + b'\0' * pad); off += len(b) + pad; return o
    lo, hi = V.min(0), V.max(0); q = lambda X: np.round((X - lo) / (hi - lo) * 65535).astype(np.uint16); cent = V[F].mean(1); cell = (np.floor((cent[:, 0] - lo[0]) / 10) * 64 + np.floor((cent[:, 2] - lo[2]) / 10)); F = F[np.lexsort((F.min(1), cell))]
    head['ground'] = dict(n=len(V), i=F.size, lo=[float(x) for x in lo], sz=[float(x) for x in hi - lo], p=add(q(V).T.copy()), nr=add(np.round(N * 127).astype(np.int8).T.copy()), c=add(np.clip(np.round(np.c_[land.T, land.AO] * 255), 0, 255).astype(np.uint8).T.copy()), w=add(np.clip(np.round(land.W * 255), 0, 255).astype(np.uint8).T.copy()), ix=add(F.ravel().astype(np.uint32)))
    # height field for the game: 0.25 apart over the play field
    x0, x1, z0, z1 = land.core; gx = np.arange(x0 - 4, x1 + 4.01, .25); gz = np.arange(z0 - 6, z1 + 4.01, .25); X, Z = np.meshgrid(gx, gz); H = land.at(X.ravel(), Z.ravel()); dd, ii = land.rt.query(np.c_[X.ravel(), Z.ravel()]); gm = land.d['gap'](X.ravel(), Z.ravel()) if 'gap' in land.d else np.zeros(len(H), bool); H = np.where(gm & (dd < 1.45), land.R[ii, 1], H); hl, hh = H.min(), H.max(); head['hf'] = dict(x=float(gx[0]), z=float(gz[0]), nx=len(gx), nz=len(gz), s=.25, lo=float(hl), sz=float(hh - hl), o=add(np.round((H - hl) / (hh - hl + 1e-9) * 65535).astype(np.uint16)))
    head['water'] = []
    for w in waters: Vw, Fw, Ww, UVw = w['V'], w['F'], w['W'], w.get('UV', np.zeros((len(w['V']), 2))); head['water'].append(dict(kind=w['kind'], n=len(Vw), i=Fw.size, p=add(Vw.astype(np.float32)), w=add(np.clip(Ww, -1, 1).astype(np.float32)), uv=add(UVw.astype(np.float32)), ix=add(Fw.ravel().astype(np.uint32))))
    names = sorted(set(p[0] for p in props)); head['props'] = {n: [[round(float(v), 3) for v in p[1:]] for p in props if p[0] == n] for n in names}
    head['roads'] = {k: [[round(float(x), 3) for x in p] for p in r] for k, r in land.roads.items()}; head['spots'] = [[round(float(x), 3) for x in p] for p in land.spots]; h = json.dumps(head, separators=(',', ':')).encode(); h += b' ' * (-(len(h) + 4) % 4); raw = struct.pack('<I', len(h)) + h + b''.join(blob_)
    with open(path, 'wb') as f: f.write(gzip.compress(raw, 9, mtime=0))
    print(path, 'ground', len(V), len(F), 'props', {n: len(head['props'][n]) for n in names}, os.path.getsize(path) // 1024, 'KB')
def river(land, P, W, step=1, wide=1.25, nv=9, foam=None):
    """a sheet of water along a stream; it knows how deep it is and which way it runs"""
    P = P[::step]; W = W[::step]; T = np.gradient(P[:, [0, 2]], axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; Nn = np.stack([-T[:, 1], T[:, 0]], 1); u = np.linspace(-1, 1, nv); V = np.stack([P[:, None, 0] + Nn[:, None, 0] * u * (W[:, None] * wide + .3), np.repeat(P[:, 1:2], nv, 1), P[:, None, 2] + Nn[:, None, 1] * u * (W[:, None] * wide + .3)], -1); g = grid(V, np.zeros(V.shape[:2] + (2,))); 
    if fnorm(g.V, g.F)[:, 1].sum() < 0: g.flip()
    dep = np.clip((g.V[:, 1] - land.at(g.V[:, 0], g.V[:, 2])) / .55, 0, 1); drop = np.clip(-np.gradient(P[:, 1]) * 2.6, 0, .8); f = np.repeat(T[:, None], nv, 1).reshape(-1, 2) * .5; fo = np.repeat(np.clip(drop + (0 if foam is None else foam(P)), 0, 1)[:, None], nv, 1).ravel(); return dict(kind='flat', V=g.V, F=g.F, W=np.c_[dep, f, fo])
def lake(land, x0, x1, z0, z1, y, step=.6, flow=(0.02, .01), foam=None):
    X, Z = np.meshgrid(np.arange(x0, x1 + step, step), np.arange(z0, z1 + step, step), indexing='ij'); V = np.stack([X, np.full_like(X, y), Z], -1); g = grid(V, np.zeros(V.shape[:2] + (2,))); 
    if fnorm(g.V, g.F)[:, 1].sum() < 0: g.flip()
    d = np.clip((y - land.at(g.V[:, 0], g.V[:, 2])) / .8, -1, 1); keep = (d[g.F] > -.45).any(1); F = g.F[keep]; u, inv = np.unique(F, return_inverse=True); Vv = g.V[u]; fl = np.tile(flow, (len(u), 1)); return dict(kind='flat', V=Vv, F=inv.reshape(-1, 3), W=np.c_[np.clip(d[u], 0, 1), fl, np.zeros(len(u)) if foam is None else foam(Vv)])
def fall(top, bottom, w, out=.35, n=12, m=9, spread=1.25):
    """water going over an edge from top (x, y, z) to bottom"""
    a, b = np.array(top, float), np.array(bottom, float); d = (b - a) * A(1, 0, 1); L = np.linalg.norm(d); d = d / L if L > .01 else A(0, 0, 1); side = A(-d[2], 0, d[0]); t = np.linspace(0, 1, n)[:, None]; u = np.linspace(-1, 1, m)[None]; y = a[1] + (b[1] - a[1]) * t ** 1.55; fw = L * t ** .55; wd = w * (1 + (spread - 1) * t); P = a[None, None] * A(1, 0, 1) + d * (fw * np.ones_like(u))[..., None] + side * (wd * u)[..., None] + A(0, 1, 0) * (y * np.ones_like(u) )[..., None] + d * (out * .3 * (1 - u ** 2) * t)[..., None]; UV = np.stack([(u * .5 + .5) * w * np.ones_like(t), t * (a[1] - b[1]) * np.ones_like(u)], -1); g = grid(P, UV); e = 1 - np.abs(np.tile(u, (n, 1)).ravel()); return dict(kind='fall', V=g.V, F=g.F, UV=g.UV, W=np.c_[np.clip(e * 1.6, 0, 1), 0 * e, 0 * e, np.repeat(t.ravel() ** 2, m) * .6 + .1])
def scatter(land, n, seed, ok, area=None, near=None, mind=.6, taken=None):
    """points on the ground that pass ok(x, z, y, slope, road distance, water distance); taken: list of (x, z, r) to keep off"""
    r = np.random.default_rng(seed); x0, x1, z0, z1 = area or (land.core[0] - 3, land.core[1] + 3, land.core[2] - 6, land.core[3] + 2); out = []; T = list(taken or []); sl = land.slope(); tries = 0
    while len(out) < n and tries < n * 40:
        tries += 1; x, z = r.uniform(x0, x1), r.uniform(z0, z1); i = np.clip(np.searchsorted(land.xs, x), 0, len(land.xs) - 1); j = np.clip(np.searchsorted(land.zs, z), 0, len(land.zs) - 1); k = i * len(land.zs) + j; y = land.at(x, z)
        if not ok(x, z, y, sl[i, j], land.dr[k], land.dw[k]): continue
        if any((x - a) ** 2 + (z - b) ** 2 < (c + mind) ** 2 for a, b, c in T): continue
        out.append((x, y, z)); T.append((x, z, mind if mind < 1.2 else mind * .6))
    return out
