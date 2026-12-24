"""Beats the menu pieces out of iron, gold and paper: frames, buttons, rings, signs. python ui.py -> assets/ui/*.webp"""
import json, os, sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, distance_transform_edt as edt, zoom, map_coordinates
OUT = '../assets/ui'; os.makedirs(OUT, exist_ok=True); rng = np.random.default_rng(5)
hx = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255.
def noise(h, w, s, o=4, seed=0):
    r = np.random.default_rng(seed + 77); a = np.zeros((h, w)); k = 1.; t = 0
    for i in range(o):
        q = max(1.2, s / 2 ** i); g = r.standard_normal((int(h / q) + 4, int(w / q) + 4)); y, x = np.mgrid[0:h, 0:w] / q; a += k * map_coordinates(g, [y + 1, x + 1], order=3, mode='wrap'); t += k; k *= .55
    return a / t
def ramp(e, st):
    p = [s[0] for s in st]; c = np.array([hx(s[1]) for s in st]); return np.stack([np.interp(e, p, c[:, i]) for i in range(3)], -1)
GOLD = [(-1, '#1c0e03'), (-.5, '#5c370d'), (-.08, '#a8741f'), (.22, '#d9a742'), (.45, '#f6d883'), (.58, '#fff6d2'), (.74, '#e2b04c'), (1, '#8d5e1b')]
IRON = [(-1, '#050505'), (-.4, '#12110f'), (0, '#211e1b'), (.35, '#3a3530'), (.56, '#6e665c'), (.72, '#3b3630'), (1, '#191714')]
def norm(H, k=1.):
    gy, gx = np.gradient(H); n = np.stack([-gx * k, -gy * k, np.ones_like(H)], -1); return n / np.linalg.norm(n, axis=-1, keepdims=True)
def metal(H, st, k=1., rough=.08, seed=1):
    """metal lit from up and left, with a sky, a horizon and a floor to mirror"""
    n = norm(H, k); nz = n[..., 2]; rx, ry = 2 * nz * n[..., 0], 2 * nz * n[..., 1]; h, w = H.shape; g = noise(h, w, 5, 3, seed) * rough + noise(h, w, 40, 3, seed + 3) * rough * 1.3
    e = np.clip(-ry * .82 - rx * .42 + g + .06, -1, 1); c = ramp(e, st); ao = np.clip(1 + (H - gf(H, 5)) * .10, .45, 1.18)[..., None]; return c * ao
def over(dst, col, a):
    a = np.clip(a, 0, 1)[..., None]; A = dst[..., 3:]; o = a + A * (1 - a); dst[..., :3] = np.where(o > 1e-4, (col * a + dst[..., :3] * A * (1 - a)) / np.maximum(o, 1e-4), 0); dst[..., 3:] = o; return dst
def sd_box(h, w, m, r):
    y, x = np.mgrid[0:h, 0:w] + .5; q = np.stack([np.abs(x - w / 2) - (w / 2 - m - r), np.abs(y - h / 2) - (h / 2 - m - r)]); return np.hypot(*np.maximum(q, 0)) + np.minimum(np.maximum(q[0], q[1]), 0) - r
def notch(h, w, m, c):
    """a plate with cut corners"""
    y, x = np.mgrid[0:h, 0:w] + .5; ax, ay = np.abs(x - w / 2) - (w / 2 - m), np.abs(y - h / 2) - (h / 2 - m); return np.maximum(np.maximum(ax, ay), (ax + ay + c) / 1.4142)
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a + 1e-9), 0, 1))
def save(im, name, s=2, q=88):
    a = np.clip(im, 0, 1); P = a.copy(); P[..., :3] *= P[..., 3:]; h, w = a.shape[:2]; P = P.reshape(h // s, s, w // s, s, 4).mean((1, 3)); P[..., :3] /= np.maximum(P[..., 3:], 1e-4); I = Image.fromarray((np.clip(P, 0, 1) * 255 + .5).astype('u1'), 'RGBA'); I.save(f'{OUT}/{name}.webp', quality=q, method=6, alpha_quality=92); return I
def bead(d, r):  # a raised round wire of half-width r around the line d = 0
    return np.sqrt(np.maximum(0, r * r - d * d))
def frame(name, W=256, H=256, body=IRON, corner=26, gold=6.5, inner=True, rivets=True, plate=1., paper=False, seed=1, glow=None):
    s = 2; w, h = W * s, H * s; m = 9 * s; im = np.zeros((h, w, 4)); d = notch(h, w, m, corner * s); 
    sh = gf((d < 0).astype(float), 5 * s); sh = np.roll(sh, 3 * s, 0); over(im, np.zeros(3), sh * .62)
    B = np.minimum(0, d) * -1; Hb = np.minimum(B, 8 * s) * .5 + noise(h, w, 34, 3, seed) * 1.0 * plate + (np.abs(noise(h, w, 13, 1, seed + 9)) - np.abs(noise(h, w, 6, 1, seed + 19)) * .4) * -.75 * plate; c = metal(Hb, body, .42, .10, seed); 
    vg = sm(0, 60 * s, B)[..., None]; c = c * (1.18 - .32 * vg) + np.array([.018, .013, .007]) * (1 - vg); sc = noise(h, w, 3, 2, seed + 4); c *= (1 + .07 * sc)[..., None]
    if glow is not None: c += hx(glow) * (.16 * (1 - sm(0, 34 * s, B)))[..., None]
    over(im, c, sm(1, -1, d))
    g = gold * s / 2; Hg = bead(d + g, g) * 1.15; over(im, metal(Hg, GOLD, .9, .07, seed + 5), sm(1, -1, np.abs(d + g) - g))
    if inner:
        q = 13.5 * s; e = d + q; g2 = 1.2 * s; over(im, metal(bead(e, g2) * 1.1, GOLD, .9, .06, seed + 7) * .82, sm(1, -1, np.abs(e) - g2) * .9); im[..., :3] *= (1 - .35 * np.exp(-((e - 3.2 * s) / (2.4 * s)) ** 2))[..., None]
    if rivets:
        y, x = np.mgrid[0:h, 0:w] + .5; o = 25 * s
        for cy in (o, h - o):
            for cx in (o, w - o): r = np.hypot(x - cx, y - cy); R = 4.6 * s; over(im, np.zeros(3), np.exp(-((r / (R * 1.35)) ** 4)) * .6); over(im, metal(np.sqrt(np.maximum(0, R * R - r * r)) * 1.1, GOLD, .8, .05, seed + 8), sm(1, -1, r - R)); over(im, np.array([.1, .05, .01]), sm(.8, -.8, np.maximum(np.abs((x - cx) * .8 + (y - cy) * .6) - R * .75, np.abs((x - cx) * .6 - (y - cy) * .8) - .7 * s)) * .8)
    return save(im, name)
def paper():
    s = 2; W = H = 300; w, h = W * s, H * s; im = np.zeros((h, w, 4)); d = sd_box(h, w, 11 * s, 4 * s); d = d + noise(h, w, 16, 4, 3) * 3.4 * s + noise(h, w, 60, 2, 4) * 2.4 * s
    sh = np.roll(gf((d < 0).astype(float), 5 * s), 4 * s, 0); over(im, np.zeros(3), sh * .6); fib = noise(h, w, 4, 3, 8) * .5 + noise(h, w, 90, 3, 9); Hp = noise(h, w, 34, 5, 11) * 5 + noise(h, w, 7, 3, 12) * .8; n = norm(Hp, .35); lit = 1 + (-n[..., 0] * .5 - n[..., 1] * .7) * .62
    base = hx('#d9c39a') * (1 + .07 * fib)[..., None]; B = np.maximum(0, -d); edge = np.exp(-B / (13 * s)); burn = np.exp(-B / (3 * s)); st = np.clip(noise(h, w, 70, 4, 21) - .35, 0, 1); c = base * lit[..., None]; c = c * (1 - edge * .34)[..., None] + hx('#7a4f22') * (edge * .16)[..., None]; c = c * (1 - .45 * burn)[..., None]; c = c * (1 - st * .3)[..., None] + hx('#8a6230') * (st * .10)[..., None]
    for i in range(1500): pass
    over(im, c, sm(1.2, -1.2, d)); return save(im, 'paper')
def ring(name, st, S=200, r=84, g=9., inner=2.4, notches=0):
    s = 2; w = S * s; y, x = np.mgrid[0:w, 0:w] + .5; R = np.hypot(x - w / 2, y - w / 2); a = np.arctan2(y - w / 2, x - w / 2); im = np.zeros((w, w, 4)); d = R - r * s; sh = np.roll(np.exp(-(np.maximum(0, np.abs(d) - g * s) / (6 * s)) ** 2), 3 * s, 0); over(im, np.zeros(3), sh * .55)
    H = bead(d, g * s) * .9; H = np.minimum(H, g * s * .62) + (np.where(np.abs(np.sin(a * notches / 2)) < .1, -1.6 * s, 0) * (np.abs(d) < g * s * .6) if notches else 0); H = gf(H, 1.1); over(im, metal(H, st, .75, .07, 31), sm(1, -1, np.abs(d) - g * s)); e = R - (r - g - 2) * s; over(im, metal(bead(e, inner * s), GOLD, .8, .05, 34), sm(1, -1, np.abs(e) - inner * s)); return save(im, name)
def disc(name, st, S=200, r=84, seed=41, dome=.5):
    s = 2; w = S * s; y, x = np.mgrid[0:w, 0:w] + .5; R = np.hypot(x - w / 2, y - w / 2); im = np.zeros((w, w, 4)); H = -(R / s / r) ** 2 * 20 * dome + noise(w, w, 24, 4, seed) * 2 - np.abs(noise(w, w, 9, 2, seed)) * 1.4; c = metal(H, st, .5, .08, seed) * (1.25 - .55 * np.clip(R / (r * s), 0, 1) ** 2)[..., None]; over(im, c, sm(1, -1, R - r * s)); return save(im, name)
def ribbon():
    s = 2; W, H = 520, 120; w, h = W * s, H * s; y, x = np.mgrid[0:h, 0:w] / s; im = np.zeros((h, w, 4)); u = (x - W / 2) / (W / 2)
    def cloth(mask, seed, dark):
        f = np.sin(x * .05 + noise(h, w, 120, 2, seed) * 2) * 3 + noise(h, w, 50, 4, seed) * 6; n = norm(gf(f, 2), 1.1); lit = 1 + -n[..., 0] * .5 - n[..., 1] * .6; we = 1 + .07 * np.sin(x * 3.1) * np.sin(y * 3.1); c = hx(dark) * (lit * we)[..., None]; over(im, np.zeros(3), np.roll(gf(mask, 6), 6, 0) * .55); over(im, c, mask); return
    tail = lambda sg: ((np.abs(x - (W / 2 + sg * 214)) < 44) & (np.abs(y - 70) < 26) & ((sg * (x - W / 2) - 214) < 44 - 18 * (1 - np.abs(y - 70) / 26))).astype(float)
    for q in (-1, 1): t = gf(tail(q), .8); cloth(t, 5 + q, '#17120d'); dd = edt(tail(q) > .5) / s; over(im, metal(bead(dd - 5, 1.3) * 3, GOLD, .7, .06, 3), sm(1.7, .7, np.abs(dd - 5)) * t)
    my = 54 + u * u * -5; m = gf(((np.abs(u) < .80) & (np.abs(y - my) < 33)).astype(float), .8); cloth(m, 9, '#231b13'); dd = 33 - np.abs(y - my); over(im, metal(bead(dd - 5.5, 1.7) * 3, GOLD, .7, .06, 6), sm(2.2, 1, np.abs(dd - 5.5)) * m); return save(im, 'ribbon')
def signs():
    J = json.load(open('/tmp/ui/glyphs.json')); S = J['S']; A = np.asarray(Image.open('/tmp/ui/glyphs.png').convert('L')).astype(float) / 255; h, w = A.shape; im = np.zeros((h, w, 4)); d = edt(A > .5); Hh = 9 * (1 - np.exp(-d / 5.)); Hh = gf(Hh, 1.0) + noise(h, w, 14, 3, 51) * .35; sh = np.roll(gf(A, 4), (5, 1), (0, 1)); over(im, np.zeros(3), sh * .8); over(im, np.array([.05, .03, .01]), gf(A, 1.6) * 1.6); over(im, metal(Hh, GOLD, .95, .06, 52), gf(A, .7)); I = save(im, 'signs', 2, 90)
    open('../src/signs.js', 'w').write('// written by art/ui.py\nexport const SC = %d, SR = %d, SIGNS = %s;\n' % (J['COLS'], J['rows'], json.dumps({n: i for i, n in enumerate(J['names'])}))); return I
if __name__ == '__main__':
    frame('panel'); frame('card', 220, 220, corner=12, gold=4, inner=False, rivets=False, seed=12); frame('btn', 200, 120, corner=14, gold=5, inner=False, rivets=False, seed=21, plate=.6); frame('btng', 200, 120, body=[(a, b) for a, b in [(-1, '#3a2206'), (-.4, '#7c5113'), (0, '#b98429'), (.3, '#dcae4c'), (.6, '#fbe7a6'), (1, '#a87424')]], corner=14, gold=5, inner=False, rivets=False, seed=23, plate=.45); paper(); ring('ring', GOLD); ring('ringd', IRON, notches=12); disc('disc', IRON); disc('discg', GOLD, dome=.3); ribbon(); signs()
    # one look at all of them
    fs = sorted(f for f in os.listdir(OUT) if f.endswith('.webp')); W = 1500; bg = Image.new('RGB', (W, 1250), '#5a5a4a'); x = y = 8; rh = 0
    for f in fs:
        I = Image.open(f'{OUT}/{f}').convert('RGBA'); print(f, I.size, os.path.getsize(f'{OUT}/{f}'))
        if x + I.width > W: x = 8; y += rh + 8; rh = 0
        bg.paste(I, (x, y), I); x += I.width + 8; rh = max(rh, I.height)
    bg.save('/tmp/p/ui.jpg', quality=90)
