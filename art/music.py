"""The score. Five places, a home, and what each becomes when its boss walks in. python music.py [names] -> assets/m_<name>_<part>.mp3
One theme runs through all of it: 5 1 2 3 5, 3 2 1. Every place sings it in its own scale and with its own hands."""
import sys, os, zlib, json
from snd import *
def hz(m): return 440. * 2 ** ((m - 69) / 12)
class Song:
    def __init__(s, name, bpm, bars, beats=4): s.name, s.b, s.bars, s.beats = name, 60. / bpm, bars, beats; s.L = N(bars * beats * s.b); s.T = {}; s.r = R(zlib.crc32(name.encode()))
    def put(s, part, x, beat, g=1., pan=0.):
        t = s.T.setdefault(part, np.zeros((2, s.L))); i = int(beat * s.b * SR) + int(s.r.u(-.004, .006) * SR); n = len(x); gl, gr = g * np.cos((pan + 1) * PI / 4) * 1.2, g * np.sin((pan + 1) * PI / 4) * 1.2; ix = (np.arange(n) + i) % s.L; np.add.at(t[0], ix, x * gl); np.add.at(t[1], ix, x * gr)
    def space(s, part, t60, wet, bright):  # a round room: tails run on into the start of the loop
        a = s.T[part]; r = R(5); n = N(t60 * 1.2)
        for c in (0, 1): ir = lp(r.noise(n) * np.exp(-tt(n) * 5.2 / t60), bright, 1); ir[:N(.012)] = 0; ir /= np.sqrt((ir ** 2).sum()); w = np.fft.irfft(np.fft.rfft(a[c]) * np.fft.rfft(ir, s.L), s.L); a[c] = a[c] + w * wet
# ---- players
_c = {}
def keep(f):
    def g(*a, **k): q = (f.__name__, a, tuple(sorted(k.items()))); return _c.setdefault(q, None) if _c.get(q) is not None else _c.__setitem__(q, f(*a, **k)) or _c[q]
    return g
@keep
def pluck(m, d=1.6, br=.45, damp=.9965): return ks(hz(m), d, damp, br, R(m), .16) * np.exp(-tt(N(d)) * 1.2) * .9
@keep
def koto(m, d=1.4): x = ks(hz(m), d, .9955, .8, R(m + 9), .09); return x * .8 + np.r_[click(R(m), 2600, .003, N(.05)), np.zeros(N(d) - N(.05))] * .25
@keep
def harp(m, d=2.4): return lp(ks(hz(m), d, .9982, .3, R(m + 3), .3), 3800) * 1.1
@keep
def mallet(m, d=.7): n = N(d); return modes(n, hz(m), [1, 3.93, 9.6], .22, [1, .32, .1], R(m)) * .8 + click(R(m), 1500, .003, n) * .12
@keep
def bellp(m, d=2.6): return modes(N(d), hz(m), [1, 2.0, 2.76, 4.1, 5.4], .7, [1, .5, .34, .2, .1], R(m)) * .5
@keep
def pad(m, d, br=1400, at=.5): 
    n = N(d); r = R(m); t = tt(n); f = hz(m); x = sum(saw(f * 2 ** (c / 1200) * (1 + .0025 * np.sin(T2 * (4.6 + i * .37) * t + i)), 12) for i, c in enumerate((-9, -3, 4, 10))) / 4; return lp(x, br) * adsr(n, at, min(d * .4, .9)) * .8
@keep
def choir(m, d, F=(560, 900, 2500), at=.5):
    n = N(d); t = tt(n); x = sum(saw(hz(m) * 2 ** (c / 1200) * (1 + .006 * np.sin(T2 * (5 + i * .4) * t + i * 2)), 24) for i, c in enumerate((-11, 0, 9))) / 3 + R(m).noise(n) * .03; return sum(bp(x, f, 5) * k for f, k in zip(F, (1.5, 1.1, .5))) * adsr(n, at, min(.8, d * .4)) * 1.5
@keep
def flute(m, d, br=.5):
    n = N(d); t = tt(n); f = hz(m) * (1 + .006 * np.sin(T2 * 5.1 * t) * np.minimum(1, t / .5)) * (1 - .02 * np.exp(-t / .03)); p = np.cumsum(f) / SR; e = adsr(n, .05, min(.18, d * .4)); x = np.sin(T2 * p) + .28 * np.sin(2 * T2 * p) * e + .1 * np.sin(3 * T2 * p) * e; b = bp(R(m).noise(n), hz(m) * 2, 3) * br * .5 + bp(R(m + 1).noise(n), 3200, 1) * .05 * br; return (x * .5 + b) * e
@keep
def fiddle(m, d, br=3000):
    n = N(d); t = tt(n); f = hz(m) * (1 + .007 * np.sin(T2 * 5.6 * t) * np.minimum(1, t / .3)); x = saw(f, 26) + R(m).noise(n) * .02; x = bp(x, 480, 2) * .7 + bp(x, 1300, 2) * .8 + bp(x, 2700, 2) * .5 + lp(x, 900) * .4; return x * adsr(n, .07, min(.14, d * .3))
@keep
def spic(m, d=.22): n = N(d); x = saw(np.full(n, hz(m)), 22) + saw(np.full(n, hz(m) * 1.004), 22); return lp(x, 2400) * np.exp(-tt(n) / .075) * np.minimum(1, tt(n) / .006) * .8
@keep
def brass(m, d, br=1.): return horn_(R(m), [(hz(m), d)], br) * .9
@keep
def bass(m, d=1.): n = N(d); return (ks(hz(m), d, .994, .35, R(m), .22) * .8 + osc(np.full(n, hz(m))) * np.exp(-tt(n) / (d * .5)) * .7) * adsr(n, .004, .08)
from sfx import skin, horn_
@keep
def taiko(k=0, big=1.): r = R(40 + k); x = skin(r, 66 / big, .34 * big, .7); y = burst(r, 420, 90, .05, 1); n = min(len(x), len(y)); x[:n] += y[:n] * .8; return x
@keep
def tom(k=0, f=118): return skin(R(60 + k), f, .17, .5)
@keep
def shake(k=0, d=.05): r = R(80 + k); return hp(r.noise(N(.16)), 5200) * dec(N(.16), d, .012) * .5
@keep
def block(k=0, f=640): return wood(R(90 + k), f, .03)
@keep
def anvil(k=0, f=1050): return metal(R(100 + k), f, .22, .9)
@keep
def cym(k=0, d=1.6): r = R(110 + k); n = N(d * 2); return hp(r.noise(n), 3800) * dec(n, d * .5, .01) * .35
@keep
def swell(k=0, d=2.): n = N(d); return hp(R(120 + k).noise(n), 2600) * (tt(n) / d) ** 3 * .5
MAJ, MIN, DOR, PHR, YO, HAR = [0, 2, 4, 5, 7, 9, 11], [0, 2, 3, 5, 7, 8, 10], [0, 2, 3, 5, 7, 9, 10], [0, 1, 3, 5, 7, 8, 10], [0, 2, 5, 7, 9], [0, 2, 3, 5, 7, 8, 11]
def deg(root, sc, d): return root + 12 * ((d - 1) // len(sc)) + sc[(d - 1) % len(sc)]
def line(S, part, ins, notes, root, sc, g, pan=0., at=0., leg=1.):  # notes: (degree or None, beats)
    b = at
    for d, l in notes:
        if d is not None: S.put(part, ins(deg(root, sc, d), max(.15, l * S.b * leg)), b, g * S.r.u(.88, 1.06), pan)
        b += l
    return b
def chords(S, part, ins, prog, root, sc, g, bars=1, voices=(1, 3, 5), oct_=0, pan=.0, d=None):
    for i, c in enumerate(prog):
        for j, v in enumerate(voices): m = deg(root + oct_, sc, c + v - 1); S.put(part, ins(m, (d or bars * S.beats * S.b) + .35), i * bars * S.beats, g, pan + (j - 1) * .35)
def arp(S, part, ins, prog, root, sc, pat, step, g, pan=0., bars=1, skip=()):
    for i, c in enumerate(prog):
        if i in skip: continue
        for k in range(int(bars * S.beats / step)):
            q = pat[k % len(pat)]
            if q is not None: S.put(part, ins(deg(root, sc, c + q - 1)), i * bars * S.beats + k * step, g * (1.12 if k % 4 == 0 else S.r.u(.7, .95)), pan + np.sin(k * 1.3) * .35)
def drum(S, part, f, pat, g, pan=0., bars=None, step=.25, fro=0):  # pat: a string, one sign for each step. o loud, x soft
    B = len(pat) * step
    for i in range(int(S.bars * S.beats / B)):
        if bars and not (bars[0] <= i * B / S.beats < bars[1]): continue
        for k, ch in enumerate(pat):
            if ch != '.': S.put(part, f(k % 3), i * B + k * step + fro, g * {'o': 1, 'x': .5, '-': .28}[ch] * S.r.u(.86, 1.08), pan)
# ---- the pieces. parts: 0 calm, 1 drive, 2 heat, 3 boss
def home():
    S = Song('home', 72, 24); P = [1, 5, 6, 4, 1, 5, 4, 5, 1, 3, 6, 4, 2, 5, 1, 1, 4, 5, 3, 6, 4, 5, 1, 1]; rt = 50; arp(S, 0, harp, P, rt, MAJ, [1, 5, 8, 10, 12, 10, 8, 5], .5, .30); chords(S, 0, lambda m, d: pad(m, d, 1100, .9), P, rt, MAJ, .13, oct_=0)
    Th = [(5, 1), (8, 1), (9, .5), (10, 1.5), (12, 2), (10, 1), (9, 1), (8, 4), (None, 4), (6, 1), (8, 1), (9, .5), (10, 1.5), (9, 2), (6, 1), (5, 1), (5, 4), (None, 4)]; e = line(S, 0, lambda m, d: flute(m, d, .5), Th, rt + 12, MAJ, .30, -.15, 4 * 1); line(S, 0, lambda m, d: fiddle(m, d), [(12, 2), (10, 1), (9, 1), (8, 2), (6, 2), (5, 3), (6, 1), (8, 4), (9, 2), (8, 1), (6, 1), (5, 4), (None, 2), (5, 1), (8, 1), (9, 2), (8, 6)], rt + 12, MAJ, .13, .25, 48); chords(S, 0, lambda m, d: choir(m, d, at=1.2), P[16:22], rt, MAJ, .0); [S.put(0, bass(deg(rt - 12, MAJ, c), 2.6), i * 4, .34) for i, c in enumerate(P)]; S.space(0, 2.6, .42, 4200); return S
def larchfall():
    S = Song('larchfall', 84, 24); rt = 50; P = [1, 1, 4, 1, 6, 4, 5, 5, 1, 3, 4, 1, 2, 4, 5, 1, 6, 4, 1, 5, 6, 4, 5, 1]
    arp(S, 0, pluck, P, rt, MAJ, [1, None, 5, 8, None, 10, 8, 5], .5, .30, -.2); chords(S, 0, lambda m, d: pad(m, d, 1200), P, rt, MAJ, .10); line(S, 0, lambda m, d: flute(m, d, .7), [(None, 4), (5, 1), (8, 1), (9, .5), (10, 1.5), (12, 3), (10, .5), (9, .5), (8, 4), (None, 2), (6, 1), (8, 1), (9, 2), (8, .5), (6, .5), (5, 5)], rt + 12, MAJ, .28, .2); line(S, 0, lambda m, d: flute(m, d, .7), [(12, 1.5), (13, .5), (12, 1), (10, 1), (9, 2), (8, 2), (9, 1), (10, 1), (9, 1), (6, 1), (5, 4), (6, 1.5), (8, .5), (9, 2), (10, 2), (9, 1), (8, 1), (8, 4)], rt + 12, MAJ, .26, .2, 56); [S.put(0, bellp(deg(rt + 24, MAJ, c)), i * 4 + 2, .05, .5) for i, c in enumerate(P) if i % 2]; S.space(0, 2.2, .36, 4200)
    for i, c in enumerate(P): [S.put(1, bass(deg(rt - 12, MAJ, c + o), .6), i * 4 + b, g) for b, o, g in ((0, 0, .5), (1.5, 0, .32), (2, 4, .4), (3.5, 0, .3))]
    drum(S, 1, taiko, 'o.......x...x...', .42); drum(S, 1, tom, '......x.....x.xx', .24, .3); drum(S, 1, shake, 'x-x-x-x-x-x-x-x-', .16, -.4); drum(S, 1, block, '....x.......x..-', .13, .5); S.space(1, 1.1, .16, 2600)
    for i, c in enumerate(P): [S.put(2, spic(deg(rt, MAJ, c + q)), i * 4 + k * .5, (.2 if k % 2 == 0 else .13), -.3 + .1 * (k % 3)) for k, q in enumerate((0, 4, 2, 4, 7, 4, 2, 4))]
    line(S, 2, lambda m, d: brass(m, d, .8), [(1, 2), (5, 2), (4, 3), (3, 1), (1, 4), (6, 2), (5, 2), (4, 4), (5, 8), (5, 1), (8, 1), (9, .5), (10, 1.5), (9, 2), (8, 2), (6, 4), (5, 4), (4, 2), (5, 2), (6, 4), (8, 2), (9, 2), (10, 4), (9, 4), (8, 8), (6, 4), (8, 4), (9, 8), (8, 8)], rt, MAJ, .17, -.1); drum(S, 2, taiko, 'o..x..o.x.o.x.xx', .3); drum(S, 2, cym, 'x...............' * 4, .16, .3); S.space(2, 1.6, .26, 3400)
    boss(S, rt, HAR, [1, 1, 6, 5, 1, 1, 4, 5], 'drunk'); return S
def rootwater():
    S = Song('rootwater', 92, 36, 3); rt = 45; P = [1, 1, 7, 7, 4, 4, 1, 1, 6, 6, 7, 7, 1, 1, 4, 4, 3, 3, 7, 7, 4, 5, 1, 1, 6, 6, 3, 3, 7, 7, 4, 4, 2, 5, 1, 1]
    arp(S, 0, mallet, P, rt + 12, DOR, [1, 5, 8, 5, 10, 5], .5, .34, -.2); arp(S, 0, mallet, P, rt + 24, DOR, [None, None, None, 3, None, None, 5, None, None, None, 8, None], .25, .13, .5); chords(S, 0, lambda m, d: pad(m, d, 800, .8), P[::2], rt + 12, DOR, .10, bars=2); line(S, 0, lambda m, d: flute(m, d, 1.3), [(None, 6), (5, 1), (8, 1), (9, .5), (10, 3.5), (9, 1), (8, 5), (None, 3), (7, 1), (8, 1), (7, 1), (5, 6), (None, 3), (12, 2), (11, 1), (10, 2), (9, 1), (8, 3), (7, 3), (5, 6), (None, 3), (4, 1), (5, 1), (7, 1), (8, 6)], rt + 12, DOR, .32, .25); line(S, 0, lambda m, d: fiddle(m, d, 2200), [(8, 3), (10, 2), (9, 1), (10, 3), (12, 3), (14, 2), (12, 1), (11, 3), (11, 2), (10, 1), (8, 3), (9, 3), (8, 1), (7, 2), (8, 6)], rt + 12, DOR, .16, -.25, 72); S.space(0, 2.4, .4, 3600)
    for i, c in enumerate(P): [S.put(1, bass(deg(rt - 12, DOR, c + o), .7), i * 3 + b, g) for b, o, g in ((0, 0, .55), (1.5, 4, .34), (2.5, 0, .3))]
    drum(S, 1, tom, 'o.x.xx.x.x.x', .34, -.25); drum(S, 1, lambda k: tom(k, 170), '..x..x.xx..x', .22, .35); drum(S, 1, lambda k: block(k, 820), 'x..x..x..x-x', .12, .5); drum(S, 1, lambda k: shake(k, .03), 'x-x-x-x-x-x-', .15, -.5); drum(S, 1, taiko, 'o.....x.....', .36); S.space(1, .9, .16, 2400)
    for i, c in enumerate(P): [S.put(2, spic(deg(rt + 12, DOR, c + q)), i * 3 + k * .5, .17, .3) for k, q in enumerate((0, 2, 4, 7, 4, 2))]
    line(S, 2, lambda m, d: choir(m, d, (480, 820, 2400), .2), [(1, 6), (2, 3), (3, 3), (4, 6), (5, 6), (6, 6), (7, 6), (8, 9), (7, 3), (6, 6), (5, 6), (4, 6), (5, 3), (7, 3), (8, 6), (6, 6), (3, 6), (7, 6), (4, 6), (2, 3), (5, 3), (8, 6)], rt + 12, DOR, .30, -.2); drum(S, 2, taiko, 'o..x.xo.x.xx', .34); S.space(2, 1.7, .28, 3000); boss(S, rt, HAR, [1, 1, 2, 1, 6, 5, 4, 1], 'slow'); return S
def mine():
    S = Song('mine', 78, 20); rt = 40; P = [1, 1, 2, 1, 6, 7, 1, 1, 4, 4, 2, 1, 6, 5, 1, 1, 2, 7, 1, 1]
    chords(S, 0, lambda m, d: pad(m, d, 600, 1.), P, rt + 12, PHR, .15, voices=(1, 5, 8)); arp(S, 0, koto, P, rt + 24, PHR, [1, None, None, 5, None, 8, None, 6], .5, .24, .3); line(S, 0, lambda m, d: fiddle(m, d), [(None, 8), (5, 2), (8, 2), (9, 1), (10, 3), (9, 2), (8, 6), (None, 4), (6, 2), (5, 2), (4, 4), (5, 8), (12, 3), (10, 1), (9, 4), (8, 4), (6, 4), (5, 8), (9, 2), (8, 2), (7, 4), (8, 8)], rt + 12, PHR, .20, -.2); [S.put(0, anvil(i % 3, 720 + 90 * (i % 2)), i * 4 + 2.5, .05, .6) for i in range(S.bars)]; S.space(0, 3.2, .5, 2600)
    for i, c in enumerate(P): [S.put(1, bass(deg(rt - 12 + 12, PHR, c), .5), i * 4 + b, g) for b, g in ((0, .55), (.75, .3), (1.5, .4), (2.5, .4), (3.25, .3))]
    drum(S, 1, taiko, 'o..x..x.o.....x.', .46); drum(S, 1, anvil, '....o.......o...', .17, .35); drum(S, 1, lambda k: anvil(k, 1500), '..x...x...x...xx', .06, -.4); drum(S, 1, lambda k: shake(k, .06), '....x.......x...', .3, 0); S.space(1, 1.4, .24, 2600)
    for i, c in enumerate(P): [S.put(2, spic(deg(rt + 12, PHR, c + q)), i * 4 + k * .25, (.2 if k % 4 == 0 else .1), -.2) for k, q in enumerate((0, 0, 4, 0, 1, 0, 4, 0, 0, 0, 4, 0, 6, 5, 4, 1))]
    line(S, 2, lambda m, d: brass(m, d, .7), [(1, 6), (2, 2), (1, 8), (6, 4), (7, 4), (8, 8), (4, 6), (5, 2), (6, 4), (5, 4), (6, 4), (5, 4), (1, 8), (2, 4), (7, 4), (8, 8)], rt, PHR, .26); drum(S, 2, taiko, 'o.x.o.x.o.x.oxxx', .3); S.space(2, 2., .3, 2600); boss(S, rt, PHR, [1, 1, 2, 1, 4, 2, 7, 1], 'iron'); return S
def row():
    S = Song('row', 104, 28); rt = 50; P = [1, 1, 4, 4, 1, 1, 3, 3, 4, 4, 1, 1, 3, 4, 1, 1, 2, 2, 4, 4, 1, 1, 3, 3, 2, 3, 1, 1]
    arp(S, 0, koto, P, rt + 12, YO, [1, 3, 4, 6, 4, 3, 4, None], .5, .34, -.25); arp(S, 0, lambda m: bellp(m, 1.8), P, rt + 24, YO, [1, None, None, None, 4, None, None, None], .5, .06, .5); chords(S, 0, lambda m, d: pad(m, d, 1000, .8), P[::2], rt + 12, YO, .09, bars=2, voices=(1, 3, 4)); line(S, 0, lambda m, d: flute(m, d, 1.), [(None, 8), (4, 1), (6, 1), (7, .5), (8, 1.5), (9, 3), (8, .5), (7, .5), (6, 8), (None, 2), (4, 1), (6, 1), (7, 1.5), (6, .5), (4, 2), (3, 2), (4, 6), (None, 4), (9, 1), (11, 1), (9, 1), (8, 1), (7, 2), (6, 2), (8, 1.5), (7, .5), (6, 1), (4, 1), (6, 8), (None, 8), (9, 1), (8, 1), (7, 1), (6, 1), (4, 2), (3, 2), (4, 2), (6, 10)], rt + 12, YO, .30, .25); S.space(0, 1.9, .34, 4600)
    for i, c in enumerate(P): [S.put(1, bass(deg(rt - 12, YO, c + o), .5), i * 4 + b, g) for b, o, g in ((0, 0, .5), (1, 0, .3), (1.5, 2, .34), (2.5, 0, .38), (3.5, 2, .3))]
    drum(S, 1, taiko, 'o...o.x.o..xo.x.', .42); drum(S, 1, lambda k: tom(k, 200), '..x..xx...x..x.x', .22, .35); drum(S, 1, lambda k: block(k, 980), 'x.xx.x.xx.xx.x.x', .10, -.5); drum(S, 1, lambda k: anvil(k, 2600), 'x.......x.......', .05, .5); S.space(1, .9, .16, 3400)
    for i, c in enumerate(P): [S.put(2, koto(deg(rt, YO, c + q)), i * 4 + k * .25, (.24 if k % 4 == 0 else .13), .3) for k, q in enumerate((0, 0, 2, 0, 3, 2, 0, 2, 0, 0, 2, 3, 5, 3, 2, 0))]
    line(S, 2, lambda m, d: fiddle(m, d), [(6, 8), (8, 4), (7, 4), (6, 8), (4, 8), (8, 4), (9, 4), (6, 8), (7, 4), (8, 4), (6, 8), (7, 8), (9, 8), (11, 6), (9, 2), (8, 8), (7, 4), (8, 4), (6, 8)], rt, YO, .24, -.25); drum(S, 2, taiko, 'oxx.o.xxo.xxoxxx', .3); drum(S, 2, cym, 'x...............' * 4, .16, .2); S.space(2, 1.5, .26, 3600); boss(S, rt, HAR, [1, 6, 4, 5, 1, 6, 2, 5], 'waltz'); return S
def keep_():
    S = Song('keep', 88, 24); rt = 48; P = [1, 1, 6, 6, 4, 4, 5, 5, 1, 3, 6, 4, 2, 5, 1, 1, 6, 7, 1, 1, 4, 5, 1, 1]
    chords(S, 0, lambda m, d: choir(m, d, (430, 780, 2500), .7), P, rt + 12, MIN, .24); arp(S, 0, harp, P, rt, MIN, [1, 5, 8, 10, 8, 5, 10, 8], .5, .30, -.3); line(S, 0, lambda m, d: fiddle(m, d), [(5, 2), (8, 2), (9, 1), (10, 3), (12, 4), (10, 2), (9, 2), (8, 6), (6, 2), (5, 8), (12, 3), (13, 1), (12, 2), (10, 2), (9, 3), (8, 1), (6, 4), (9, 4), (7, 4), (8, 8), (10, 4), (9, 4), (8, 6), (5, 2), (6, 4), (7, 4), (8, 8)], rt + 12, MIN, .17, .2); [S.put(0, bellp(deg(rt + 12, MIN, 1), 3.4), i * 16, .12, 0) for i in range(6)]; S.space(0, 3., .46, 3600)
    for i, c in enumerate(P): [S.put(1, bass(deg(rt - 12, MIN, c), .8), i * 4 + b, g) for b, g in ((0, .55), (1.5, .3), (2, .42), (3, .34), (3.5, .3))]
    drum(S, 1, taiko, 'o.....x.o...x.x.', .48); drum(S, 1, tom, 'o..xo..xo..xo.xx', .2, .3); drum(S, 1, lambda k: shake(k, .04), '--x---x---x---x-', .22, -.4); S.space(1, 1.5, .24, 2600)
    for i, c in enumerate(P): [S.put(2, spic(deg(rt, MIN, c + q)), i * 4 + k * .25, (.21 if k % 4 == 0 else .12), -.25) for k, q in enumerate((0, 4, 7, 4, 2, 4, 7, 4, 0, 4, 7, 4, 9, 7, 4, 2))]
    line(S, 2, lambda m, d: brass(m, d, 1.), [(1, 2), (5, 2), (6, 1), (7, 3), (8, 6), (6, 2), (4, 4), (6, 4), (5, 8), (8, 3), (9, 1), (10, 4), (8, 4), (6, 4), (6, 4), (5, 4), (1, 8), (6, 4), (7, 4), (8, 8), (4, 4), (5, 4), (8, 8)], rt, MIN, .22, .1); drum(S, 2, taiko, 'o.xxo.x.o.xxoxxx', .32); drum(S, 2, cym, 'x...............' * 4, .2, .2); S.space(2, 2., .3, 3000); boss(S, rt, HAR, [1, 1, 6, 5, 4, 2, 5, 1], 'storm'); return S
def boss(S, rt, sc, prog, how):
    n = S.bars; P = [prog[i % len(prog)] for i in range(n)]; B = S.beats; lo = rt - 12 if rt >= 48 else rt; rif = {'drunk': (0, 0, None, 0, 4, None, 3, None), 'slow': (0, None, 0, None, 1, None), 'iron': (0, 0, 0, None, 1, 0, None, 0), 'waltz': (0, 4, 7, 4, 8, 7, 4, 2), 'storm': (0, 0, 4, 0, 7, 0, 6, 4)}[how]; st = {'waltz': .5}.get(how, .5)
    for i, c in enumerate(P):
        for k in range(int(B / st)):
            q = rif[k % len(rif)]
            if q is not None: m = deg(lo, sc, c + q); S.put(3, spic(m + 12, .3), i * B + k * st, .26, -.2); S.put(3, bass(m if m > 30 else m + 12, .42), i * B + k * st, .42)
        [S.put(3, choir(deg(rt + 12, sc, c + v), B * S.b + .3, (500, 860, 2500), .12), i * B, .22, (v - 3) * .15) for v in (0, 2, 4)]
        if i % 2 == 0: S.put(3, brass(deg(rt, sc, c), B * S.b * 1.6, 1.1), i * B, .28, .1); S.put(3, brass(deg(rt, sc, c + 4), B * S.b * 1.6, 1.), i * B, .2, -.1)
    M = [(8, 1.5), (9, .5), (10, 2), (9, 1), (8, 1), (7, 2), (8, 2), (5, 6), (6, 2), (8, 2), (9, 2), (10, 1), (12, 3), (10, 1), (9, 1), (8, 2)]; line(S, 3, lambda m, d: fiddle(m, d), fit(M, n * B), rt + 12, sc, .22, .3)
    a = {'drunk': 'o.x.o.xxo.x.oxox', 'slow': 'o...x.o.xx..', 'iron': 'o.xxo.x.o.xxo.xx', 'waltz': 'o.xo.xo.xo.xo.xx', 'storm': 'oxx.oxx.oxx.oxxx'}[how]; drum(S, 3, lambda k: taiko(k, 1.15), a, .5); drum(S, 3, tom, a[::-1], .26, .3); drum(S, 3, cym, 'x' + '.' * (int(B * 4) * 2 - 1), .26, .2)
    if how == 'iron': drum(S, 3, anvil, '..o...o...o...o.', .16, .4)
    S.space(3, 1.8, .28, 3000)
def fit(M, tot):
    o, b, i = [], 0., 0
    while b < tot: d, l = M[i % len(M)]; l = min(l, tot - b); o.append((d + (2 if (i // len(M)) % 2 else 0), l)); b += l; i += 1
    return o
SONGS = dict(home=home, larchfall=larchfall, rootwater=rootwater, mine=mine, row=row, keep=keep_)
if __name__ == '__main__':
    import lameenc
    for name in sys.argv[1:] or SONGS:
        S = SONGS[name](); PR = N(.25); info = [round(S.L / SR, 4), sorted(S.T)]
        for p, a in S.T.items():
            a = np.stack([hp(c, {0: 40, 1: 45, 2: 130, 3: 55}[p], 1) for c in a]); a = np.stack([c * {0: 1, 1: .75, 2: .7, 3: .62}[p] + hp(c, 700, 1) * {0: .25, 1: .7, 2: 1.5, 3: 1.4}[p] + hp(c, 2600, 1) * {0: .3, 1: .5, 2: .8, 3: .8}[p] for c in a]); k = max(np.abs(a).max(), 1e-6); rms = np.sqrt((a ** 2).mean()); g = {0: .115, 1: .12, 2: .10, 3: .15}[p] / rms; a = np.tanh(a * g * 1.05) * .94; w = np.concatenate([a[:, -PR:], a, a[:, :PR]], 1); st = p in (0, 3); x = w if st else w.mean(0, keepdims=True); pcm = (np.clip(x, -1, 1) * 32767).astype('<i2').T.reshape(-1); e = lameenc.Encoder(); e.set_bit_rate(80 if st else 48); e.set_in_sample_rate(SR); e.set_channels(2 if st else 1); e.set_quality(3); b = e.encode(pcm.tobytes()) + e.flush(); open(f'../assets/m_{name}_{p}.mp3', 'wb').write(b); info.append(len(b) // 1024); np.save(f'/tmp/ui/m_{name}_{p}.npy', a.astype('f4'))
        print(name, info)
