"""Bodies and wardrobe: the round-headed people of Parcastle. Every figure is dressed piece by piece from here."""
from kit import *
from kit import sole as sole_
SKIN = dict(fair='#f0c49c', pale='#f3d6bd', tan='#d49a6a', brown='#8a5636', dark='#5f3a25', ruddy='#e0a07c')
class Man:
    """a skeleton with measures. k: overall size, leg/body: longer or shorter, wide: girth, head: head size"""
    def __init__(s, name, k=1., leg=1., body=1., wide=1., head=1., arm=1., extra=(), stoop=0., dens=1.):
        L = .30 * leg; B = .30 * body; hy = .075 + L; s.hy = hy; s.cy = hy + .09 * body; s.sy = hy + .255 * body; s.ny = hy + B + .015; s.hr = .285 * head; s.hc = s.ny + s.hr * .86; s.wide = wide; s.sx = .165 * wide; s.lx = .085 * wide; s.z0 = stoop
        a = .15 * arm; f = .15 * arm; sx, sy = s.sx, s.sy; s.knee = .075 + L * .48; z = stoop
        s.el = (sx + a * .42, sy - a * .9, z - .01); s.wr = (sx + a * .42 + f * .22, sy - a * .9 - f * .93, z + .03)
        b = [('root', None, (0, 0, 0)), ('hips', 'root', (0, hy, 0)), ('chest', 'hips', (0, s.cy, 0)), ('head', 'chest', (0, s.ny, z)), ('eyes', 'head', (0, s.hc - .02 * head, z))]
        for n, q in (('L', 1), ('R', -1)): b += [('arm' + n, 'chest', (sx * q, sy, z)), ('fore' + n, 'arm' + n, (s.el[0] * q, s.el[1], s.el[2])), ('hand' + n, 'fore' + n, (s.wr[0] * q, s.wr[1], s.wr[2])), ('leg' + n, 'hips', (s.lx * q, hy - .01, 0)), ('shin' + n, 'leg' + n, (s.lx * q * 1.04, s.knee, .008)), ('foot' + n, 'shin' + n, (s.lx * q * 1.08, .075, 0))]
        b += [('propR', 'handR', (-s.wr[0] - .006, s.wr[1] - .05, s.wr[2] + .01)), ('propL', 'handL', (s.wr[0] + .006, s.wr[1] - .05, s.wr[2] + .01))]
        s.m = Model(name, b + [(e[0], e[1], e[2]) for e in extra], dens); s.k = k; s.T = None; s.skin = SKIN['fair']
    def put(s, *a, **k): return s.m.put(*a, **k)
    # ---- head
    def head(s, skin='fair', eyes=True, ear=True, brow=None, browc='#2a1a12', eyec='#0b0a0c', sq=2.25, shape=(1., .965, .98), eye=(.3, .024, .05), nose=.0, blush=None, stub=None, lid=0, top=None, n=9):
        c = SKIN.get(skin, skin); s.skin = c; r = s.hr; hc = A(0, s.hc, s.z0); R = A(*shape) * r; s.R = R; s.H = hc
        def pat(V): d = (V - hc) / r; q = np.zeros(len(V)); return q
        kw = {}
        if stub: kw = dict(col2=stub, pat=lambda V: np.clip((-(V[:, 1] - hc[1]) / r - .22) * 1.8, 0, .55) * np.clip((V[:, 2] - hc[2]) / r * 3 + 1.2, 0, 1) * (.75 + .25 * noise3(V, 60)))
        elif blush: kw = dict(col2=blush, pat=lambda V: .8 * sum(np.exp(-(((V - s.onhead(a, -.18)) / (r * .2)) ** 2).sum(1)) for a in (-.62, .62)))
        hb = ball(R, n, hc, sq)
        if top is not None: hb.V[:, 1] = np.where(hb.V[:, 1] > hc[1] + top, hc[1] + top + (hb.V[:, 1] - hc[1] - top) * .12, hb.V[:, 1]); d_ = hb.V[:, 1] > hc[1] + top - .02; hb.V[d_, 0] *= .9; hb.V[d_, 2] = s.z0 + (hb.V[d_, 2] - s.z0) * .9
        s.put(hb, 'skin', c, 'head', vary=.03, wear=0, **kw)
        if ear:
            for q in (1, -1): s.put(ball((.02, .05 * r / .285, .036), 4, hc + A(q * R[0] * .985, -r * .1, 0)), 'skin', mix(c, '#c4704e', .18), 'head', wear=0); s.put(ball((.012, .028, .018), 3, hc + A(q * (R[0] + .013), -r * .1, .005)), 'skin', mix(c, '#7a3a26', .5), 'head', wear=0)
        if eyes:
            a, w, h = eye
            for q in (1, -1): p, nn = s.onhead(a * q, -.055, 0, True); e = ball((w * r / .285, h * r / .285, .012), 5); e.mat(np.stack([np.cross([0, 1, 0], nn) / np.linalg.norm(np.cross([0, 1, 0], nn)), np.cross(nn, np.cross([0, 1, 0], nn)) / np.linalg.norm(np.cross([0, 1, 0], nn)), nn], 1)); s.put(e.move(p + nn * .001), 'glaze', eyec, 'eyes', vary=0, wear=0, ao=.2)
        if brow is not None:
            for q in (1, -1): p1 = s.onhead(q * .16, .06 + brow * -.09, .006); p2 = s.onhead(q * .47, .06 + brow * .10 + .03, .006); s.put(tube([p1, (p1 + p2) / 2 + A(0, .008, .004), p2], [.013, .017, .009], 6, 5), 'fur', browc, 'head', wear=0)
        if nose: p, nn = s.onhead(0, -.2, 0, True); s.put(ball((.03 * nose, .026 * nose, .03 * nose), 4, p), 'skin', mix(c, '#c4583e', .3), 'head', wear=0)
        return s
    def onhead(s, a, y, off=0., nrm=False):
        """a point on the head: a radians to the left of the nose, y up from the middle in head radii"""
        R = s.R; yy = y * R[1]; k = max(1 - (abs(y)) ** 2.2, 0) ** (1 / 2.2); d = A(np.sin(a), 0, np.cos(a)); q = (abs(d[0]) ** 2.2 + abs(d[2]) ** 2.2) ** (1 / 2.2); p = s.H + A(d[0] / q * R[0] * k, yy, d[2] / q * R[2] * k); n = (p - s.H) / R ** 2; n /= np.linalg.norm(n); return (p + n * off, n) if nrm else p + n * off
    # ---- trunk: remembers its shape so belts, straps and pouches sit on it
    def torso(s, col, mat='cloth', prof=None, ell=(1.08, .86), hem=None, fold=(9, .05, 1.5), n=18, w=None, **k):
        W = s.wide; y0 = hem if hem is not None else s.hy - .06; prof = prof or [(.158 * W, y0), (.155 * W, s.hy + .02), (.15 * W, s.cy + .03), (.158 * W, s.sy - .06), (.135 * W, s.sy + .015), (.075, s.ny - .005), (.055, s.ny + .02)]
        P = smooth(prof, 40); s.T = (P, ell); s.put(lathe(prof, n, ell, fold).move(0, 0, 0), mat, col, crease=60, w=w or byheight(['hips', 'chest'], [s.cy], .12), **k); return s
    def on(s, a, y, off=0.):
        """a point on the trunk at height y, a radians round from the front, with its outward direction"""
        P, e = s.T; r = np.interp(y, P[:, 1], P[:, 0]) if P[0, 1] < P[-1, 1] else np.interp(y, P[::-1, 1], P[::-1, 0]); n = A(np.sin(a) / e[0], 0, np.cos(a) / e[1]); n /= np.linalg.norm(n); return A(np.sin(a) * r * e[0], y, np.cos(a) * r * e[1]) + n * off, n
    def belt(s, y, col, w=.05, t=.016, mat='leather', buckle='#c9a24a', bone='hips', bk=(.06, .055), off=.004, studs=0, **k):
        P, e = s.T; r = np.interp(y, P[:, 1], P[:, 0]); s.put(band(r + off, w, t, 20, e, (0, y, 0)), mat, col, bone, **k)
        if buckle: p, n = s.on(0, y, off + t); s.put(frame(bk[0] * 1.25, bk[1] * 1.2, .012, .014).move(*p), 'gold', buckle, bone, crease=30); s.put(box(.008, bk[1] * .9, .008, .003).move(*(p + A(-bk[0] * .1, 0, .006))), 'gold', buckle, bone)
        for i in range(studs): a = (i + .5) / studs * 2 * PI; p, n = s.on(a, y, off + t); s.put(ball(.008, 2, p), 'gold', '#c9a24a', bone)
        return s
    def pouch(s, a, y, size=(.07, .075, .04), col='#5a3a22', mat='leather', bone='hips', flap=True, stud='#c9a24a', tilt=0., off=.012):
        p, n = s.on(a, y, off + size[2] / 2); M = np.stack([np.cross([0, 1, 0], n), [0, 1, 0], n], 1); sx, sy, sz = size; g = [(box(sx, sy, sz, min(size) * .3, 2), mat, col, {})]
        if flap: g.append((box(sx * 1.06, sy * .45, sz * 1.12, min(size) * .25, 2, (0, sy * .3, .001)), mat, mix(col, '#000000', .14), {})); g.append((ball((.008, .008, .005), 3, (0, sy * .14, sz * .57)), 'gold', stud, {}))
        for o, mt, c, k in g: s.put(o.rot('z', tilt).mat(M).move(*p), mt, c, bone, **k)
        return p
    def strap(s, a0, y0, a1, y1, col, w=.035, t=.012, mat='leather', bone=None, off=.008, m=9, lift=0.):
        q = [s.on(a0 + (a1 - a0) * i / (m - 1), y0 + (y1 - y0) * i / (m - 1), off + lift * np.sin(i / (m - 1) * PI)) for i in range(m)]; s.put(strap([x[0] for x in q], [x[1] for x in q], w, t, 14), mat, col, **(dict(bone=bone) if bone else dict(w=byheight(['hips', 'chest'], [s.cy], .1)))); return s
    # ---- limbs
    def arms(s, col, mat='cloth', r=(.058, .056, .05), cuff=None, skin=None, only=None, bare=None, n=10, up=1., **k):
        for nm, q in (('L', 1), ('R', -1)):
            if only and nm != only: continue
            S_, E_, W_ = (A(s.sx * q * .86, s.sy - .004, s.z0), A(s.el[0] * q, *s.el[1:]), A(s.wr[0] * q, *s.wr[1:])); w = chain(['arm' + nm, 'fore' + nm], [S_, E_, W_], .07); end = E_ + (W_ - E_) * (up if up <= 1 else 1); mid = (S_ + E_) / 2 + A(.012 * q, .004, 0)
            pts = [S_, mid, E_, (E_ + end) / 2, end] if up > .3 else [S_, mid, E_]
            s.put(tube(pts, [r[0], r[0] * 1.02, r[1], (r[1] + r[2]) / 2, r[2]][:len(pts)], n, 9, caps=(1, 2)), mat, col, w=w, crease=60, **k)
            if bare: s.put(tube([E_, W_], [r[1] * .7, r[2] * .75], 8, 4), 'skin', s.skin, w=w)
            if cuff:
                c = dict(col=col, r=1.18, l=.05, mat=mat, at=.86); c.update(cuff); d = W_ - E_; a = E_ + d * (c['at'] - c['l'] / .15 / 2); b = E_ + d * (c['at'] + c['l'] / .15 / 2); M = tube([a, (a + b) / 2, b], [r[2] * c['r'] * .96, r[2] * c['r'] * c.get('flare', 1.06) * 1.02, r[2] * c['r'] * c.get('flare', 1.06)], n if c['mat'] != 'fur' else 20, 3 if c['mat'] != 'fur' else 7, caps=(2, 2)); s.put(fuzz(M, .014) if c['mat'] == 'fur' else M, c['mat'], c['col'], 'fore' + nm, crease=40 if c['mat'] != 'fur' else 80)
        return s
    def hands(s, col='#17171a', mat='leather', r=.056, only=None, thumb=True, **k):
        for nm, q in (('L', 1), ('R', -1)):
            if only and nm != only: continue
            p = A(s.wr[0] * q, *s.wr[1:]) + A(.006 * q, -.042, .008); s.put(ball((r * .92, r * 1.08, r * .98), 5, p, 2.3), mat, col, 'hand' + nm, wear=.2, **k)
            if thumb: s.put(ball((r * .36, r * .62, r * .4), 3).rot('z', .5 * q).move(*(p + A(-.034 * q, .012, .036))), mat, col, 'hand' + nm, wear=.2, **k)
        return s
    def legs(s, col, mat='cloth', r=(.082, .066, .056), n=10, low=.075, blouse=0., **k):
        for nm, q in (('L', 1), ('R', -1)):
            H, K, F = A(s.lx * q, s.hy + .0, 0), A(s.lx * q * 1.04, s.knee, .008), A(s.lx * q * 1.08, low, 0); s.put(tube([H, (H + K) / 2 + A(.004 * q, 0, .006), K, (K + F) / 2 + A(0, 0, -.006), F], [r[0], r[0] * .98, r[1], r[1] * (1 + blouse), r[2]], n, 9, caps=(1, 2)), mat, col, w=chain(['leg' + nm, 'shin' + nm], [H, K, F], .06), crease=60, **k)
        return s
    def boots(s, col='#3a261a', sole='#1c1510', mat='leather', h=.12, len_=.118, w=.062, trim=None, toe=None, heel=0., cuffr=1.12, n=6, lace=None):
        for nm, q in (('L', 1), ('R', -1)):
            c = A(s.lx * q * 1.08, 0, 0); b = 'foot' + nm; s.put(ball((w, .058, len_ * .86), n, c + A(.004 * q, .058, .034), 2.7).warp(lambda V: np.c_[V[:, 0], np.maximum(V[:, 1], .016), V[:, 2]]), mat, col, b, wear=.5)
            s.put(tube([c + A(0, .05, -.012), c + A(0, h, -.012)], [w * .94, w * .98], 10, 3, caps=(0, 2)), mat, col, w=chain([b, 'shin' + nm], [c + A(0, .03, 0), c + A(0, .085, 0), c + A(0, .2, 0)], .05))
            s.put(sole_(w * 1.09, len_ * .94, .026).move(*(c + A(.004 * q, 0, .034))), 'leather', sole, b, crease=35, wear=.2)
            if heel: s.put(box(w * 1.5, heel, .05, .008).move(*(c + A(0, heel / 2, -.045))), 'leather', sole, b)
            if trim: s.put(fuzz(ring(w * .98, .017, 22, 8, 1.7, (c[0], h + .002, -.012)), .014 if trim[1] == 'fur' else 0), trim[1], trim[0], w=chain([b, 'shin' + nm], [c + A(0, .03, 0), c + A(0, .085, 0), c + A(0, .2, 0)], .05))
            if toe: s.put(ball((w * 1.03, .05, .045), 5, c + A(.004 * q, .055, .034 + len_ * .52), 2.6).warp(lambda V: np.c_[V[:, 0], np.maximum(V[:, 1], .014), V[:, 2]]), toe[1], toe[0], b)
            if lace and fine():
                for i in range(3): y = .075 + i * .018; z = .052 - i * .012; s.put(tube([c + A(-.028, y, z), c + A(0, y + .012, z + .014), c + A(.028, y + .004, z)], .0055, 4, 4), 'rope', lace, b)
        return s
    def skirt(s, col, mat='cloth', y0=None, y1=None, r0=.2, r1=.15, arc=None, fold=(8, .08, 1.2), n=20, ell=None, bones=('hips', 'legL', 'legR'), thick=True, k=.55, ripple=None, **kw):
        """a coat's or robe's lower half; it follows the thighs part of the way"""
        y1 = y1 if y1 is not None else s.hy + .05; y0 = y0 if y0 is not None else s.hy - .16; e = ell or (1.08, .92); pr = [(r0 * s.wide, y0), ((r0 * .55 + r1 * .45) * s.wide, (y0 + y1) / 2), (r1 * s.wide, y1)]
        def w(V):
            t = np.clip((y1 - V[:, 1]) / (y1 - y0), 0, 1) ** 1.2 * k; l = np.clip(V[:, 0] / .16 + .5, 0, 1); f = .35 + .65 * np.clip(V[:, 2] / .14 * .5 + .5, 0, 1); t = t * f; return {'hips': 1 - t, 'legL': t * l, 'legR': t * (1 - l)}
        ms = [lathe(pr, n, e, fold, arc, 7, ripple=ripple)]
        if thick: ms.append(lathe([(p[0] - .012, p[1] + .004) for p in pr], n, e, fold, arc, 5, ripple=ripple).flip())
        for o in ms: s.put(o, mat, col, w=w, crease=70, **kw)
        return s
    def cape(s, f, col, mat='cloth', nu=10, nv=12, t=.014, bones=('cape0', 'cape1', 'cape2'), ys=None, col2=None, pat=None, **k):
        """f(u across 0..1, v down 0..1) -> point"""
        J = [s.m.joint(b) for b in bones]
        def w(V):
            W = {}; y = V[:, 1]; e = [1e9] + [(J[i][1]) for i in range(1, len(bones))] + [-1e9]
            for i, b in enumerate(bones): a = np.clip((e[i] - y) / .1 + .5, 0, 1); c = np.clip((y - e[i + 1]) / .1 + .5, 0, 1); W[b] = np.minimum(a, c)
            return W
        s.put(sheet(lambda u, v: np.stack(f(u, v), -1), nu, nv, t), mat, col, w=w, crease=70, col2=col2, pat=pat, **k); return s
def capebones(y=.62, z=-.13, n=3, d=.17, par='chest', dz=.035): return [(f'cape{i}', par if i == 0 else f'cape{i-1}', (0, y - d * i, z - dz * i)) for i in range(n)]
def along(pr, a, t0=0., t1=1., n=7, ell=(1, 1), off=0., sm=True):
    """points and outward directions up a turned shape at angle a: 0 is the foot of the profile, 1 the crown"""
    C = smooth(np.array(pr, float), 48) if sm else np.concatenate([np.linspace(pr[i], pr[i + 1], 12) for i in range(len(pr) - 1)]); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; t = np.linspace(t0, t1, n) * L[-1]; r, y = (np.interp(t, L, C[:, k]) for k in (0, 1)); e = L[-1] * .04; dr, dy = (np.interp(t + e, L, C[:, k]) - np.interp(t - e, L, C[:, k]) for k in (0, 1)); N = np.stack([np.sin(a) * dy, -dr, np.cos(a) * dy], 1); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
    return np.stack([np.sin(a) * r * ell[0], y, np.cos(a) * r * ell[1]], 1) + N * off, N
def over(pr, a, t0=0., n=7, t2=None, **k):
    """the same, up one side, across the crown and down the other"""
    P, N = along(pr, a, t0, .97, n, **k); Q, M = along(pr, a + PI, t0 if t2 is None else t2, .97, n, **k); return np.vstack([P, Q[::-1]]), np.vstack([N, M[::-1]])
def rib(s, pr, a, w, t, mat, col, t0=0., n=7, t2=None, bone='head', rivets=0, rc='#a9abb2', ell=(1, 1), sm=True, wear=1.3):
    """a strap riveted over a helmet"""
    P, N = over(pr, a, t0, n, t2, ell=ell, sm=sm); s.put(strap(P, N, w, t, 2 * n + 3), mat, col, bone, wear=wear)
    if rivets and fine(): q = np.linspace(.06, .94, rivets) * (len(P) - 1); [s.put(ball((.011, .011, .011), 2, np.array([np.interp(x, range(len(P)), P[:, k]) for k in range(3)]) + np.array([np.interp(x, range(len(P)), N[:, k]) for k in range(3)]) * t), mat, rc, bone) for x in q]
def crest(pr, h, t=.05, t0=.3, t2=.3, n=12, amp=.014, ell=(1, 1), sm=True, tooth=0):
    """a brush of hair standing along the middle of a helmet, front to back"""
    P, N = over(pr, 0., t0, 9, t2, ell=ell, sm=sm); q = np.linspace(0, 1, len(P)); at = lambda A_, u: np.stack([np.interp(u, q, A_[:, k]) for k in range(3)], -1); f = lambda u, v: at(P, u) + at(N, u) * (v * h * np.clip(np.sin(np.clip(u, .02, .98) * PI), 0, 1) ** .45 * (1 + tooth * np.cos(u * 60)))[..., None]
    return fuzz(sheet(f, seg(n, 6), 3, t), amp, 22)
def mane(s, hr, rad=(1.06, 1.05, 1.04), dy=.03, dz=-.045, k=15, amp=.055, tilt=.42, pw=2.25, light=.32, tone='#b08a68', seed=0, end=2.35, bone='head'):
    """combed hair: locks that part at the crown and fall over the skull, deep between and lit along the top"""
    c = s.H + A(0, dy, dz); r = s.R * A(*rad); n = seg(96, 26); m = seg(13, 6); th = np.linspace(0, 2 * PI, n + 1); ph = np.linspace(.0, 1, m) ** 1.15 * end + .015; T, F_ = np.meshgrid(th, ph, indexing='xy'); ct, st = np.cos(tilt), np.sin(tilt)
    lock = lambda t, f: k * (t + .16 * np.sin(2 * t + seed) + .07 * np.sin(5 * t + seed * 2)) / (2 * PI) + .55 * f * np.sin(t + seed) + .22 * np.sin(f * 3.1 + 3 * t); gr = lambda t, f: np.abs(np.sin(PI * lock(t, f))) ** .55 * (.86 + .14 * np.sin(2 * PI * lock(t, f) / 3 + seed)) + .1 * np.abs(np.sin(PI * 3 * lock(t, f)))
    d = np.stack([np.sin(F_) * np.sin(T), np.cos(F_), np.sin(F_) * np.cos(T)], -1); d = np.stack([d[..., 0], d[..., 1] * ct + d[..., 2] * st, d[..., 2] * ct - d[..., 1] * st], -1); P = d / ((np.abs(d) ** pw).sum(-1, keepdims=True) ** (1 / pw)); rise = np.clip((F_ - .1) / .55, 0, 1); rise = rise * rise * (3 - 2 * rise)
    P = P * r * (1 + amp * (gr(T, F_) - .8) * rise * (1 if S.Q > .5 else .35))[..., None] + c; M = grid(P, np.stack([T * r[0], F_ * r[0] * 1.1], -1))
    def pat(V): q = (V - c) / r; q = q / (np.linalg.norm(q, axis=1, keepdims=True) + 1e-9); q = np.stack([q[:, 0], q[:, 1] * ct - q[:, 2] * st, q[:, 2] * ct + q[:, 1] * st], 1); t = np.arctan2(q[:, 0], q[:, 2]) % (2 * PI); f = np.arccos(np.clip(q[:, 1], -1, 1)); return np.clip(gr(t, f) * 1.5 - .55, 0, 1) * np.clip(1.3 - .45 * f, .2, 1)
    s.put(M, 'hair', mix(hr, '#000000', .3), bone, crease=70, uvrot=True, col2=mix(hr, tone, light), pat=pat, wear=.2); return M
def curl(p0, d0, L, r, turn=1.5, ax=(1, 0, 0), m=7, tip=.15):
    """a lock of hair or a plume"""
    P = [np.array(p0, float)]; d = np.array(d0, float); d /= np.linalg.norm(d)
    for i in range(m): P.append(P[-1] + d * L / m); d = rotm(ax, turn / m) @ d
    return tube(P, [r * (1 - (1 - tip) * (i / m) ** 1.6) for i in range(m + 1)], 6, m + 3)
def feather(L=.2, w=.035, bend=.25, t=.006):
    return sheet(lambda u, v: np.stack([(u - .5) * w * 2 * np.sqrt(np.clip(np.sin(np.clip(v * .94 + .05, 0, 1) * PI), 0, 1)) ** .8, v * L, bend * L * v ** 2 + .3 * w * (1 - np.abs(u * 2 - 1))], -1), 4, 7, t)
def rope_coil(R, r, turns=3, n=26, h=.02): 
    t = np.linspace(0, turns * 2 * PI, int(n * turns)); return tube(np.stack([np.sin(t) * R * (1 + .05 * np.sin(t * 1.3)), t / (turns * 2 * PI) * h * turns, np.cos(t) * R], 1), r, 6, len(t))
