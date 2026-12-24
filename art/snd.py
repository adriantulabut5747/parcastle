"""Our own instruments: struck things, blown things, strings, skins, throats, rooms. No recordings anywhere."""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve, lfilter
SR = 32000; PI = np.pi; T2 = 2 * PI
def N(t): return int(t * SR)
def tt(n): return np.arange(n) / SR
class R:  # a seeded hand
    def __init__(s, k): s.g = np.random.default_rng(k)
    def u(s, a, b): return s.g.uniform(a, b)
    def j(s, v, k=.06): return v * (1 + s.g.uniform(-k, k))
    def noise(s, n): return s.g.standard_normal(n)
def dec(n, d, a=.001): t = tt(n); return np.exp(-t / d) * np.minimum(1, t / max(a, 1e-5))
def bell_env(n, at=.4, w=.22): x = np.linspace(0, 1, n); return np.exp(-((x - at) / w) ** 2)
def adsr(n, a, r, s=1.): t = tt(n); e = np.minimum(1, t / max(a, 1e-4)) * s; k = n - N(r); q = np.ones(n); k = max(k, 0); q[k:] = np.linspace(1, 0, n - k) ** 1.6; return e * q
def lp(x, f, o=2): return sosfilt(butter(o, min(f, SR * .47), 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, min(f, SR * .47), 'high', fs=SR, output='sos'), x)
def bp(x, f, q=2., o=1): w = f / q / 2; return sosfilt(butter(o, [max(20, f - w), min(SR * .48, f + w)], 'band', fs=SR, output='sos'), x)
def curve(n, *p): xs = np.linspace(0, 1, len(p)); return np.interp(np.linspace(0, 1, n), xs, p)
def osc(f, ph=0): return np.sin(ph + T2 * np.cumsum(f) / SR)
def saw(f, k=24):
    p = np.cumsum(f) / SR; m = max(1, min(k, int(SR * .45 / max(20, np.max(f))))); return sum(np.sin(T2 * p * i) / i for i in range(1, m + 1)) * .6
def svf(x, f, q=2., mode='bp'):  # a filter whose pitch moves
    f = np.broadcast_to(f, x.shape); g = np.tan(PI * np.clip(f, 20, SR * .45) / SR); k = 1. / q; a1 = 1 / (1 + g * (g + k)); a2 = g * a1; a3 = g * a2; i1 = i2 = 0.; o = np.empty(len(x)); X = x.tolist(); A1, A2, A3 = a1.tolist(), a2.tolist(), a3.tolist(); lo = mode == 'lp'
    for i, v in enumerate(X): v3 = v - i2; v1 = A1[i] * i1 + A2[i] * v3; v2 = i2 + A2[i] * i1 + A3[i] * v3; i1 = 2 * v1 - i1; i2 = 2 * v2 - i2; o[i] = v2 if lo else v1 * k
    return o
def modes(n, f, ratios, d, amps=None, r=None, bend=0):
    t = tt(n); o = np.zeros(n)
    for i, q in enumerate(ratios):
        a = amps[i] if amps is not None else 1 / (1 + i * .7); dd = d / (1 + i * .45); w = f * q * (r.j(1, .012) if r else 1); o += a * np.sin(T2 * w * (t + bend * d * (1 - np.exp(-t / d))) + (r.u(0, 6) if r else i)) * np.exp(-t / dd)
    return o * np.minimum(1, t / .0006)
METAL = [1, 1.483, 2.093, 2.561, 3.217, 4.08, 5.43, 6.79]; WOOD = [1, 2.42, 3.87, 5.31]; BELL = [.5, 1, 1.19, 1.5, 2, 2.52, 3.01, 4.02, 5.3]; SKIN = [1, 1.59, 2.14, 2.3, 2.65, 2.92, 3.5]
def mix(n, *L):
    o = np.zeros(n)
    for x, at, g in L: i = N(at); m = min(len(x), n - i); o[i:i + m] += x[:m] * g if m > 0 else 0
    return o
def thump(r, f=120, d=.13, n=None, k=.45): n = n or N(d * 5); t = tt(n); f0 = r.j(f); return np.sin(T2 * (f0 * k * t + f0 * (1 - k) * d * .35 * (1 - np.exp(-t / (d * .35))))) * np.exp(-t / d) * np.minimum(1, t / .001)
def click(r, f=3000, d=.004, n=None): n = n or N(d * 8 + .01); return bp(r.noise(n), f, 1.2) * dec(n, d, .0003) * 3
def burst(r, f0, f1, d, q=1., n=None): n = n or N(d * 6); return svf(r.noise(n), curve(n, f0, f1), q, 'lp') * dec(n, d, .001)
def swish(r, f0, f1, dur, q=1.6, at=.45, w=.2, f2=None): n = N(dur); f = curve(n, f0, f1, f2 or f0); return svf(r.noise(n), f, q) * bell_env(n, at, w) * 2.2
def grains(r, dur, count, f=(800, 3000), d=(.004, .02), fall=1.2, kind='n'):
    n = N(dur); o = np.zeros(n + N(.2))
    for _ in range(count): at = int(n * min(.98, abs(r.g.normal(0, .42)) if fall else r.u(0, 1))); ff, dd = r.u(*f), r.u(*d); m = N(dd * 7); g = (modes(m, ff, METAL[:4], dd, r=r) * .5 if kind == 'm' else modes(m, ff, WOOD[:3], dd, r=r) * .7 if kind == 'w' else bp(r.noise(m), ff, 3) * dec(m, dd, .0005) * 2.4); o[at:at + m] += g[:max(0, len(o) - at)][:m] * r.u(.3, 1) * (1 - .6 * at / n)
    return o[:n]
def wood(r, f=260, d=.06, hard=1.): n = N(d * 7); return modes(n, r.j(f), WOOD, d, r=r) * .7 + click(r, 2400, .003, n) * .5 * hard + burst(r, 1800, 500, d * .4, 1, n) * .5
def stone(r, k=1., grit=8): n = N(.32 * k + .1); return mix(n, (thump(r, 105 / k, .07 * k), 0, .9), (burst(r, 2600, 600, .035 * k), 0, .9), (grains(r, .28 * k, grit, (700, 2600), (.004, .014)), .015, .7))
def metal(r, f=900, d=.35, bright=1.): n = N(d * 4.5); return modes(n, r.j(f), METAL, d, [1, .8, .7, .55, .5 * bright, .4 * bright, .3 * bright, .2 * bright], r) * .4 + click(r, 5200, .003, n) * .5
def ks(f, dur, damp=.996, bright=.5, r=None, pick=.18):  # a plucked string
    n = N(dur); P = SR / f; L = int(P); r = r or R(1); ex = r.noise(L + 2); ex = lfilter([bright], [1, bright - 1], ex); m = max(1, int(L * pick)); ex = ex - np.roll(ex, m) * .8; x = np.zeros(n); x[:min(n, L)] = ex[:min(n, L)]; fr = P - L; c = damp; a = np.zeros(L + 2); a[0] = 1; a[L] = -c * (1 - fr) * .5 - c * .5 * (1 - .5) * 0; h0, h1 = .5 * c, .5 * c; a = np.zeros(L + 3); a[0] = 1; a[L] -= h0 * (1 - fr); a[L + 1] -= h1 * (1 - fr) + h0 * fr; a[L + 2] -= h1 * fr; return lfilter([1], a, x)
def voice(r, f0, F, dur=None, breath=.12, rough=0., env=None, q=9):  # a throat: pitch curve, list of (from, to, gain) resonances
    n = len(f0); j = 1 + .012 * lp(r.noise(n), 14) * 6 + rough * lp(r.noise(n), 70) * 3; p = np.cumsum(f0 * j) / SR; g = np.maximum(0, np.sin(T2 * p)) ** 2.2; g = np.diff(g, prepend=0) * 9; g *= 1 + rough * 2.2 * np.sign(np.sin(T2 * p * .5)) * .5; x = g + r.noise(n) * breath; o = np.zeros(n)
    for a, b, k in F: o += svf(x, np.linspace(a, b, n), q) * k * 4
    return o * (env if env is not None else bell_env(n, .3, .35))
def room(x, t=.5, wet=.22, bright=4000, r=None, pre=.006):
    r = r or R(9); n = N(t * 1.3); ir = r.noise(n) * np.exp(-tt(n) / (t / 5.2)); ir = lp(ir, bright, 1); ir /= np.sqrt((ir ** 2).sum()) + 1e-9; w = np.concatenate([np.zeros(N(pre)), fftconvolve(x, ir)]); o = np.zeros(len(w)); o[:len(x)] = x; return o + w * wet
def drive(x, k): return np.tanh(x * k) / np.tanh(k)
def trim(x, floor=.0025):
    m = np.abs(x); p = m.max() + 1e-9; i = np.nonzero(m > p * floor)[0]; e = min(len(x), (i[-1] if len(i) else 0) + N(.01)); y = x[:e].copy(); k = min(len(y), N(.012)); y[-k:] *= np.linspace(1, 0, k); return y
def level(x, peak=.8, rms=None):
    x = x - np.mean(x) * 0; x = hp(x, 32, 1); x = x / (np.abs(x).max() + 1e-9)
    if rms: w = N(.05); e = np.sqrt(np.convolve(x ** 2, np.ones(w) / w, 'same')).max(); x = drive(x, max(1., 1.4 * rms / max(e, .02))) if e < rms else x
    return x * peak
