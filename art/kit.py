"""The model workshop. Shapes are built from arithmetic, painted per vertex, shaded with traced light, and packed small.
Y is up, +Z is the way a figure faces, X is its left. One unit is about one grown man without his hat."""
import numpy as np, json, gzip, os, struct, colorsys
from embreex import rtcore_scene as rtcs
from embreex.mesh_construction import TriangleMesh
MATS = ['plain','skin','cloth','knit','leather','fur','hair','iron','steel','gold','wood','bark','planks','rock','masonry','cobble','shingle','thatch','moss','leaf','grass','dirt','snow','sand','paper','scales','shell','feather','rope','glaze','brick','quilt','strata','tile','needles']
MID = {n: i for i, n in enumerate(MATS)}
# tiles per unit of length at figure scale; buildings pass their own
DENS = dict(plain=2, skin=3, cloth=4.4, knit=3.6, leather=5.5, fur=3.2, hair=2.6, iron=2, steel=2, gold=2.4, wood=1.6, bark=.7, planks=.8, rock=.45, masonry=.5, cobble=.45, shingle=.6, thatch=.5, moss=1, leaf=1, grass=.4, dirt=.4, snow=.4, sand=.5, paper=1.5, scales=1.6, shell=.6, feather=2, rope=5, glaze=1, brick=.6, quilt=2.6, strata=.35, tile=.7, needles=2)
PI = np.pi
class S: Q = 1.0           # detail: 1 near, about .5 for far copies and shadows
def seg(n, lo=3): return max(lo, int(round(n * S.Q)))
def fine(): return S.Q > .7
A = lambda *a: np.array(a, float)
def hexc(c):
    if isinstance(c, str): c = c.lstrip('#'); return np.array([int(c[i:i + 2], 16) for i in (0, 2, 4)], float) / 255
    return np.array(c, float)
def mix(a, b, t): return hexc(a) * (1 - t) + hexc(b) * t
def rotm(ax, a):
    ax = np.array(dict(x=(1, 0, 0), y=(0, 1, 0), z=(0, 0, 1)).get(ax, ax), float) if isinstance(ax, str) else np.array(ax, float); ax = ax / np.linalg.norm(ax)
    c, s = np.cos(a), np.sin(a); x, y, z = ax; C = 1 - c
    return np.array([[c + x * x * C, x * y * C - z * s, x * z * C + y * s], [y * x * C + z * s, c + y * y * C, y * z * C - x * s], [z * x * C - y * s, z * y * C + x * s, c + z * z * C]])
def aim(d, up=(0, 1, 0)):
    """matrix whose Y column points along d"""
    y = np.array(d, float); y /= np.linalg.norm(y) + 1e-9; u = np.array(up, float)
    if abs(y @ u) > .98: u = np.array([0, 0, 1.])
    x = np.cross(y, u); x /= np.linalg.norm(x); z = np.cross(x, y); return np.stack([x, y, z], 1)
def hash3(p, s=0):
    q = np.sin(p @ np.array([127.1, 311.7, 74.7]) + s * 17.3) * 43758.5453; return q - np.floor(q)
def noise3(p, f=1., s=0):
    p = np.asarray(p) * f + s * 3.17; i = np.floor(p); u = p - i; u = u * u * (3 - 2 * u); r = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                w = (u[:, 0] if dx else 1 - u[:, 0]) * (u[:, 1] if dy else 1 - u[:, 1]) * (u[:, 2] if dz else 1 - u[:, 2]); r = r + w * hash3(i + [dx, dy, dz])
    return r * 2 - 1
def fbm(p, f=1., o=4, s=0): return sum(noise3(p, f * 2 ** k, s + k) * .5 ** k for k in range(o)) / 1.6
def smooth(pts, m):
    """catmull-rom through the points (any width), m samples"""
    P = np.array(pts, float); n = len(P)
    if n < 3: t = np.linspace(0, 1, m)[:, None]; return P[0] * (1 - t) + P[-1] * t
    E = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); t = np.linspace(0, n - 1, m); i = np.minimum(t.astype(int), n - 2); f = (t - i)[:, None]
    a, b, c, d = E[i], E[i + 1], E[i + 2], E[i + 3]; return .5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f ** 2 + (3 * b - a - 3 * c + d) * f ** 3)
class Mesh:
    def __init__(s, V, F, UV): s.V = np.asarray(V, float); s.F = np.asarray(F, int).reshape(-1, 3); s.UV = np.asarray(UV, float); s.tag = None
    def copy(s): m = Mesh(s.V.copy(), s.F.copy(), s.UV.copy()); m.tag = s.tag; return m
    def move(s, *d): s.V = s.V + (np.array(d, float) if len(d) == 3 else np.array(d[0], float)); return s
    def scale(s, *k):
        k = np.array(k if len(k) == 3 else [k[0]] * 3, float); s.V = s.V * k
        if np.prod(k) < 0: s.F = s.F[:, ::-1]
        return s
    def rot(s, ax, a, o=(0, 0, 0)): o = np.array(o, float); s.V = (s.V - o) @ rotm(ax, a).T + o; return s
    def mat(s, M): s.V = s.V @ np.asarray(M).T; return s
    def aim(s, a, b): d = np.array(b, float) - np.array(a, float); s.V = s.V @ aim(d).T + np.array(a, float); return s
    def warp(s, f): s.V = f(s.V); return s
    def noise(s, amp, f=3., o=3, seed=0, along=None):
        N = vnorm(s); d = fbm(s.V, f, o, seed); s.V = s.V + (N if along is None else np.array(along, float)) * (d * amp)[:, None]; return s
    def flip(s): s.F = s.F[:, ::-1]; return s
    def __add__(s, o): return join([s, o])
def join(ms):
    V, F, U, k = [], [], [], 0
    for m in ms: V.append(m.V); F.append(m.F + k); U.append(m.UV); k += len(m.V)
    return Mesh(np.vstack(V), np.vstack(F), np.vstack(U))
def groups(V): 
    _, g = np.unique(np.round(V * 20000).astype(np.int64), axis=0, return_inverse=True); return g.ravel()
def fnorm(V, F): n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); return n
def vnorm(m):
    fn = fnorm(m.V, m.F); g = groups(m.V); N = np.zeros((g.max() + 1, 3))
    for k in range(3): np.add.at(N, g[m.F[:, k]], fn)
    N = N[g]; return N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-12)
def corner_normals(V, F, crease):
    fn = fnorm(V, F); ar = np.linalg.norm(fn, axis=1) + 1e-12; un = fn / ar[:, None]; g = groups(V)[F].ravel(); f = np.repeat(np.arange(len(F)), 3)
    # angle at each corner
    P = V[F]; e = lambda i, j: (P[:, j] - P[:, i]) / (np.linalg.norm(P[:, j] - P[:, i], axis=1, keepdims=True) + 1e-12)
    ang = np.stack([np.arccos(np.clip((e(i, (i + 1) % 3) * e(i, (i + 2) % 3)).sum(1), -1, 1)) for i in range(3)], 1).ravel()
    o = np.argsort(g, kind='stable'); gs = g[o]; st = np.r_[0, np.flatnonzero(np.diff(gs)) + 1]; ct = np.diff(np.r_[st, len(gs)]); C = np.zeros((len(g), 3)); cs = np.cos(crease)
    for k in np.unique(ct):
        idx = o[st[ct == k][:, None] + np.arange(k)]; ff = f[idx]; w = (ar[ff] ** .5 * ang[idx])[..., None]; nn = un[ff]; d = np.einsum('aik,ajk->aij', nn, nn) > cs
        C[idx] = np.einsum('aij,ajk->aik', d.astype(float), nn * w)
    return C / (np.linalg.norm(C, axis=1, keepdims=True) + 1e-12)
# ---------------------------------------------------------------- shapes
def grid(P, UV, cu=False, cv=False):
    """P: nu x nv x 3; closed directions repeat their first row with a fresh uv already in P"""
    nu, nv = P.shape[:2]; i = np.arange(nu * nv).reshape(nu, nv); a, b, c, d = i[:-1, :-1].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel(), i[:-1, 1:].ravel()
    F = np.vstack([np.stack([a, b, c], 1), np.stack([a, c, d], 1)]); V = P.reshape(-1, 3); A2 = np.linalg.norm(fnorm(V, F), axis=1); return Mesh(V, F[A2 > 1e-10], UV.reshape(-1, 2))
def ball(r=.5, n=6, c=(0, 0, 0), pw=2.):
    """a cube blown up into a ball: even faces, no pinched poles. pw > 2 squares it off"""
    r = np.array([r] * 3 if np.isscalar(r) else r, float); n = seg(n, 2); t = np.tan(np.linspace(-PI / 4, PI / 4, n + 1)); a, b = np.meshgrid(t, t, indexing='ij'); o = np.ones_like(a); ms = []
    for k in range(6):
        d = [np.stack(x, -1) for x in ((o, a, b), (-o, b, a), (b, o, a), (a, -o, b), (a, b, o), (b, a, -o))][k]
        ln = (np.abs(d) ** pw).sum(-1, keepdims=True) ** (1 / pw); P = d / ln * r; ax = [(1, 2), (1, 2), (0, 2), (0, 2), (0, 1), (0, 1)][k]
        s = np.arctan(d[..., ax[0]] / np.abs(d).max(-1)) * r[ax[0]] * 1.2; q = np.arctan(d[..., ax[1]] / np.abs(d).max(-1)) * r[ax[1]] * 1.2; ms.append(grid(P, np.stack([s, q] if k in (0, 1) else [s, q], -1)))
    return join(ms).move(*c)
def box(sx, sy, sz, r=.02, n=1, c=(0, 0, 0), sub=0):
    """a box with rolled edges; sub adds rows across its faces for paint and bends"""
    s = np.array([sx, sy, sz], float) / 2; r = min(r, s.min() * .98); n = max(1, int(round(n * S.Q + .01))) if S.Q > .5 or s.max() > .9 else 0; r = r if n else 0; an = np.linspace(-PI / 4, 0, n + 1); inn = s - r; ms = []
    def ax(k):
        m = seg(sub * 2 * s[k] / s.max() + .4, 1) if sub else 1; fl = np.linspace(-1, 1, m + 1)
        return (np.r_[np.full(n, -1.), fl, np.full(n, 1.)], np.r_[an[:-1], np.zeros(m + 1), -an[:-1][::-1]]) if n else (fl, np.zeros(m + 1))
    for k, (w, u, v, sg) in enumerate(((0, 1, 2, 1), (0, 2, 1, -1), (1, 2, 0, 1), (1, 0, 2, -1), (2, 0, 1, 1), (2, 1, 0, -1))):
        cu, au = ax(u); cv, av = ax(v); U, W = np.meshgrid(cu * inn[u], cv * inn[v], indexing='ij'); AU, AV = np.meshgrid(np.tan(au), np.tan(av), indexing='ij')
        d = np.zeros(U.shape + (3,)); d[..., w] = sg; d[..., u] = AU; d[..., v] = AV; d /= np.linalg.norm(d, axis=-1, keepdims=True); P = d * r; P[..., w] += sg * inn[w]; P[..., u] += U; P[..., v] += W
        lu, lv = (P[..., u], P[..., v]); uv = np.stack([lu, lv], -1)
        if (w == 0 and u == 1) or (w == 2 and u == 1): uv = uv[..., ::-1]
        if w == 1 and s[2] > s[0]: uv = uv if u == 2 else uv[..., ::-1]
        elif w == 1: uv = uv if u == 0 else uv[..., ::-1]
        ms.append(grid(P, uv))
    return join(ms).move(*c)
def tube(pts, r, n=8, m=None, flat=1., caps=(1, 1), sec=None, up=(0, 0, 1), twist=0.):
    """a limb along points. r: one number or a list along it; flat squashes the section; caps 0 open, 1 round, 2 flat"""
    pts = np.array(pts, float); m = m or max(2, len(pts) * 2 - 1); m = seg(m, max(2, min(len(pts), 3))); C = smooth(pts, m); R = np.array([[r]] * 2 if np.isscalar(r) else [[x] for x in r], float); R = smooth(R, m)[:, 0] if len(R) > 1 else np.full(m, R[0, 0])
    T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-12; u = np.array(up, float); X = np.zeros_like(C)
    if abs(T[0] @ u) > .97 * np.linalg.norm(u): u = np.array([1., 0, 0]) if abs(T[0][0]) < .9 else np.array([0, 1., 0])
    x = np.cross(u, T[0]); x /= np.linalg.norm(x)
    for i in range(m): x = x - T[i] * (x @ T[i]); x /= np.linalg.norm(x) + 1e-12; X[i] = x
    Y = np.cross(T, X); n = seg(n, 3); th = np.linspace(0, 2 * PI, n + 1); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; rings = []; k = max(1, seg(2, 1))
    def ring(c, x, y, rr, l, a0): 
        q = np.ones_like(th) if sec is None else sec(th); a = th + a0; P = c + (np.cos(a) * rr * q)[:, None] * x + (np.sin(a) * rr * flat * q)[:, None] * y; return P, np.stack([np.full_like(th, l), th / (2 * PI) * 2 * PI * max(R.max(), .001)], 1)
    def cap(i, sg):
        out = []
        if caps[0 if sg < 0 else 1] == 1:
            for j in range(k, 0, -1): a = j / k * PI / 2; out.append(ring(C[i] + T[i] * sg * R[i] * min(flat, 1) * np.sin(a), X[i], Y[i], R[i] * np.cos(a) + 1e-5, L[i] + sg * R[i] * np.sin(a), twist * L[i]))
        elif caps[0 if sg < 0 else 1] == 2: out.append(ring(C[i], X[i], Y[i], 1e-5, L[i] + sg * R[i], twist * L[i])); 
        return out
    rings += cap(0, -1) + [ring(C[i], X[i], Y[i], R[i], L[i], twist * L[i]) for i in range(m)] + cap(m - 1, 1)[::-1]
    return grid(np.stack([q[0] for q in rings]), np.stack([q[1] for q in rings])).flip()
def lathe(prof, n=16, ell=(1, 1), fold=None, arc=None, m=None, caps=False, ripple=None, sm=True):
    """turned shape: prof is (radius, height) going up. fold=(count, depth, power) gathers cloth more toward the first point.
    arc=(from, to) opens it (0 faces +Z)"""
    prof = np.array(prof, float); m = seg(m or max(2, len(prof) * 2 - 1), max(2, len(prof) if not sm else 2)); C = smooth(prof, m) if sm else np.array([[np.interp(t, np.linspace(0, 1, len(prof)), prof[:, k]) for k in (0, 1)] for t in np.linspace(0, 1, m)])
    if not sm and m < len(prof): C = prof; m = len(prof)
    if not sm: C = prof; m = len(prof)
    a0, a1 = arc or (0, 2 * PI); n = seg(n, 5); th = np.linspace(a0, a1, n + 1); t = np.linspace(0, 1, m)[:, None]; r = np.maximum(C[:, 0:1], 1e-5) * np.ones((1, n + 1))
    if fold: r = r * (1 + fold[1] * np.cos(th * fold[0] + np.sin(th * 3) * .6)[None] * (1 - t) ** fold[2])
    y = C[:, 1:2] * np.ones((1, n + 1))
    if ripple: y = y + ripple[1] * np.cos(th * ripple[0])[None] * (1 - t) ** 2
    P = np.stack([np.sin(th)[None] * r * ell[0], y, np.cos(th)[None] * r * ell[1]], -1); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; UV = np.stack([(th[None] - a0) * C[:, 0].max() * np.ones((m, 1)), L[:, None] * np.ones((1, n + 1))], -1)
    M = grid(P, UV).flip()
    if arc is None and C[-1, 0] < .012 and C[:, 0].max() > .1: l = (L[-1] - L)[:, None]; M.alt = np.stack([np.sin(th)[None] * l, np.cos(th)[None] * l], -1).reshape(-1, 2) # a closed top: the surface laid over it like a sheet, so nothing pinches at the crown
    return M
def ring(R, r, n=16, k=6, flat=1., c=(0, 0, 0), ell=(1, 1), arc=None):
    """a band: big radius R, thickness r (radial), flat stretches its height"""
    n = seg(n, 6); k = seg(k, 4); a0, a1 = arc or (0, 2 * PI); a = np.linspace(a0, a1, n + 1); b = np.linspace(0, 2 * PI, k + 1); AA, B = np.meshgrid(a, b, indexing='ij'); q = R + r * np.cos(B)
    P = np.stack([np.sin(AA) * q * ell[0], r * flat * np.sin(B), np.cos(AA) * q * ell[1]], -1); return grid(P, np.stack([AA * R, B * r * max(flat, 1)], -1)).flip().move(*c)
def band(R, w, t, n=18, ell=(1, 1), c=(0, 0, 0), arc=None, wave=None, r=.3):
    """a belt or strap: flat ribbon of height w and thickness t round an oval"""
    n = seg(n, 6); a0, a1 = arc or (0, 2 * PI); a = np.linspace(a0, a1, n + 1); e = t * r; sec = [(0, -w / 2), (t - e, -w / 2), (t, -w / 2 + e * 1.5), (t, w / 2 - e * 1.5), (t - e, w / 2), (0, w / 2)]
    y = 0 if wave is None else wave(a); P = np.stack([np.stack([np.sin(a) * (R + p[0]) * ell[0], p[1] + y + 0 * a, np.cos(a) * (R + p[0]) * ell[1]], -1) for p in sec], 1); l = np.cumsum([0] + [np.hypot(sec[i + 1][0] - sec[i][0], sec[i + 1][1] - sec[i][1]) for i in range(5)])
    return grid(P, np.stack([np.repeat(a[:, None] * R, 6, 1), np.repeat(l[None], n + 1, 0)], -1)).move(*c)
def strap(pts, nrm, w, t, m=None, taper=(1, 1)):
    """a ribbon along points lying on a surface whose outward directions are nrm"""
    m = seg(m or len(pts) * 2, 3); C = smooth(pts, m); N_ = smooth(nrm, m); N_ /= np.linalg.norm(N_, axis=1, keepdims=True); T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; B = np.cross(T, N_); q = np.linspace(0, 1, m); W = (w * np.interp(q, (0, .5, 1), (taper[0], 1, taper[1])))[:, None] / 2
    sec = [(-1, 0), (-1, .7), (-.86, 1), (.86, 1), (1, .7), (1, 0)]; L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; P = np.stack([C + B * W * a + N_ * t * b for a, b in sec], 1); lw = np.array([0, t, t + w * .08, t + w * .92, t + w, 2 * t + w])
    M = grid(P, np.stack([np.repeat(L[:, None], 6, 1), np.repeat(lw[None], m, 0)], -1)); return M if _faces_out(M, C, N_) else M.flip()
def _faces_out(M, C, N_): fn = fnorm(M.V, M.F); c = M.V[M.F].mean(1); i = np.argmin(((c[:, None] - C[None]) ** 2).sum(-1), 1); return (fn * N_[i]).sum() > 0
def sheet(f, nu, nv, t=.012, uvs=(1, 1), lens=None):
    """cloth or leaf: f(u, v) gives points, u and v 0 to 1. It gets a back and an edge"""
    nu, nv = seg(nu, 2), seg(nv, 2); u, v = np.meshgrid(np.linspace(0, 1, nu + 1), np.linspace(0, 1, nv + 1), indexing='ij'); P = f(u, v); du = np.gradient(P, axis=0); dv = np.gradient(P, axis=1); n = np.cross(du, dv); n /= np.linalg.norm(n, axis=-1, keepdims=True) + 1e-9
    lu = np.linalg.norm(np.diff(P, axis=0), axis=-1).sum(0).max(); lv = np.linalg.norm(np.diff(P, axis=1), axis=-1).sum(1).max(); UV = np.stack([u * lu, v * lv], -1); ta = t if np.isscalar(t) else t(u, v)[..., None]
    a = grid(P + n * ta / 2, UV); b = grid(P - n * ta / 2, UV).flip(); Pa, Pb = P + n * ta / 2, P - n * ta / 2
    def rim(pa, pb, uv): return grid(np.stack([pa, pb], 1), np.stack([uv, uv + .01], 1))
    r = [rim(Pa[0], Pb[0], UV[0]), rim(Pb[-1], Pa[-1], UV[-1]), rim(Pb[:, 0], Pa[:, 0], UV[:, 0]), rim(Pa[:, -1], Pb[:, -1], UV[:, -1])]; return join([a, b] + r)
def slab(outline, h, bev=.02, up=2):
    """a flat plate cut to an outline (x, z pairs, counter-clockwise seen from above), h thick, with a chamfered top"""
    O = np.array(outline, float); n = len(O); c = O.mean(0); d = O - c; ln = np.linalg.norm(d, axis=1, keepdims=True); I = O - d / ln * bev
    lv = [(O, 0), (O, h - bev), (I, h)]; V = np.vstack([np.c_[p[:, 0], np.full(n, y), p[:, 1]] for p, y in lv] + [[[c[0], h, c[1]]]]); F = []; per = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.vstack([O, O[:1]]), axis=0), axis=1))]; ms = []
    for k in range(2): 
        P = np.stack([np.vstack([V[k * n:(k + 1) * n], V[k * n:k * n + 1]]), np.vstack([V[(k + 1) * n:(k + 2) * n], V[(k + 1) * n:(k + 1) * n + 1]])], 1); ms.append(grid(P, np.stack([np.stack([per, P[:, 0, 1]], 1), np.stack([per, P[:, 1, 1]], 1)], 1)))
    top = V[2 * n:]; f = np.array([[n, (i + 1) % n, i] for i in range(n)]); ms.append(Mesh(top, f, top[:, [0, 2]])); M = join(ms); 
    if fnorm(M.V, ms[-1].F + len(M.V) - len(top))[:, 1].sum() < 0: M.flip()
    return M
def pennon(w, h, sign='star', sway=lambda y: .03 * np.sin(y * 5), point=.14, fringe=True):
    """a hanging banner sewn from pieces, hung from its top edge: [(mesh, 'cloth' or 'trim')]. The sign is cut from gold cloth, not painted on, so it stays sharp"""
    e = lambda x: h + point * (1 - np.abs(x * 2 / w)); sf = lambda M, o=0.: M.warp(lambda V: np.c_[V[:, 0], V[:, 1], V[:, 2] + sway(-V[:, 1] / h) + o]); out = [(sf(sheet(lambda u, v: np.stack([(u - .5) * w, -v * e((u - .5) * w), 0 * u], -1), 6, 9, .016)), 'cloth')]
    out.append((join([sf(sheet(lambda u, v, q=q: np.stack([q * w * .41 + (u - .5) * w * .075, -v * e(w * .41) * .985, 0 * u], -1), 1, 9, .012), .014) for q in (-1, 1)]), 'trim')); k = min(w, h) * .3; cy = -h * .47
    if sign == 'star': r_ = [k * (1 + .55 * np.cos(a * 4)) * .72 for a in np.linspace(0, 2 * PI, 33)[:-1]]; M = slab([(np.sin(a) * q, np.cos(a) * q * 1.25) for a, q in zip(np.linspace(0, 2 * PI, 33)[:-1], r_)], .016, .004).rot('x', PI / 2); M2 = ring(k * 1.18, k * .075, 26 if fine() else 14, 5, 1.).rot('x', PI / 2).scale(1, 1.2, .5)
    else: M = join([tube([(0, -k * 1.5, 0), (0, k * 1.25, 0)], [k * .1, k * .07], 5, 3), *[tube([(q * k * .1, k * .1, 0), (q * k * .62, k * .22, 0), (q * k * .66, k * 1.05, 0)], [k * .1, k * .1, k * .04], 5, 6) for q in (-1, 1)]]).scale(1, 1, .5); M2 = join([tube([(-k * .3 * j, -k * (1.0 + .22 * j), 0), (0, -k * (.9 + .22 * j), 0), (k * .3 * j, -k * (1.0 + .22 * j), 0)], k * .05, 4, 5) for j in (1, 2)]).scale(1, 1, .5)
    out += [(sf(M.move(0, cy, 0), .018), 'trim'), (sf(M2.move(0, cy, 0), .02), 'trim')]
    if fringe and fine(): out.append((join([sf(tube([(x, -e(x) + .01, .006), (x, -e(x) - .055, .006)], [.013, .017], 5, 2)) for x in np.linspace(-.44, .44, 9) * w]), 'trim'))
    return out
def sole(w, l, h, n=20, bev=.2):
    """a rounded plate, w and l half sizes, h thick, sitting on the ground"""
    b = h * bev; return lathe([(.001, 0), (1 - b * 2, 0), (1, b), (1, h - b), (1 - b * 2, h), (.001, h)], n, (w, l), sm=False)
def frame(w, h, t, d, r=.3):
    """a square buckle or picture frame in the XY plane"""
    e = min(t, d) * r; return join([box(w, t, d, e, 1, (0, y, 0)) for y in (h / 2 - t / 2, -h / 2 + t / 2)] + [box(t, h, d, e, 1, (x, 0, 0)) for x in (w / 2 - t / 2, -w / 2 + t / 2)])
def fuzz(M, amp=.012, f=26, seed=0):
    """rough the skin of a shape up like fur or moss"""
    N = vnorm(M); g = groups(M.V); _, first = np.unique(g, return_index=True); V0 = M.V[first][g]; d = np.abs(noise3(V0, f, seed)) * .7 + noise3(V0, f * 2.3, seed + 1) * .5; M.V = M.V + N * (d * amp)[:, None]; return M
def extrude(outline, t, bev=.01, c=(0, 0, 0)):
    """a cut-out standing up in the XY plane, t thick, both faces chamfered"""
    a = slab([(x, y) for x, y in outline], t / 2, bev); a.V = np.c_[a.V[:, 0], a.V[:, 2], a.V[:, 1]]; a.flip()
    if (fnorm(a.V, a.F)[:, 2]).sum() < 0: a.flip()
    b = a.copy(); b.V[:, 2] *= -1; b.flip(); return join([a, b]).move(*c)
def blob(parts, res=.05, k=.08, seedn=None):
    """soft lumps melted into one skin. parts: (centre, radii) or (a, b, ra, rb) for a rounded bar"""
    from skimage.measure import marching_cubes
    res = res / max(S.Q, .4); lo = np.min([np.min([np.array(p[0]) - np.max(p[1] if len(p) == 2 else p[2:]), np.array(p[0 if len(p) == 2 else 1]) - np.max(p[1] if len(p) == 2 else p[2:])], 0) for p in parts], 0) - k - res * 2; hi = np.max([np.max([np.array(p[0]) + np.max(p[1] if len(p) == 2 else p[2:]), np.array(p[0 if len(p) == 2 else 1]) + np.max(p[1] if len(p) == 2 else p[2:])], 0) for p in parts], 0) + k + res * 2
    g = [np.arange(lo[i], hi[i] + res, res) for i in range(3)]; X = np.stack(np.meshgrid(*g, indexing='ij'), -1); acc = np.zeros(X.shape[:3])
    for p in parts:
        if len(p) == 2: r = np.array([p[1]] * 3 if np.isscalar(p[1]) else p[1], float); q = (X - np.array(p[0])) / r; l = np.linalg.norm(q, axis=-1); d = l * (l - 1) / (np.linalg.norm(q / r, axis=-1) + 1e-9)
        else: a, b = np.array(p[0], float), np.array(p[1], float); ab = b - a; h = np.clip(((X - a) @ ab) / (ab @ ab), 0, 1); d = np.linalg.norm(X - a - h[..., None] * ab, axis=-1) - (p[2] * (1 - h) + p[3] * h)
        acc += np.exp(-np.clip(d / k, -40, 40) * 3)
    f = -np.log(acc + 1e-30) * k / 3
    if seedn: f = f + fbm(X.reshape(-1, 3), seedn[1], 3, 5).reshape(f.shape) * seedn[0]
    V, F, _, _ = marching_cubes(f, 0, spacing=(res,) * 3); V = V + lo; M = Mesh(V, F, V[:, :2])
    if (fnorm(V, F) * (V[F].mean(1) - V.mean(0))).sum() < 0: M.flip()
    # settle the little steps left by the grid
    g2 = groups(M.V); 
    for _ in range(2):
        acc = np.zeros_like(M.V); cn = np.zeros(len(M.V)); 
        for i in range(3): np.add.at(acc, M.F[:, i], M.V[M.F[:, (i + 1) % 3]]); np.add.at(cn, M.F[:, i], 1)
        M.V = M.V * .5 + acc / cn[:, None] * .5
    return boxuv(M)
def boxuv(M):
    """unwrap by the direction each face looks; seams get their own vertices"""
    fn = np.abs(fnorm(M.V, M.F)); ax = fn.argmax(1); key = M.F + ax[:, None] * len(M.V); u, inv = np.unique(key, return_inverse=True); vi = u % len(M.V); a = u // len(M.V); V = M.V[vi]; UV = np.where((a == 0)[:, None], V[:, [2, 1]], np.where((a == 1)[:, None], V[:, [0, 2]], V[:, [0, 1]])); return Mesh(V, inv.reshape(-1, 3), UV)
def reduce(M, target):
    import fast_simplification
    g = groups(M.V); u, first = np.unique(g, return_index=True); V = M.V[first]; F = g[M.F]; F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]
    if len(F) <= target: return M
    v, f = fast_simplification.simplify(V.astype(np.float32), F.astype(np.int32), target_count=int(target)); return boxuv(Mesh(v, f, v[:, :2]))
# ---------------------------------------------------------------- a model
class Model:
    def __init__(s, name, bones=None, dens=1.):
        s.name = name; s.bones = [('root', None, (0, 0, 0))] if bones is None else [(b[0], b[1], tuple(map(float, b[2]))) for b in bones]; s.bi = {b[0]: i for i, b in enumerate(s.bones)}; s.dens = dens; s.reset()
    def reset(s): s.parts = []; s.marks = {}
    def joint(s, n): return np.array(s.bones[s.bi[n]][2])
    def put(s, M, mat, col, bone=None, crease=42, glow=0., vary=.07, grad=None, wear=.5, dens=None, w=None, wind=0., col2=None, pat=None, ao=1., uvrot=None):
        """add a painted piece. col2 with pat(V) in 0..1 paints a second colour; grad=(bottom, top) multiplies by height; w: weights {bone: array}"""
        if not isinstance(M, Mesh): M = join(M)
        if getattr(M, 'alt', None) is not None and len(M.alt) == len(M.V) and mat in ('iron', 'steel', 'gold', 'cloth', 'leather', 'plain', 'glaze', 'skin', 'quilt'): M.UV = M.alt
        uvrot = mat == 'bark' if uvrot is None else uvrot  # bark runs along the log
        s.parts.append(dict(M=M, mat=mat, col=hexc(col), bone=bone, crease=crease / 180 * PI, glow=glow, vary=vary, grad=grad, wear=wear, dens=(dens or DENS[mat]) * s.dens, w=w, wind=wind, col2=None if col2 is None else hexc(col2), pat=pat, ao=ao, uvrot=uvrot)); return M
    def mark(s, name, p, bone='root'): s.marks[name] = dict(p=[round(float(x), 4) for x in p], b=s.bi[bone])
    def build(s, ao_rays=96, ground=True, ao_dist=None, bounce=.5, ao_pow=1.):
        OV, OF, ON, OU, OC, OB, OW, OM, OG, OX, OA = ([] for _ in range(11)); base = 0; rng = np.random.default_rng(3)
        for pi, p in enumerate(s.parts):
            M = p['M']; cn = corner_normals(M.V, M.F, p['crease'] if S.Q > .7 else max(p['crease'], 1.15)) if 'soft' not in p else p['soft'][M.F.ravel()]; vi = M.F.ravel(); key = np.c_[vi, np.round(cn * 50).astype(int)]; u, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); src = vi[first]; V = M.V[src]; N = cn[first]; UV = M.UV[src] * p['dens'] + rng.random(2)
            if p['uvrot']: UV = UV[:, ::-1]
            # paint
            C = np.repeat(p['col'][None], len(V), 0)
            if p['col2'] is not None: t = np.clip(p['cv'][src] if 'cv' in p else p['pat'](V) if p['pat'] else noise3(V, 6, pi) * .5 + .5, 0, 1)[:, None]; C = C * (1 - t) + p['col2'] * t
            if p['vary']: C = C * (1 + p['vary'] * fbm(V, 5, 3, pi))[:, None] * (1 + p['vary'] * .5 * np.stack([noise3(V, 3, pi + 9 + k) for k in range(3)], 1))
            if p['grad']: y = V[:, 1]; t = (y - y.min()) / (np.ptp(y) + 1e-9); C = C * (p['grad'][0] * (1 - t) + p['grad'][1] * t)[:, None]
            if p['wear']:
                g = groups(M.V); gn = vnorm(M); e = np.vstack([M.F[:, [0, 1]], M.F[:, [1, 2]], M.F[:, [2, 0]]]); d = M.V[e[:, 0]] - M.V[e[:, 1]]; l = np.linalg.norm(d, axis=1) + 1e-6; cv = (gn[e[:, 0]] * d).sum(1) / l; acc = np.zeros(g.max() + 1); ct = np.zeros(g.max() + 1); np.add.at(acc, g[e[:, 0]], cv); np.add.at(ct, g[e[:, 0]], 1); q = (acc / np.maximum(ct, 1))[g][src]; C = C * (1 + p['wear'] * np.clip(q - .12, -.35, .55))[:, None]
            nB = len(s.bones); W = np.zeros((len(V), nB)); w = p['w'](V) if callable(p['w']) else p['w']
            if w: 
                for b, a in w.items(): W[:, s.bi[b]] += a
            else: W[:, s.bi[p['bone'] or 'root']] = 1
            i2 = np.argsort(-W, 1)[:, :2] if nB > 1 else np.zeros((len(V), 2), int); w2 = np.take_along_axis(W, i2, 1); w0 = w2[:, 0] / (w2.sum(1) + 1e-9)
            OV.append(V); ON.append(N); OU.append(UV); OC.append(C); OB.append(i2); OW.append(w0); OM.append(np.full(len(V), MID[p['mat']])); OG.append(np.full(len(V), p['glow'])); wd = p['wind'](V) if callable(p['wind']) else np.full(len(V), p['wind']); OX.append(wd); OA.append(np.full(len(V), p['ao'])); OF.append(inv.reshape(-1, 3) + base); base += len(V)
        V, N, UV, C = map(np.vstack, (OV, ON, OU, OC)); F = np.vstack(OF); B = np.vstack(OB); W, Mt, G, X, AK = map(np.concatenate, (OW, OM, OG, OX, OA)); C = np.clip(C, 0, 1)
        size = np.ptp(V, 0).max(); ao, bc = trace(V, N, F, C, ao_rays, ao_dist or size * .35, ground); ao = 1 - (1 - ao) * AK; ao = ao ** ao_pow
        # light that has bounced off its neighbours tints the shaded parts
        if bounce: C = np.clip(C * (1 + (bc - bc.mean(1, keepdims=True)) * bounce * (1 - ao)[:, None] * 2), 0, 1)
        return dict(V=V, N=N, UV=UV, C=C, AO=ao, F=F, B=B, W=W, M=Mt, G=G, X=X)
def trace(V, N, F, C, rays, dist, ground=True, extra=None):
    """how much sky each point sees within dist, and the mean colour of what blocks it"""
    if rays <= 0: return np.ones(len(V)), np.full((len(V), 3), .5)
    T = V[F]; tc = C[F].mean(1); y0 = V[:, 1].min()
    if ground: g = 50.; q = np.array([[[-g, y0 - .004, -g], [-g, y0 - .004, g], [g, y0 - .004, g]], [[-g, y0 - .004, -g], [g, y0 - .004, g], [g, y0 - .004, -g]]]); T = np.vstack([T, q]); tc = np.vstack([tc, [[.35, .33, .28]] * 2])
    if extra is not None: T = np.vstack([T, extra[0]]); tc = np.vstack([tc, extra[1]])
    sc = rtcs.EmbreeScene(); TriangleMesh(sc, T.astype(np.float32)); n = len(V); k = np.arange(rays) + .5; ph = np.arccos(1 - 2 * k / rays / 2 * .98); th = PI * (1 + 5 ** .5) * k; H = np.stack([np.cos(th) * np.sin(ph), np.sin(th) * np.sin(ph), np.cos(ph)], 1)
    up = np.where(np.abs(N[:, 1:2]) < .9, [[0, 1., 0]], [[1., 0, 0]]); t = np.cross(up, N); t /= np.linalg.norm(t, axis=1, keepdims=True) + 1e-9; b = np.cross(N, t); acc = np.zeros(n); wt = 0; bc = np.zeros((n, 3)); eps = max(dist * .004, 1e-4); O = (V + N * eps * 2).astype(np.float32)
    for h in H:
        r = np.random.default_rng(int(abs(h[0]) * 1e6)).random() * 0; D = (t * h[0] + b * h[1] + N * h[2]).astype(np.float32); res = sc.run(O, D, query='INTERSECT', output=1); hit = res['primID'] >= 0; d = np.where(hit, res['tfar'], 1e9); f = np.clip(1 - d / dist, 0, 1) ** .7 * h[2]; acc += f; wt += h[2]; idx = np.where(hit, res['primID'], 0); bc += tc[idx] * f[:, None]
    return np.clip(1 - acc / wt, 0, 1), bc / (acc[:, None] + 1e-6)
def chain(names, joints, blend=.06):
    """weights along a limb: each joint hands over smoothly to the next bone"""
    J = np.array(joints, float)
    def f(V):
        # distance along the polyline
        L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(J, axis=0), axis=1))]; best = np.full(len(V), 1e9); s = np.zeros(len(V))
        for i in range(len(J) - 1):
            ab = J[i + 1] - J[i]; h = ((V - J[i]) @ ab) / (ab @ ab); hc = np.clip(h, 0, 1); d = np.linalg.norm(V - J[i] - hc[:, None] * ab, axis=1); m = d < best; best = np.where(m, d, best); s = np.where(m, L[i] + hc * np.linalg.norm(ab), s)
        W = {}; e = [-1e9] + [L[i] for i in range(1, len(names))] + [1e9]
        for i, n in enumerate(names):
            a = np.clip((s - e[i]) / blend + .5, 0, 1) if i else 1.; b = np.clip((e[i + 1] - s) / blend + .5, 0, 1) if i < len(names) - 1 else 1.; w = a * b * np.ones(len(V)); W[n] = W.get(n, 0) + w
        return W
    return f
def byheight(names, ys, blend=.08):
    """weights by height, names from the bottom up, ys the borders between them"""
    def f(V):
        W = {}; y = V[:, 1]; e = [-1e9] + list(ys) + [1e9]
        for i, n in enumerate(names): a = np.clip((y - e[i]) / blend + .5, 0, 1); b = np.clip((e[i + 1] - y) / blend + .5, 0, 1); W[n] = np.minimum(a, b)
        return W
    return f
# ---------------------------------------------------------------- packing
def pack(path, models, extra=None):
    """models: [(Model, {lod: data})]. One gzip: a line of JSON, then the numbers, each kind together so they squeeze well"""
    head = dict(models={}, **(extra or {})); blob_ = []; off = 0
    def add(a): 
        nonlocal off
        b = a.tobytes(); pad = -len(b) % 4; o = off; blob_.append(b + b'\0' * pad); off += len(b) + pad; return o
    for m, lods in models:
        L = []; allV = np.vstack([d['V'] for d in lods]); lo, hi = allV.min(0), allV.max(0); sz = np.maximum(hi - lo, 1e-4)
        for d in lods:
            # order triangles so shared corners sit close: smaller file, kinder to the phone's cache
            F = d['F']; o = np.argsort(F.min(1), kind='stable'); F = F[o]; _, fi = np.unique(F.ravel(), return_index=True); order = F.ravel()[np.sort(fi)]; rm = np.zeros(len(d['V']), int); rm[order] = np.arange(len(order)); F = rm[F]; g = lambda k: d[k][order]; n = len(order)
            P = np.round((g('V') - lo) / sz * 65535).astype(np.uint16); N = np.round(g('N') * 127).astype(np.int8); uv = g('UV'); uv = np.clip(np.round(uv * 1024), -32767, 32767).astype(np.int16); C = np.round(np.c_[g('C'), g('AO')] * 255).astype(np.uint8); X = np.clip(g('X') * 255, 0, 255) if len(m.bones) == 1 else g('B')[:, 0]
            K = np.c_[X, g('B')[:, 1], np.round(g('W') * 255), g('M')].astype(np.uint8); G = np.clip(g('G') * 127, 0, 127).astype(np.int8)
            idx = F.ravel(); L.append(dict(n=n, i=len(idx), p=add(P.T.copy()), nr=add(np.c_[N, G].T.copy()), uv=add(uv.T.copy()), c=add(C.T.copy()), k=add(K.T.copy()), ix=add(idx.astype(np.uint16 if n < 65536 else np.uint32)), w=int(n >= 65536)))
        head['models'][m.name] = dict(lo=[round(float(x), 5) for x in lo], sz=[round(float(x), 5) for x in sz], lod=L, bones=[[b[0], -1 if b[1] is None else m.bi[b[1]], [round(x, 4) for x in b[2]]] for b in m.bones], marks=m.marks)
    h = json.dumps(head, separators=(',', ':')).encode(); h += b' ' * (-(len(h) + 4) % 4); raw = struct.pack('<I', len(h)) + h + b''.join(blob_); os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'wb') as f: f.write(gzip.compress(raw, 9, mtime=0))
    return len(raw), os.path.getsize(path)
def share_paint(V0, N0, C0, M0, V1, N1, C1, M1):
    """the light copy wears the paint and soft shade of the full one: every corner takes the average of the nearest full-detail corners of the same stuff"""
    from scipy.spatial import cKDTree
    out = np.asarray(C1, float).copy(); k = int(np.clip(round(len(V0) / max(1, len(V1)) * 1.4), 3, 12))
    for mt in np.unique(M1):
        a = M0 == mt; b = np.where(M1 == mt)[0]
        if a.sum() < k: continue
        d, i = cKDTree(V0[a]).query(V1[b], k=k); n = (N0[a][i] * N1[b][:, None]).sum(-1); like = np.exp(-(((np.asarray(C0, float)[a][i][..., :3] - np.asarray(C1, float)[b][:, None, :3]) ** 2).sum(-1) / .06)); w = np.exp(-(d / (d[:, 1:2] + 1e-4)) ** 2 * .35) * (n > .2) * (like + 1e-3) + 1e-6  # a stripe takes its paint from the same stripe, not from the one beside it
        out[b] = (np.asarray(C0, float)[a][i] * w[..., None]).sum(1) / w.sum(1)[:, None]
    return out
def make(fn, lods=(1., .45), rays=(110, 48), **kw):
    """run a model's recipe once per level of detail"""
    out = []; m = None
    for q, r in zip(lods, rays):
        S.Q = q; m2 = fn(); out.append(m2.build(r, **kw)); m = m or m2
    a = out[0]
    for d in out[1:]: q = share_paint(a['V'], a['N'], np.c_[a['C'], a['AO']], a['M'], d['V'], d['N'], np.c_[d['C'], d['AO']], d['M']); d['C'], d['AO'] = q[:, :3], q[:, 3]
    S.Q = 1.; return m, out
