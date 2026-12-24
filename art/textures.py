"""Every surface in Parcastle, made from nothing but noise and arithmetic.
Each layer is a tile of 512 x 512: a height (relief, turned into normals in the game) and a tone (0.5 = the painted colour as it is).
Writes assets/mat.webp: a grey atlas, one row per layer, height left, tone right.   python art/textures.py [preview.png]"""
import sys, os, numpy as np
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter, map_coordinates
from PIL import Image
N = 512
yy, xx = np.mgrid[0:N, 0:N] / N
rng = np.random.default_rng(7)

def norm(a, lo=None, hi=None):
    lo = np.percentile(a, .5) if lo is None else lo; hi = np.percentile(a, 99.5) if hi is None else hi
    return np.clip((a - lo) / (hi - lo + 1e-9), 0, 1)
def spec(beta=2., lo=1, hi=200, ax=1., ay=1., seed=0):
    """tileable noise by filtering white noise in frequency space; ax, ay > 1 stretch it along x or y"""
    r = np.random.default_rng(seed); w = np.fft.fft2(r.standard_normal((N, N)))
    fx = np.fft.fftfreq(N, 1 / N)[None, :] * ax; fy = np.fft.fftfreq(N, 1 / N)[:, None] * ay
    f = np.hypot(fx, fy); f[0, 0] = 1
    g = f ** (-beta / 2) * (f >= lo) * np.exp(-(f / hi) ** 2); g[0, 0] = 0
    a = np.fft.ifft2(w * g).real
    return a / a.std()
def warp(a, dx, dy):
    return map_coordinates(a, [(yy + dy) * N, (xx + dx) * N], order=1, mode='wrap')
def cells(n, seed=0, jitter=1., sx=1., sy=1., pts=None):
    """tileable worley: nearest, second distance, cell id, offset to the nearest point"""
    r = np.random.default_rng(seed)
    if pts is None:
        k = int(np.ceil(np.sqrt(n))); gx, gy = np.meshgrid(np.arange(k), np.arange(k))
        pts = np.stack([(gx.ravel() + .5 + (r.random(k * k) - .5) * jitter) / k, (gy.ravel() + .5 + (r.random(k * k) - .5) * jitter) / k], 1)
    P = np.concatenate([pts + [i, j] for i in (-1, 0, 1) for j in (-1, 0, 1)]); ids = np.tile(np.arange(len(pts)), 9)
    q = np.stack([xx.ravel() * sx, yy.ravel() * sy], 1); t = cKDTree(P * [sx, sy]); d, ix = t.query(q, k=2)
    off = q - (P * [sx, sy])[ix[:, 0]]
    return d[:, 0].reshape(N, N), d[:, 1].reshape(N, N), ids[ix[:, 0]].reshape(N, N), off.reshape(N, N, 2)
def blur(a, s): return gaussian_filter(a, s, mode='wrap')
def ss(a, lo, hi):
    t = np.clip((a - lo) / (hi - lo), 0, 1); return t * t * (3 - 2 * t)
def tone(a, amt=.5, mid=.5): return np.clip(mid + (norm(a) - .5) * amt, 0, 1)
L = {}
def layer(name):
    def w(f): L[name] = f; return f
    return w

@layer('plain')
def _():
    a = spec(1.6, 2, 90, seed=1); return norm(a) * .5, tone(a, .16)
@layer('skin')
def _():
    a = spec(2.2, 2, 40, seed=2); p = spec(.6, 60, 200, seed=3); return norm(p) * .25 + .3, tone(a, .13)
@layer('cloth')
def _():
    k = 56; u = xx * k; v = yy * k; wob = spec(2, 3, 30, seed=4) * .05
    a = np.sin((u + wob) * np.pi * 2) * .5 + .5; b = np.sin((v + wob) * np.pi * 2) * .5 + .5
    over = (np.floor(u * 1) + np.floor(v * 1)) % 2
    h = np.where(over > .5, a ** .6 * (b * .5 + .5), b ** .6 * (a * .5 + .5)); slub = spec(1.2, 6, 160, ax=.12, ay=2, seed=5) + spec(1.2, 6, 160, ax=2, ay=.12, seed=6)
    h = blur(h, .7); fold = spec(2.6, 1, 9, seed=7)
    return np.clip(norm(h) * .62 + norm(slub) * .16 + norm(fold) * .22, 0, 1), np.clip(.5 + (norm(h) - .6) * .3 + (norm(slub) - .5) * .28 + (norm(fold) - .5) * .16, 0, 1)
@layer('knit')
def _():
    kx, ky = 18, 26; u = xx * kx; v = yy * ky; fu = u % 1; side = np.where(fu < .5, 1, -1)
    q = (v + side * (np.abs(fu - .5) * 1.1)) % 1; w = np.minimum(fu, 1 - fu); w = np.abs(w - .25) * 4
    h = np.clip(1 - w ** 2, 0, 1) * np.sqrt(np.clip(np.sin(q * np.pi), 0, 1)); fz = spec(.8, 40, 220, seed=8)
    return np.clip(blur(h, 1) * .85 + norm(fz) * .15, 0, 1), np.clip(.33 + blur(h, 1.4) * .34 + (norm(fz) - .5) * .16, 0, 1)
@layer('leather')
def _():
    d1, d2, _, _ = cells(1600, 9, 1.); g = ss(d2 - d1, 0, .012); cr = spec(2.4, 3, 60, ax=1, ay=1, seed=10); crease = 1 - np.exp(-(np.abs(cr) / .07) ** 1.2)
    big = spec(2.4, 1, 14, seed=11); sc = np.exp(-(np.abs(spec(1.6, 5, 120, ax=.5, ay=3, seed=12) - 2.) / .1) ** 2)
    h = g * .4 + crease * .42 + norm(big) * .18
    return np.clip(h, 0, 1), np.clip(.5 + (crease - .8) * .3 + (g - .7) * .16 + (norm(big) - .5) * .32 + sc * .18, 0, 1)
@layer('fur')
def _():
    f = spec(2.0, 3, 26, seed=13) * .012; a = warp(spec(1.1, 10, 220, ax=3.2, ay=.3, seed=14), f, f * .4); b = warp(spec(1.1, 5, 80, ax=2.6, ay=.4, seed=15), f * 2, 0)
    h = norm(a) * .6 + norm(b) * .4; return h, np.clip(.5 + (h - .5) * .75, 0, 1)
@layer('hair')
def _():
    f = spec(2.4, 1, 7, seed=16) * .012; a = warp(spec(.9, 8, 220, ax=1.6, ay=.05, seed=17), f, 0); b = warp(spec(1.3, 3, 50, ax=1.6, ay=.06, seed=18), f, 0)
    h = norm(a) * .45 + norm(b) * .55; return h, np.clip(.5 + (h - .5) * .7, 0, 1)
@layer('iron')
def _():
    a = spec(2.4, 2, 26, seed=19); d1, d2, _, _ = cells(130, 20, 1.); ham = np.clip(d1 / .09, 0, 1) ** 2; pit = spec(1., 30, 200, seed=21); pits = ss(pit, 1.5, 2.6)
    rust = ss(spec(2.2, 3, 90, seed=22), .9, 2.2)
    h = .55 + (ham - .4) * -.22 + (norm(a) - .5) * .25 - pits * .35; sc = scratches(120, 23, .16)
    return np.clip(h + sc * .15, 0, 1), np.clip(.5 + (norm(a) - .5) * .22 - pits * .22 + sc * .3 - rust * .16, 0, 1)
def scratches(n, seed, L_=.2, w=.0011, ang=None):
    r = np.random.default_rng(seed); im = np.zeros((N, N))
    for _ in range(n):
        x, y = r.random(2) * N; a = r.random() * np.pi if ang is None else ang + r.normal() * .16; l = r.random() ** 2 * L_ * N; s = r.random() * .7 + .3; k = int(l * 1.5) + 2
        t = np.linspace(-.5, .5, k); px = (x + np.cos(a) * l * t + np.sin(t * 3) * 1.5).astype(int) % N; py = (y + np.sin(a) * l * t).astype(int) % N
        im[py, px] = np.maximum(im[py, px], s * (1 - (2 * t) ** 2))
    return np.clip(blur(im, .6) * 1.7, 0, 1)
@layer('steel')
def _():
    a = spec(.9, 6, 220, ax=.06, ay=1.6, seed=24); b = spec(2.4, 1, 14, seed=25); sc = scratches(240, 26, .3, ang=.1)
    return np.clip(.5 + (norm(a) - .5) * .3 + sc * .3, 0, 1), np.clip(.5 + (norm(a) - .5) * .12 + (norm(b) - .5) * .16 + sc * .2, 0, 1)
@layer('gold')
def _():
    d1, d2, _, _ = cells(200, 27, 1.); ham = np.clip(d1 / .07, 0, 1) ** 2; a = spec(2.2, 2, 60, seed=28); sc = scratches(90, 29, .1); dirt = ss(spec(2., 4, 90, seed=30), .7, 2.2)
    return np.clip(.6 - (ham - .4) * .2 + (norm(a) - .5) * .16 - dirt * .1, 0, 1), np.clip(.54 + (norm(a) - .5) * .16 - dirt * .28 + sc * .16, 0, 1)
def grain(seed, rings=11, knots=2):
    r = np.random.default_rng(seed); wob = spec(3, 1, 9, ax=2.6, ay=.7, seed=seed) * .035
    d = yy + wob
    for _ in range(knots):
        kx, ky = r.random(2); s = .03 + r.random() * .02
        dx = (xx - kx + .5) % 1 - .5; dy = (yy - ky + .5) % 1 - .5; d = d + np.sign(dy) * .035 * np.exp(-(dx / .16) ** 2 - (dy / s) ** 2) 
    ring = (np.sin(d * np.pi * 2 * rings) * .5 + .5); ring = ring ** 1.6; fib = spec(.9, 10, 230, ax=1.5, ay=.045, seed=seed + 1); return ring, fib
@layer('wood')
def _():
    ring, fib = grain(31, 9, 3); crack = np.exp(-(np.abs(spec(1.7, 3, 90, ax=2.4, ay=.07, seed=33) - 1.9) / .16) ** 2)
    h = np.clip(.62 + (norm(fib) - .5) * .2 - ring * .22 - crack * .55, 0, 1)
    return h, np.clip(.58 - ring * .26 + (norm(fib) - .5) * .2 - crack * .4, 0, 1)
@layer('bark')
def _():
    w = spec(3, 1, 10, seed=34) * .03; k = 13; X = xx * k + w * 9 + np.sin(yy * np.pi * 2 + xx * 12.566) * .25; r = np.random.default_rng(35); c = np.floor(X).astype(int) % k; fx = X % 1
    brk = (yy * 5 + r.random(k)[c] + w * 4) % 1; ridge = ss(np.minimum(fx, 1 - fx), .02, .3) * (.55 + .45 * ss(np.minimum(brk, 1 - brk), .0, .09)); f = spec(1.3, 6, 200, ax=.22, ay=1.8, seed=36); g = spec(2, 3, 60, seed=134)
    h = np.clip(ridge * .7 + norm(f) * .3, 0, 1); return h, np.clip(.2 + ridge * .3 + (norm(f) - .5) * .4 + (norm(g) - .5) * .16, 0, 1)
@layer('planks')
def _():
    k = 5; r = np.random.default_rng(37); row = np.floor(yy * k).astype(int); fy = yy * k % 1; ring, fib = grain(38, 24, 5); sh = r.random(k); off = r.random(k)
    ring2 = np.zeros((N, N)); fib2 = np.zeros((N, N))
    for j in range(k):
        m = row == j; s = int(off[j] * N); ring2[m] = np.roll(ring, s, 1)[m]; fib2[m] = np.roll(fib, s, 1)[m]
    fx = (xx + off[row]) % 1; joint = np.minimum(np.abs(fx - .5), 1); gap = np.minimum(ss(np.minimum(fy, 1 - fy), .01, .06), ss(joint, .002, .008))
    nail = np.zeros((N, N))
    for j in range(k):
        for side in (-.02, .02):
            for q in (.25, .75): 
                cx = (.5 + side - off[j]) % 1; cy = (j + q) / k; nail = np.maximum(nail, np.exp(-((((xx - cx + .5) % 1 - .5) ** 2 + (yy - cy) ** 2) / .0045 ** 2)))
    h = gap * (.62 + (norm(fib2) - .5) * .3 - ring2 * .12 + sh[row] * .12) + nail * .12
    return np.clip(h, 0, 1), np.clip((.44 + sh[row] * .2 - ring2 * .14 + (norm(fib2) - .5) * .28) * (.32 + gap * .68) - nail * .3, 0, 1)
def chips(n, seed, tilt=1., drop=1.2, sx=1., sy=1.):
    """broken stone: every chip is a tilted face, and where two meet the higher one wins, so edges are deep here and shallow there and never a net of lines"""
    r = np.random.default_rng(seed); k = int(np.ceil(np.sqrt(n))); gx, gy = np.meshgrid(np.arange(k), np.arange(k)); P = np.stack([(gx.ravel() + r.random(k * k)) / k, (gy.ravel() + r.random(k * k)) / k], 1); A = np.concatenate([P + [i, j] for i in (-1, 0, 1) for j in (-1, 0, 1)]); ids = np.tile(np.arange(k * k), 9)
    nm = r.normal(size=(k * k, 2)) * tilt; up = r.random(k * k) * .5 / k; q = np.stack([xx.ravel(), yy.ravel()], 1); t = cKDTree(A * [sx, sy]); d, ix = t.query(q * [sx, sy], k=7); o = q[:, None] - A[ix]; j = ids[ix]; v = up[j] + (o * nm[j]).sum(-1) - drop * d
    s = np.sort(v, 1); win = np.take_along_axis(j, v.argmax(1)[:, None], 1)[:, 0]; return v.max(1).reshape(N, N) * k, (s[:, -1] - s[:, -2]).reshape(N, N) * k, win.reshape(N, N)
def fissure(seed, w=.02, keep=.4):
    """a few long cracks that start and stop, thick in places and hair thin in others"""
    a = spec(4.2, 1, 22, seed=seed) + spec(2.4, 12, 90, seed=seed + 7) * .025; m = spec(3, 1, 10, seed=seed + 1); g = np.hypot(np.roll(a, -1, 1) - a, np.roll(a, -1, 0) - a) * N / 60 + .15; return np.clip(1 - np.abs(a) / g / (w * (1 + np.clip(m, 0, 2) * 2.2)), 0, 1) * ss(m, keep - .5, keep + .2)
@layer('rock')
def _():
    w = spec(3, 2, 20, seed=40) * .013; a, ea, ia = chips(22, 41, .8, 1.); b, eb, ib = chips(130, 42, .9, 1.1); c, ec, ic = chips(700, 46, 1., 1.2); a, b = warp(a, w, w[::-1]), warp(b, w, w); sh = np.random.default_rng(47).random(900); g = spec(1.5, 6, 220, seed=43); g2 = spec(2.4, 2, 24, seed=44); fi = fissure(48, .022, .5); pit = ss(spec(1.2, 40, 120, seed=49), 1.5, 2.4)
    gr = norm(spec(2.1, 4, 160, seed=43)); h = np.clip(norm(a) * .58 + norm(b) * .24 + norm(c) * .05 + norm(g2) * .1 + (gr - .5) * .16 - fi * .3 - pit * .06, 0, 1); lich = ss(spec(2, 3, 90, seed=45), 1.2, 1.9); da, db = (1 - ss(ea, 0, .09)) * .5, 1 - ss(eb, 0, .10)
    return h, np.clip(.50 + (sh[ia] - .5) * .24 + (sh[ib % 900] - .5) * .17 + (norm(a) - .5) * .2 + (norm(b) - .5) * .12 + (gr - .5) * .3 - da * .1 - db * .09 - fi * .26 - pit * .08 + lich * .14, 0, 1)
@layer('masonry')
def _():
    k = 6; r = np.random.default_rng(46); wx = spec(2.4, 2, 30, seed=47) * .006; wy = spec(2.4, 2, 30, seed=48) * .006; Y = (yy + wy) % 1; X = (xx + wx) % 1
    row = np.floor(Y * k).astype(int) % k; fy = Y * k % 1; h = np.zeros((N, N)); t = np.zeros((N, N))
    for j in range(k):
        cuts = np.sort((np.arange(4) + .5 * (j % 2) + r.uniform(-.2, .2, 4)) / 4 % 1); m = row == j; x = X[m]; c = np.searchsorted(cuts, x) % 4; a = cuts[c - 1]; b = cuts[c]
        w = (b - a) % 1; p = ((x - a) % 1) / w; ex = np.minimum(p, 1 - p) * w; ey = np.minimum(fy[m], 1 - fy[m]) / k; e = np.minimum(ex, ey) 
        sh = r.random(4); tilt = r.normal(size=(4, 2)) * .16; h[m] = ss(e, .004, .022) * (.68 + sh[c] * .2 + (p - .5) * tilt[c, 0] + (fy[m] - .5) * tilt[c, 1]); t[m] = sh[c]
    g = spec(1.5, 5, 200, seed=49); g2 = spec(2.2, 2, 40, seed=50); chip = ss(g2, 1.2, 2.2); gap = ss(h, .1, .5)
    return np.clip(h + (norm(g) - .5) * .22 - chip * .16 * gap, 0, 1), np.clip(.3 + gap * .1 + (t * .28 + (norm(g) - .5) * .28 + (norm(g2) - .5) * .16) * (gap * .8 + .2) + gap * .02, 0, 1)
@layer('cobble')
def _():
    d1, d2, i, o = cells(64, 51, .75); w = spec(3, 2, 14, seed=52) * .009; e = warp(d2 - d1, w, np.roll(w, 90, 0)); r = np.random.default_rng(53); t = r.random(200)[i]
    dome = ss(e, .004, .05); g = spec(1.4, 5, 200, seed=54); g2 = spec(2.4, 2, 24, seed=55); h = dome * (.7 + t * .16) + (norm(g) - .5) * .16 
    return np.clip(h, 0, 1), np.clip(.24 + dome * .24 + (t - .5) * .24 * dome + (norm(g) - .5) * .24 + (norm(g2) - .5) * .1, 0, 1)
@layer('shingle')
def _():
    k = 7; m = 8; r = np.random.default_rng(56); w = spec(2.2, 3, 60, seed=57) * .004; Y = (yy + w) % 1; row = np.floor(Y * k).astype(int) % k; fy = Y * k % 1
    X = (xx + (row % 2) * .5 / m + r.uniform(-.02, .02, k)[row]) % 1; col = np.floor(X * m).astype(int) % m; fx = X * m % 1; sh = r.random((k, m))[row, col]; drop = r.random((k, m))[row, col] * .16
    ring, fib = grain(58, 20, 0); fib = fib.T; low = ss(1 - fy - .02 - drop * .5, 0, .03); side = ss(np.minimum(fx, 1 - fx), .01, .05); h = (.25 + fy * .55) * low * side + (norm(fib) - .5) * .16 
    return np.clip(h + .1, 0, 1), np.clip((.3 + sh * .3 + (norm(fib) - .5) * .28) * (.45 + .55 * side * low) * (.62 + .5 * fy), 0, 1)
@layer('thatch')
def _():
    f = spec(2.6, 2, 10, seed=59) * .01; a = warp(spec(.8, 14, 220, ax=.09, ay=1.8, seed=60), f, 0); b = warp(spec(.9, 6, 90, ax=.12, ay=1.8, seed=61), f, 0); k = 4; step = (yy * k + spec(1.6, 4, 90, ax=.1, ay=1, seed=62) * .06) % 1
    h = norm(a) * .4 + norm(b) * .3 + step * .3; return np.clip(h, 0, 1), np.clip(.3 + (norm(a) - .5) * .5 + (norm(b) - .5) * .3 + ss(step, 0, .4) * .22, 0, 1)
def blades(n, seed, ln=(.03, .07), wd=.004, curl=.6, ang=None):
    """leaves of grass laid over each other, later ones on top"""
    r = np.random.default_rng(seed); h = np.zeros((N, N)); t = np.full((N, N), .15)
    for k in range(n):
        x, y = r.random(2); a = r.random() * 6.283 if ang is None else ang + r.normal() * .5; l = r.uniform(*ln); c = r.normal() * curl; w = wd * r.uniform(.6, 1.3); s = r.random(); lvl = k / n; m = int(l * N * 1.2) + 2
        for q in range(m):
            f = q / m; aa = a + c * f; x += np.cos(aa) * l / m; y += np.sin(aa) * l / m; ww = w * (1 - f) ** .6 * N; rr = max(1, int(ww)); cx, cy = int(x * N), int(y * N)
            for oy in range(-rr, rr + 1):
                for ox in range(-rr, rr + 1):
                    dd = (ox * ox + oy * oy) / (ww * ww + .3)
                    if dd < 1: h[(cy + oy) % N, (cx + ox) % N] = .25 + lvl * .5 + f * .2 - dd * .1; t[(cy + oy) % N, (cx + ox) % N] = .22 + lvl * .22 + f * .2 + s * .16 - dd * .1
    return h, t
@layer('moss')
def _():
    d1, d2, i, _ = cells(500, 63, 1.); big = spec(2.2, 2, 26, seed=64); f = spec(.8, 20, 230, seed=65); r = np.random.default_rng(66).random(900)[i]; dome = 1 - np.clip(d1 / .03, 0, 1) ** 2
    h = dome * .4 + norm(big) * .35 + norm(f) * .25; return h, np.clip(.22 + dome * .26 + (norm(big) - .5) * .3 + (norm(f) - .5) * .34 + r * .14, 0, 1)
@layer('leaf')
def _():
    a = np.abs(((xx * 4) % 1) - .5); v = np.abs(((yy * 22 + a * 9) % 1) - .5) * 2; mid = ss(a, 0, .05); g = spec(1.6, 5, 120, seed=67)
    return np.clip(.4 + mid * .3 + v * .2, 0, 1), np.clip(.5 + v * .1 - (1 - mid) * .1 + (norm(g) - .5) * .3, 0, 1)
@layer('grass')
def _():
    h, t = blades(5200, 68); g = spec(2.2, 2, 14, seed=69); return blur(h, .5), np.clip(blur(t, .5) + (norm(g) - .5) * .14 + .06, 0, 1)
@layer('dirt')
def _():
    a = spec(2.0, 2, 200, seed=70); d1, d2, i, _ = cells(300, 71, 1.); r = np.random.default_rng(72); s = r.random(400)[i]; pr = .004 + s ** 4 * .03; peb = np.where(s > .55, np.clip(1 - (d1 / pr) ** 2, 0, 1), 0) ** .5; fine = spec(.8, 40, 230, seed=73)
    h = norm(a) * .5 + peb * .34 + norm(fine) * .16; return np.clip(h, 0, 1), np.clip(.46 + (norm(a) - .5) * .36 + peb * (r.random(400)[i] * .4 - .04) + (norm(fine) - .5) * .16, 0, 1)
@layer('snow')
def _():
    a = spec(2.8, 1, 26, seed=74); f = spec(.6, 60, 230, seed=75); sp = ss(f, 2.4, 3.4); return np.clip(norm(a) * .8 + norm(f) * .2, 0, 1), np.clip(.5 + (norm(a) - .5) * .16 + (norm(f) - .5) * .06 + sp * .2, 0, 1)
@layer('sand')
def _():
    w = spec(2.6, 1, 8, seed=76) * .03; rip = np.sin((yy * 13 + warp(spec(2.6, 1, 8, seed=77), 0, 0) * .35) * np.pi * 2) * .5 + .5; f = spec(.7, 40, 230, seed=78); return np.clip(rip * .5 + norm(f) * .3 + .1, 0, 1), np.clip(.44 + rip * .12 + (norm(f) - .5) * .28, 0, 1)
@layer('paper')
def _():
    a = spec(1.8, 2, 90, seed=79); fib = scratches(500, 80, .05); st = ss(spec(2.6, 1, 12, seed=81), .4, 2); return np.clip(norm(a) * .4 + fib * .3 + .2, 0, 1), np.clip(.54 + (norm(a) - .5) * .12 + fib * .1 - st * .1, 0, 1)
@layer('scales')
def _():
    k, m = 15, 11; row = np.floor(yy * k).astype(int); h = np.zeros((N, N)); t = np.zeros((N, N)); r = np.random.default_rng(82); sh = r.random((k, m))
    k2 = 14; best = np.zeros((N, N))
    for j in range(-1, k2 + 1):
        for c in range(-1, m + 1):
            cx = (c + .5 * (j % 2) + .5) / m; cy = (j + .5) / k2; dx = (xx - cx) * m; dy = (yy - cy) * k2; d = np.sqrt((dx * 1.05) ** 2 + (dy * .72 + .1) ** 2); q = np.clip(1 - (d / .62) ** 3, 0, 1) * (.62 + dy * .4 + .2); z = q > best; best = np.where(z, q, best); t = np.where(z, sh[j % k, c % m], t)
    g = spec(1.4, 6, 180, seed=83); return np.clip(norm(best) * .84 + norm(g) * .16, 0, 1), np.clip(.24 + norm(best) * .3 + t * .14 + (norm(g) - .5) * .2, 0, 1)
@layer('shell')
def _():
    d1, d2, i, _ = cells(16, 84, .5); w = spec(2.3, 2, 30, seed=85) * .008; e = warp(d2 - d1, w, w); r1 = np.sin(warp(d1, w, w) * 150) * .5 + .5; dome = ss(e, .0, .05); g = spec(1.5, 5, 160, seed=86); return np.clip(dome * .6 + r1 * .18 * dome + norm(g) * .2, 0, 1), np.clip(.2 + dome * .28 + r1 * .14 * dome + (norm(g) - .5) * .26, 0, 1)
@layer('feather')
def _():
    k = 8; fx = xx * k % 1; a = np.abs(fx - .5); barb = np.sin((yy * 70 + a * 26 + spec(2, 3, 40, seed=87) * .5) * np.pi * 2) * .5 + .5; q = ss(a, .0, .04); f = spec(1.2, 5, 150, ax=1.6, ay=.3, seed=88); split = ss(spec(1.8, 4, 90, ax=1, ay=3, seed=89), 1.6, 2.2); e = ss(.5 - a, 0, .06)
    return np.clip((.3 + barb * .25 + (1 - q) * .4 + norm(f) * .12) * (.5 + e * .5), 0, 1), np.clip((.4 + barb * .1 + (norm(f) - .5) * .28 + (1 - q) * .2) * (.55 + e * .5) - split * .1, 0, 1)
@layer('rope')
def _():
    k = 5; p = (xx * k + yy * 6) % 1; st = np.sin(p * np.pi) ** .7; fib = spec(.9, 20, 220, ax=1.4, ay=.3, seed=90); p2 = np.sin((xx * k * 4 - yy * 24) * np.pi * 2) * .5 + .5; return np.clip(st * .75 + p2 * .12 + norm(fib) * .12, 0, 1), np.clip(.2 + st * .32 + p2 * .08 + (norm(fib) - .5) * .26, 0, 1)
@layer('glaze')
def _():
    a = spec(2.8, 1, 10, seed=91); cr = 1 - np.exp(-(np.abs(spec(2, 4, 90, seed=92)) / .02) ** 1.2); return np.clip(.5 + (norm(a) - .5) * .12, 0, 1), np.clip(.52 + (norm(a) - .5) * .14 - (1 - cr) * .06, 0, 1)
@layer('brick')
def _():
    k = 9; m = 4; r = np.random.default_rng(93); w = spec(2.2, 3, 60, seed=94) * .0035; Y = (yy + w) % 1; X = (xx + w[::-1]) % 1; row = np.floor(Y * k).astype(int) % k; fy = Y * k % 1; X = (X + (row % 2) * .5 / m) % 1; col = np.floor(X * m).astype(int) % m; fx = X * m % 1
    e = np.minimum(np.minimum(fx, 1 - fx) / m, np.minimum(fy, 1 - fy) / k); b = ss(e, .004, .013); sh = r.random((k, m))[row, col]; g = spec(1.4, 6, 200, seed=95); h = b * (.72 + sh * .16) + (norm(g) - .5) * .2; return np.clip(h, 0, 1), np.clip(np.where(b > .5, .36 + sh * .26, .5) + (norm(g) - .5) * .3 - (1 - b) * .08, 0, 1)
@layer('quilt')
def _():
    k = 7; u = (xx + yy) * k; v = (xx - yy) * k; a = np.abs(np.sin(u * np.pi)); b = np.abs(np.sin(v * np.pi)); puff = np.sqrt(np.minimum(a, b)); w = np.sin(xx * N * .8) * np.sin(yy * N * .8); return np.clip(puff * .88 + w * .05, 0, 1), np.clip(.3 + puff * .26 + w * .04 + (norm(spec(1.8, 4, 90, seed=96)) - .5) * .2, 0, 1)
@layer('strata')
def _():  # beds of stone laid down one on another: thick and thin, each broken into blocks of its own, with ledges that have crumbled
    w = spec(3, 1, 7, ax=.5, seed=97) * .03 + spec(2.4, 6, 60, seed=96) * .0035; r = np.random.default_rng(98); th = np.array([.17, .06, .13, .045, .2, .08, .115, .05, .15]); ed = np.concatenate([[0], np.cumsum(th / th.sum())]); y = (yy + w) % 1; bd = np.clip(np.searchsorted(ed, y, side='right') - 1, 0, len(th) - 1); lo, hi = ed[bd], ed[bd + 1]; fr = (y - lo) / (hi - lo); T = (hi - lo)
    sh = r.random(len(th)); out = r.random(len(th)); h = np.zeros((N, N)); tone_ = np.zeros((N, N)); jx = spec(2.6, 3, 40, ax=2.5, ay=.6, seed=95) * .012; vis = spec(2.6, 2, 14, seed=94)
    for k in range(len(th)):
        m = bd == k; n = max(3, int(round(.75 / th[k] * .22))) + int(r.integers(0, 3)); c = np.sort((np.arange(n) + r.random(n) * .85) / n); X = (xx + jx) % 1; i = np.searchsorted(c, X) % n; d = np.minimum(np.abs(X - c[i]), np.minimum(np.abs(X - c[i - 1]), 1 - np.abs(X - c[i - 1]))); bl = r.random(n); ti = r.normal(size=n) * .5; j = ss(d, 0, .0045 + .006 * np.clip(vis, 0, 1.5)); h[m] = (out[k] * .3 + bl[i] * .22 + ti[i] * (fr - .5) * .12 - (1 - j) * (.3 + .2 * np.clip(vis, -1, 1)))[m]; tone_[m] = ((sh[k] - .5) * .2 + (bl[i] - .5) * .1 - (1 - j) * .16)[m]
    g = spec(2.1, 4, 150, ax=1.5, ay=.45, seed=99); g2 = spec(2.2, 5, 60, ax=.45, ay=2., seed=93); a, ea, ia = chips(180, 92, 1.1, 1., .7, 1.); cs = r.random(400); crumb = np.clip(norm(a) * .03 / T, 0, .5); led = ss(fr, 0, .05 + crumb) * ss(1 - fr, 0, .03 + crumb * .5); fi = fissure(90, .016, .6)
    H = np.clip(norm(h) * .40 + led * .24 + norm(a) * .26 + (norm(g) - .5) * .16 + (norm(g2) - .5) * .06 - fi * .2 + .04, 0, 1); return H, np.clip(.38 + tone_ + led * .12 + (norm(a) - .5) * .16 + (cs[ia % 400] - .5) * .15 + (norm(g) - .5) * .26 + (norm(g2) - .5) * .14 - fi * .22, 0, 1)
@layer('tile')
def _():  # curved clay roof tiles, laid like fish scales in rows
    k = 6; m = 7; r = np.random.default_rng(101); row = np.floor(yy * k).astype(int); fy = yy * k % 1; X = xx % 1; col = np.floor(X * m).astype(int) % m; fx = X * m % 1; sh = r.random((k, m))[row, col]; arch = np.sqrt(np.clip(1 - ((fx - .5) / .5) ** 2, 0, 1)); g = spec(1.6, 5, 180, seed=102); lip = ss(fy, 0, .06); h = (arch * .55 + .1) * (.6 + (1 - fy) * .4) * lip + norm(g) * .1
    return np.clip(h, 0, 1), np.clip((.34 + sh * .2 + (norm(g) - .5) * .26) * (.5 + arch * .5) * (.6 + .4 * lip) + .08, 0, 1)
@layer('needles')
def _():
    h, t = blades(4200, 103, (.02, .05), .0022, .2, None); g = spec(2.2, 2, 20, seed=104); return blur(h, .4), np.clip(blur(t, .4) * 1.05 + (norm(g) - .5) * .16, 0, 1)
@layer('bedrock')
def _():  # the floor of the mine: slabs that split along their own lines, picked and trodden, with grit lying in the splits
    w = spec(3, 2, 18, seed=110) * .010; a, ea, ia = chips(30, 111, .55, 1.15); b, eb, ib = chips(150, 112, .8, 1.1); c, ec, ic = chips(900, 113, 1., 1.2); a, ea, ia_ = warp(a, w, w[::-1]), warp(ea, w, w[::-1]), ia[((yy + w[::-1]) * N).round().astype(int) % N, ((xx + w) * N).round().astype(int) % N]; r = np.random.default_rng(114); lv = r.random(200)[ia_]; sb = r.random(400)[ib]
    vis = norm(spec(2.6, 2, 12, seed=115)); wide = .03 + .16 * vis ** 2; gap = 1 - ss(ea, wide * .25, wide); d1, d2, pi_, _o = cells(1500, 116, 1.); peb = ss(d2 - d1, .001, .013) * (.45 + .55 * r.random(3000)[pi_]); split = (1 - ss(eb, 0, .05)) * ss(spec(2.6, 2, 14, seed=117), -.2, .9)
    g = norm(spec(1.7, 6, 220, seed=118)); g2 = norm(spec(2.4, 3, 40, seed=119)); fi = fissure(120, .018, .5); pk = np.zeros((N, N))
    for _k in range(70): x, y, an, l = r.random(), r.random(), r.normal() * .5 + .7, r.uniform(.02, .05); dx = (xx - x + .5) % 1 - .5; dy = (yy - y + .5) % 1 - .5; u = dx * np.cos(an) + dy * np.sin(an); v = -dx * np.sin(an) + dy * np.cos(an); pk = np.maximum(pk, np.clip(1 - np.abs(v) / .0032, 0, 1) * np.clip(1 - np.abs(u) / l, 0, 1) ** .4)
    face = .46 + lv * .24 + (norm(a) - .5) * .22 + (norm(b) - .5) * .14 + (norm(c) - .5) * .05 - split * .12 - fi * .2 - pk * .10 * (1 - gap); h = face * (1 - gap) + (.16 + peb * .2) * gap + (g - .5) * .10
    return np.clip(h, 0, 1), np.clip(.50 + (1 - gap) * ((lv - .5) * .20 + (sb - .5) * .13 + (norm(a) - .5) * .14 - split * .13) + gap * (peb * .26 - .24) + (g - .5) * .24 + (g2 - .5) * .12 - fi * .2 + pk * .12 * (1 - gap), 0, 1)
NAMES = list(L)
if __name__ == '__main__':
    out = os.path.join(os.path.dirname(__file__), '..', 'assets'); os.makedirs(out, exist_ok=True)
    R = [L[n]() for n in NAMES]
    at = np.zeros((N * len(NAMES), N * 2), np.uint8)
    for k, (h, t) in enumerate(R): at[k * N:(k + 1) * N, :N] = np.clip(h, 0, 1) * 255; at[k * N:(k + 1) * N, N:] = np.clip(t, 0, 1) * 255
    # two sheets keep each picture under the 16383 px limit and phones' decode limits
    half = (len(NAMES) + 1) // 2
    for s, part in enumerate((at[:half * N], at[half * N:])): I = Image.fromarray(part); I.save(f'{out}/mat{s}.webp', quality=62, method=6); I.resize((I.width // 2, I.height // 2), Image.BOX).save(f'{out}/mat{s}s.webp', quality=66, method=6)
    print(len(NAMES), NAMES, [round(t.mean(), 2) for _, t in R], [os.path.getsize(f'{out}/mat{s}.webp') // 1024 for s in (0, 1)], 'KB')
    if len(sys.argv) > 1:
        c = 9; ims = []
        for h, t in R:
            gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 4; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 4; nz = 1 / np.sqrt(gx ** 2 + gy ** 2 + 1); l = np.clip((-gx * -.5 + -gy * -.6 + .62) * nz, 0, 1.4); ims.append(np.clip(t * l * 255 * 1.1, 0, 255).astype(np.uint8)[::2, ::2])
        while len(ims) % c: ims.append(np.zeros((256, 256), np.uint8))
        Image.fromarray(np.vstack([np.hstack(ims[i:i + c]) for i in range(0, len(ims), c)])).save(sys.argv[1], quality=85)
