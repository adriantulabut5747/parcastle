"""The sprite sheet for smoke, sparks, leaves, ink and the rest: 8 by 4 cells of 128 pixels, all arithmetic. Writes assets/puff.webp"""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
N = 256; r = np.random.default_rng(4); y, x = np.mgrid[0:N, 0:N] / (N - 1) * 2 - 1; R = np.hypot(x, y); A = np.arctan2(x, -y)
def nz(f, s, o=4):
    q = np.random.default_rng(s); out = 0
    for k in range(o): n = max(2, int(f * 2 ** k)); g = q.random((n + 3, n + 3)); out = out + map_coordinates(g, [(y + 1) / 2 * n + 1, (x + 1) / 2 * n + 1], order=3) * .5 ** k
    return (out - out.min()) / (np.ptp(out))
def warp(im, amt, f, s): a, b = nz(f, s) - .5, nz(f, s + 1) - .5; i, j = np.mgrid[0:N, 0:N].astype(float); return map_coordinates(im, [i + a * amt * N, j + b * amt * N], order=1, mode='constant')
st = lambda a, b, v: np.clip((v - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((v - a) / (b - a), 0, 1))
def poly(pts, soft=1.5):
    from PIL import ImageDraw
    im = Image.new('L', (N * 2, N * 2)); ImageDraw.Draw(im).polygon([((a + 1) * N, (b + 1) * N) for a, b in pts], fill=255); return gaussian_filter(np.asarray(im.resize((N, N), Image.LANCZOS)) / 255., soft)
def lit(a, k=8): g = gaussian_filter(a, k); gy, gx = np.gradient(g); return np.clip(.72 + (gx + gy) * k * 3.2, .3, 1.25)
cells = []
def cell(a, c=None): 
    a = np.clip(a * st(1., .9, np.maximum(abs(x), abs(y))), 0, 1); c = np.ones((N, N)) if c is None else c; c = np.dstack([c] * 3) if c.ndim == 2 else c; cells.append(np.dstack([np.clip(c * .8, 0, 1), a]))
for s in range(4): # smoke, four shapes
    b = np.zeros((N, N)); q = np.random.default_rng(s + 20)
    for i in range(11): a = q.random() * 6.28; d = q.random() ** .6 * .42; k = q.uniform(.34, .52); b = np.maximum(b, st(k, k * .1, np.hypot(x - np.cos(a) * d, y - np.sin(a) * d)))
    n = nz(5, s + 30, 5); b = warp(b, .055, 5, s); b2 = st(.05, .95, b * (.55 + .75 * n)); cell(gaussian_filter(b2, 4) * .95, np.clip(.8 + .22 * (lit(b2 * (.6 + n * .6), 9) - .72) / .4 + .3 * (n - .5), .55, 1.25))
cell(st(.10, .0, abs(x) * (1 + 0 * y) + .02 * abs(y)) * st(.98, .1, abs(y)) + st(.03, 0, abs(x)) * st(.9, .2, abs(y)))  # 4 spark
cell(np.exp(-R * R * 5.5) * st(1, .7, R))  # 5 glow
s_ = np.exp(-(np.abs(x) * np.abs(y)) * 260) * st(.95, .05, R) + np.exp(-R * R * 26); xx, yy = (x + y) / 1.414, (x - y) / 1.414; cell(np.clip(s_ + .7 * np.exp(-(np.abs(xx) * np.abs(yy)) * 420) * st(.6, .0, R), 0, 1))  # 6 star
for s in range(2): # 7 8 flame
    w = .42 * np.sqrt(np.clip((1 - (y + 1) / 2 * -1 - .0), 0, 1)); yy = (1 - y) / 2; prof = .5 * np.sin(np.clip(yy * .92 + .06, 0, 1) * np.pi) ** .8 * (1 - yy * .45); f = st(prof, prof * .35, np.abs(x + .14 * np.sin(yy * 5 + s * 2) * yy)); f = warp(f, .07, 4, 40 + s); cell(gaussian_filter(f, 2.2), np.dstack([np.ones((N, N)) * 1.25, .75 + .5 * st(.25, .9, f), .35 + .8 * st(.6, 1, f)]))
cell(st(.0, -.05, R * 1.0 - .30 * (1 + .55 * np.clip(-y, 0, 1) * 0) - np.where(y < 0, -.0, 0)) * 1. if 0 else gaussian_filter(poly([(np.sin(t) * .34 * (1 - .0 * t), .28 - np.cos(t) * .34) for t in np.linspace(1.1, 5.18, 30)] + [(0, -.72)]), 1.5), .75 + .5 * st(.2, 0, np.hypot(x + .1, y - .2)))  # 9 drop
def caps(ax, ay, bx, by, ra, rb):  # how far from a rod that thins from ra to rb
    dx, dy = bx - ax, by - ay; t = np.clip(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy + 1e-9), 0, 1); return np.hypot(x - ax - dx * t, y - ay - dy * t) - (ra + (rb - ra) * t)
def smin(a, b, k=.12): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
q = np.random.default_rng(9); d = np.hypot(x / 1.35, (y - .62) / .34) * .34 - .16  # 10 splash: a crown of water, jets that round off into drops
for i in range(9):
    a = (i - 4) / 4 * 1.05 + q.uniform(-.08, .08); H = q.uniform(.55, 1.12) * (1 - .22 * abs(a)); x0, x1 = a * .42, a * .42 + np.sin(a) * H * .75; y0, y1 = .55 + .05 * np.cos(a * 2), .55 - H * np.cos(a * .7); mx, my = (x0 + x1) / 2 - .05 * np.sign(a), (y0 + y1) / 2; d = smin(d, caps(x0, y0, mx, my, .085, .045), .09); d = smin(d, caps(mx, my, x1, y1, .045, .02), .05); d = smin(d, np.hypot(x - x1, y - y1) - q.uniform(.035, .06), .05)
    if i % 2: d = np.minimum(d, np.hypot(x - x1 * 1.12, y - max(-.93, y1 - .14)) - q.uniform(.018, .034))
b = st(.012, -.02, d); cell(b * (.62 + .38 * st(-.10, -.0, d)), .78 + .32 * st(-.10, -.0, d) + .2 * st(.4, -.6, y))
q = np.random.default_rng(12); d = np.hypot(x, y) - .36  # 11 splat: a thrown drop, with round lobes and a few that flew further
for i in range(11):
    a = i / 11 * 6.283 + q.uniform(-.2, .2); H = q.uniform(.42, .8); g = q.uniform(.05, .12); ex, ey = np.cos(a) * H, np.sin(a) * H; d = smin(d, caps(0, 0, ex, ey, .16, g * .55), .13); d = smin(d, np.hypot(x - ex, y - ey) - g, .06)
    if i % 2 == 0: d = np.minimum(d, np.hypot(x - ex * 1.18 - q.uniform(-.05, .05), y - ey * 1.18) - q.uniform(.02, .045))
b = st(.01, -.015, warp(d + 1, .03, 5, 61) - 1); cell(b, .72 + .5 * st(.13, .02, np.hypot(x + .16, (y + .18) * 1.6)) + .25 * st(-.06, .0, d))
f = warp(st(.30, .0, np.abs(x - .25 * np.sin(y * 3.2)) / (.4 + .6 * st(1, -.6, y))) * st(1, .5, abs(y)), .2, 4, 70); cell(gaussian_filter(f, 3))  # 12 wisp
def leaf(pts, vein=True): p = poly(pts); return p, (.75 + .3 * (x + .2) + (.22 * np.exp(-(x / .02) ** 2) if vein else 0) + .1 * np.sin((np.abs(x) * 1.2 + y) * 26))
t = np.linspace(0, np.pi, 24); cell(*leaf([(np.sin(a) ** .9 * .36, -np.cos(a) * .82) for a in t] + [(-np.sin(a) ** .9 * .36, np.cos(a) * .82) for a in t]))  # 13 leaf
o = []; [o.append((np.sin(a) * rr * .88, -np.cos(a) * rr * .88)) for a, rr in zip(np.linspace(-2.6, 2.6, 23), np.tile([.42, 1.0, .62, .9], 6)[:23])]; cell(*leaf(o + [(.03, .75), (-.03, .75)]))  # 14 maple
p = poly([(np.sin(a) ** .8 * .23, -np.cos(a) * .85) for a in t] + [(-np.sin(a) ** .8 * .23, np.cos(a) * .85) for a in t]) * (1 - .9 * (np.sin((np.abs(x) * 1.7 - y) * 21 + 3) > .93)); cell(np.maximum(p, np.exp(-(x / .018) ** 2) * st(.98, .9, y) * (y > -.6)), .8 + .3 * np.exp(-(x / .03) ** 2) + .12 * np.sin((np.abs(x) * 1.6 - y) * 40))  # 15 feather
b = np.zeros((N, N)) # 16 snow
for k in range(6): a = k * np.pi / 3; u = x * np.cos(a) + y * np.sin(a); v = -x * np.sin(a) + y * np.cos(a); b = np.maximum(b, np.exp(-(v / .035) ** 2) * (u > 0) * (u < .75)); [b.__setitem__(slice(None), np.maximum(b, np.exp(-((v - s * (u - d) * .9) / .03) ** 2) * (u > d) * (u < d + .2))) for d in (.28, .48) for s in (1, -1)]
cell(gaussian_filter(b, 2) * .9 + .35 * np.exp(-R * R * 5))
cell(*leaf([(np.sin(a) ** .7 * .5 * (1 - .2 * np.cos(a)), -np.cos(a) * .62 + (.16 if a < .12 else 0)) for a in t] + [(-np.sin(a) ** .7 * .5 * (1 + .2 * np.cos(a)), np.cos(a) * .62) for a in t], False))  # 17 petal
c = st(.62, .59, R); cell(c, np.dstack([np.ones((N, N)) * 1.2, .95 + 0 * x, .45 + 0 * x]) * (np.where(R > .5, 1.05, .82) + .25 * st(.5, -.5, x + y) + .28 * (np.abs(x) + np.abs(y) < .24))[..., None])  # 18 coin
for s, k in ((19, 6), (20, 4)): q = np.random.default_rng(s); a = np.sort(q.random(k) * 6.28); P = [(np.cos(u) * q.uniform(.45, .8) * (1 if s == 19 else .35), np.sin(u) * q.uniform(.45, .8)) for u in a]; p = poly(P if s == 19 else [(-.16, -.8), (.12, -.62), (.2, .5), (.05, .82), (-.2, .4)]); cell(p, .62 + .5 * st(.5, -.6, x + y * .7) + .15 * nz(12, s))  # 19 stone 20 splinter
p = poly([(-.5, -.62), (.46, -.7), (.56, .5), (-.4, .66)]); cell(p, 1.05 - .5 * ((np.sin(y * 34) > .3) & (np.abs(x) < .34) & (np.abs(y) < .45)))  # 21 paper
cell(np.exp(-((R - .78) / .045) ** 2) + .25 * np.exp(-((R - .7) / .12) ** 2))  # 22 ring
b = np.exp(-(x / .11) ** 4) * st(.62, .55, abs(y)) + np.exp(-(y / .11) ** 4) * st(.62, .55, abs(x)); cell(np.clip(b, 0, 1) + .3 * np.exp(-R * R * 4))  # 23 heal
b = np.zeros((N, N)); q = np.random.default_rng(31) # 24 burst of lightning
for i in range(9): a = i * .7 + q.random() * .4; px = py = 0.; pts = [(0, 0)]; [pts.append((pts[-1][0] + np.cos(a + q.normal() * .7) * .15, pts[-1][1] + np.sin(a + q.normal() * .7) * .15)) for _ in range(6)]; [b.__iadd__(sum(np.exp(-(((x - (u[0] + (v[0] - u[0]) * w)) ** 2 + (y - (u[1] + (v[1] - u[1]) * w)) ** 2) / .0007)) for w in np.linspace(0, 1, 6))) for u, v in zip(pts, pts[1:])]
cell(np.clip(b, 0, 1) + .5 * np.exp(-R * R * 12))
cell(np.exp(-(x / .05) ** 2) * st(1, -.8, y) * st(-1, -.4, y) * .9)  # 25 rain
P = [(-.95, -.1), (-.6, -.34), (-.25, -.12), (-.1, -.2), (0, -.34), (.1, -.2), (.25, -.12), (.6, -.34), (.95, -.1), (.62, -.02), (.4, .08), (.16, .1), (.08, .36), (-.08, .36), (-.16, .1), (-.4, .08), (-.62, -.02)]; cell(poly(P))  # 26 bird
cell(np.exp(-R * R * 60) + .4 * np.exp(-R * R * 9))  # 27 ember
cell(st(.8, .76, R) * (.18 + .8 * st(.5, .78, R)) + np.exp(-((x + .3) ** 2 + (y + .34) ** 2) * 60))  # 28 bubble
b = st(.0, .25, .92 - R) * st(.52, .84, R) * st(-.35, .5, -y + .15 * x); cell(gaussian_filter(b * (.75 + .5 * nz(14, 55)), 1.5))  # 29 slash
f = poly([(-.4, -.7), (.3, -.62), (.5, .1), (.2, .7), (-.1, .3), (-.42, .6)]); cell(warp(f, .08, 4, 88), .7 + .35 * nz(6, 77))  # 30 rag
cell(poly([(-.13, -.8), (.13, -.8), (.08, .3), (-.08, .3)]) + st(.14, .1, np.hypot(x, y - .62)))  # 31 mark
W = np.zeros((4 * 128, 8 * 128, 4))
for i, c in enumerate(cells): im = np.asarray(Image.fromarray((np.clip(c, 0, 1) * 255).astype(np.uint8), 'RGBA').resize((128, 128), Image.LANCZOS)) / 255.; W[i // 8 * 128:i // 8 * 128 + 128, i % 8 * 128:i % 8 * 128 + 128] = im
print(len(cells)); Image.fromarray((W * 255).astype(np.uint8), 'RGBA').save('../assets/puff.webp', quality=90, exact=True, method=6); Z = np.dstack([W[..., k] * W[..., 3] + .25 * (1 - W[..., 3]) for k in range(3)]); Image.fromarray((Z * 255).astype(np.uint8)).save('/tmp/p/puff.jpg')
