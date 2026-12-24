"""python listen.py   what a machine can say about the sound: level, clipping, how each loop meets itself, how bright and how pure each noise is"""
import json, re, sys, numpy as np, miniaudio
def load(f): d = miniaudio.decode_file(f, output_format=miniaudio.SampleFormat.FLOAT32); a = np.frombuffer(d.samples, np.float32).reshape(-1, d.nchannels); return a, d.sample_rate
db = lambda x: 20 * np.log10(max(1e-6, x)); LEN = dict(home=(80, 1), larchfall=(68.5714, 4), rootwater=(70.4348, 4), mine=(61.5385, 4), row=(64.6154, 4), keep=(65.4545, 4))
print('music            level  peak   seam   quietest and loudest 4 s   low/mid/high')
for n, (L, k) in LEN.items():
    for i in range(k):
        a, sr = load(f'../assets/m_{n}_{i}.mp3'); m = a.mean(1); s, e = int(.25 * sr), int((.25 + L) * sr); w = int(.02 * sr); seam = np.abs(m[s:s + w] - m[e:e + w]).max() if e + w < len(m) else -1; q = [np.sqrt((m[s + j * 4 * sr:s + (j + 1) * 4 * sr] ** 2).mean()) for j in range(int(L / 4))]; F = np.abs(np.fft.rfft(m[s:e])) ** 2; f = np.fft.rfftfreq(e - s, 1 / sr); T = F.sum(); bands = [F[(f >= lo) & (f < hi)].sum() / T for lo, hi in ((0, 250), (250, 2000), (2000, 16000))]
        print(f'{n}_{i}'.ljust(14), f'{db(np.sqrt((m[s:e] ** 2).mean())):6.1f} {db(np.abs(a).max()):6.1f} {seam:7.4f}   {db(min(q)):6.1f} {db(max(q)):6.1f}   ', ' '.join(f'{b * 100:3.0f}%' for b in bands), f'{len(m) / sr:.1f}s')
S = json.loads(re.search(r'\{.*\}', open('../src/sfx.js').read(), re.S).group(0).replace("'", '"')) if '"' in open('../src/sfx.js').read() else None
a, sr = load('../assets/sfx.mp3'); m = a.mean(1); rows = []
for name, L in (S or {}).items():
    for at, d in L:
        x = m[int((at) * sr):int((at + d) * sr)]; F = np.abs(np.fft.rfft(x * np.hanning(len(x)))) ** 2 + 1e-12; f = np.fft.rfftfreq(len(x), 1 / sr); T = F.sum(); top = F.max() * 1. ; near = F[np.abs(f - f[F.argmax()]) < 25].sum() / T; sm = F[f > 350].sum() / T; rows.append((name, d, db(np.sqrt((x ** 2).max())), db(np.sqrt((x ** 2).mean())), (F * f).sum() / T, near, sm, db(np.sqrt((x ** 2).mean() * sm))))
N = sorted({r[0] for r in rows}); print(len(N), 'noises,', len(rows), 'takes; name takes length peak level centre-Hz share-in-one-tone share-a-phone-plays level-on-a-phone')
for n in N: R = [r for r in rows if r[0] == n]; A = np.mean([[*r[1:]] for r in R], 0); print(n.ljust(14), len(R), f'{A[0]:.2f}s {A[1]:6.1f} {A[2]:6.1f} {A[3]:6.0f} {A[4] * 100:4.0f}% {A[5] * 100:4.0f}% {A[6]:6.1f}', '  <-- one pure tone' if A[4] > .8 else '')
