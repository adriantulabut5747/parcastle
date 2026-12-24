"""Everything that flies, lies on the road or breaks: bolts, nets, boulders, cogs, traps, walls."""
from towers import *
import heroes as H_
def one(name, fn, bones=None): 
    def f(): m = Model(name, bones, dens=1.); fn(m); return m
    return f
P00 = lambda *a: A(*a)
class Sh: # lets hero parts be reused with a plain model
    def __init__(s, m): s.m = m; s.put = m.put
def b_bolt(m): m.put(tube([(0, 0, -.32), (0, 0, .3)], .016, 6, 2), 'wood', '#2a2226'); m.put(tube([(0, 0, .28), (0, 0, .42)], [.034, .002], 6, 2, caps=(2, 0)), 'steel', '#dfe3ea'); [m.put(box(.006, .08, .12, .002).rot('z', a).move(0, 0, -.25), 'feather', '#e8e2d4') for a in (0, 2.1, 4.2)]
def b_arrow(m): m.put(tube([(0, 0, -.3), (0, 0, .3)], .012, 5, 2), 'wood', '#a8783f'); m.put(tube([(0, 0, .28), (0, 0, .4)], [.026, .002], 5, 2, caps=(2, 0)), 'steel', '#cfd4dc'); [m.put(box(.005, .07, .1, .002).rot('z', a).move(0, 0, -.25), 'feather', '#d8a93e') for a in (0, 2.1, 4.2)]
def b_stone(m): boulder(m, (0, 0, 0), .24, 3, moss='#66802f')
def b_rock(m): boulder(m, (0, 0, 0), .5, 7)
def b_chip(m): rr = np.random.default_rng(5); m.put(boxuv(chip(ball(.1, 3, (0, 0, 0), 3), rr, (.2,) * 3, 7, .55, .9)), 'rock', '#9a9284', crease=20, dens=4)
def b_splint(m): m.put(box(.05, .04, .32, .008, 1), 'wood', '#8a6238', dens=4)
def b_netball(m): m.put(ball((.17, .13, .17), 7).noise(.03, 12), 'rope', '#c9ae78', dens=2.6); [m.put(ball(.03, 3, (np.sin(a) * .17, -.05, np.cos(a) * .17)), 'iron', '#5d6068') for a in np.linspace(0, 6.28, 6)[:-1]]
def b_net(m):
    n = 9 if fine() else 6; f = lambda u, v: A((u * 2 - 1) * np.sqrt(max(0, 1 - .5 * (v * 2 - 1) ** 2)), .10 + .16 * np.exp(-((u - .45) ** 2 + (v - .5) ** 2) * 9) + .03 * np.sin(u * 13 + v * 7), (v * 2 - 1) * np.sqrt(max(0, 1 - .5 * (u * 2 - 1) ** 2)))
    for i in range(n + 1): u = i / n; [m.put(tube([f(u, v) if k else f(v, u) for v in np.linspace(0, 1, 7)], .017, 3, 9, caps=(0, 0)), 'rope', '#d6bd88', wear=0, dens=2) for k in (0, 1)]
    [m.put(ball((.045, .035, .045), 3, p * A(1.03, 0, 1.03) + A(0, .03, 0)), 'iron', '#5d6068') for p in [f(u, v) for u in np.linspace(0, 1, 5) for v in np.linspace(0, 1, 5) if u in (0, 1) or v in (0, 1)]]
def b_cog(m): H_.gear(Sh(m), (0, 0, 0), .19, .05, None, 10, '#d0a03c')
def b_cog2(m): H_.gear(Sh(m), (0, 0, 0), .24, .06, None, 12, '#c9c4b8', mat='steel')
def b_jar(m): m.put(lathe([(.001, -.13), (.1, -.12), (.12, 0), (.08, .1), (.06, .14), (.001, .14)], 12), 'tile', '#a8532e', dens=2.4); m.put(tube([(0, .12, 0), (.03, .22, 0)], .01, 5, 3), 'rope', '#e8dcc0'); m.put(ball(.03, 3, (.03, .23, 0)), 'plain', '#ff7a1a', glow=.8)
def b_keg(m): m.put(lathe([(.1, -.15), (.13, -.06), (.13, .06), (.1, .15)], 14), 'planks', '#7a5230', dens=3, uvrot=True); [m.put(ring(.12, .012, 14, 5, 1.8, (0, y, 0)), 'iron', '#4a4c53') for y in (-.09, .09)]; [m.put(sole(.1, .1, .012, 12).move(0, y, 0), 'planks', '#5f3f26') for y in (.135, -.15)]; m.put(ball(.03, 3, (.0, .2, 0)), 'plain', '#ff7a1a', glow=.8)
def b_coal(m): boulder(m, (0, 0, 0), .16, 2, col='#3a2a26'); m.put(ball(.12, 5).noise(.03, 9), 'plain', '#ff5a12', glow=.8, wear=0)
def b_blobi(m): m.put(ball((.12, .12, .2), 6, (0, 0, .02)).noise(.02, 8), 'glaze', '#10121c', wear=0); m.put(ball((.05, .05, .09), 4, (0, .05, .07)), 'glaze', '#3a4a72', wear=0)
def b_fan(m):
    n = 11; m.put(sheet(lambda u, v: np.stack([np.sin(u * 2 * PI) * (.05 + v * .3), .012 * np.cos(u * PI * 26), np.cos(u * 2 * PI) * (.05 + v * .3)], -1), 26, 3, .008), 'cloth', '#a8322a', col2='#f2dcae', pat=lambda V: np.clip((np.hypot(V[:, 0], V[:, 2]) - .24) * 60, 0, 1), crease=20); [m.put(tube([(np.sin(a) * .3, 0, np.cos(a) * .3), (np.sin(a) * .41, 0, np.cos(a) * .41)], [.013, .001], 4, 2, caps=(0, 0)), 'steel', '#dfe4ea') for a in np.linspace(0, 6.283, n + 1)[:-1]]; m.put(ball(.03, 3), 'gold', GO)
def b_parasol(m): s = Sh(m); H_.umbrella(s, A(0, 0, 0), None, None); [setattr(p['M'], 'V', p['M'].V @ rotm('x', -PI / 2).T + A(0, -.4, 0)) for p in m.parts]
def b_log(m): m.put(tube([(0, .0, 0), (0, 1.0, 0)], [.2, .18], 12, 3, caps=(2, 2)).noise(.015, 6), 'bark', '#6b4f36', uvrot=True, dens=1.4); [m.put(sole(.17, .17, .012, 14).move(0, y, 0), 'wood', '#d0a468', dens=2.4) for y in (1.0, -.01)]; m.put(tube([(.15, .6, .05), (.34, .78, .1)], [.05, .035], 7, 2, caps=(2, 2)), 'bark', '#6b4f36'); m.put(sheet(lambda u, v: np.stack([(u - .5) * .1, .75 - v * .24, .19 + .01 * np.sin(v * 5)], -1), 2, 4, .006), 'paper', '#efe2c0', col2=RD, pat=lambda V: (np.abs(V[:, 0]) < .012) * 1.)
def b_trapo(m): jaw(m, (0, .03, 0), .34, op=1.3); m.put(tube([(.38, .02, 0), (.6, .02, .1), (.72, .02, .0)], .014, 4, 6), 'iron', '#8d9098')
def b_traps(m): jaw(m, (0, .03, 0), .34, op=.14); m.put(tube([(.38, .02, 0), (.6, .02, .1), (.72, .02, .0)], .014, 4, 6), 'iron', '#8d9098')
def b_trapbo(m): jaw(m, (0, .04, 0), .52, op=1.3, col='#7a5a3a'); [m.put(ring(.05, .016, 9, 5).rot('x', PI / 2 * (i % 2)).move(.6 + i * .08, .04, 0), 'iron', '#8d9098') for i in range(4)]
def b_trapbs(m): jaw(m, (0, .04, 0), .52, op=.14, col='#7a5a3a'); [m.put(ring(.05, .016, 9, 5).rot('x', PI / 2 * (i % 2)).move(.6 + i * .08, .04, 0), 'iron', '#8d9098') for i in range(4)]
def b_line(m):
    """a rope across the road between two pegs, X is across"""
    for q in (-1, 1): m.put(tube([(q * 1.15, -.1, 0), (q * 1.2, .42, 0)], [.05, .04], 7, 2), 'bark', '#6b4f36', dens=2); m.put(rope_coil(.055, .012, 4, 12, .012).move(q * 1.19, .24, 0), 'rope', '#e2d0a0')
    [m.put(tube([(-1.19, .27 - k * .1, 0), (0, .24 - k * .1, .03 * k), (1.19, .27 - k * .1, 0)], .012, 4, 9), 'rope', '#e8d8ac') for k in range(2)]; [m.put(ball((.026, .034, .026), 4, (x, .19, 0)), 'gold', '#c79a3e') for x in (-.7, -.2, .35, .8)]
def b_wall(m):
    """raw stone shouldered up across the road"""
    rr = np.random.default_rng(9)
    for i in range(7 if fine() else 5): n = 7 if fine() else 5; x = (i - (n - 1) / 2) * (2.3 / n); h = 1.25 - .42 * (x / 1.2) ** 2 + rr.normal() * .08; M = boxuv(chip(ball((.26, h * .62, .28), 7, (0, 0, 0), 3.2), rr, (.52, h * 1.24, .56), 10, .7, .95)).rot('z', -x * .14 + rr.normal() * .05).rot('y', rr.normal() * .3).move(x, h * .38, rr.normal() * .06); m.put(M, 'strata', mix('#8a7d68', '#6a5f50', rr.random()), crease=24, wear=1.3, dens=1.6, col2='#6b8a34', pat=lambda V, h=h: np.clip((V[:, 1] - h * .78) * 7 + noise3(V, 5) * .8, 0, 1))
    [boulder(m, (x, .08, z), k, i + 3, col='#8a7d68') for i, (x, z, k) in enumerate(((-.8, .4, .16), (.3, .45, .2), (.9, .3, .13), (-.3, .42, .12), (.7, -.4, .17), (-.6, -.4, .15)))]
def b_spike(m): rr = np.random.default_rng(2); [m.put(boxuv(tube([(x, -.1, z), (x * 1.2, h * .6, z), (x * 1.5, h, z * 1.1)], [.16, .1, .004], 6, 4).noise(.015, 8, 2, i)), 'strata', '#8a7d68', crease=24, wear=1.3, dens=2) for i, (x, z, h) in enumerate(((0, 0, 1.0), (.24, .08, .66), (-.22, .1, .72), (.06, -.22, .6)))]
def b_roots(m):
    for i, a in enumerate(np.linspace(0, 2 * PI, 7)[:-1]): d = A(np.sin(a), 0, np.cos(a)); t = A(-np.cos(a), 0, np.sin(a)); m.put(tube([d * .5 - A(0, .1, 0), d * .46 + A(0, .2, 0), d * .30 + t * .12 + A(0, .46, 0), d * .16 + t * .2 + A(0, .56, 0)], [.06, .05, .032, .005], 6, 8), 'bark', '#6a5038', uvrot=True, dens=2, col2='#6b8a34', pat=lambda V: np.clip(noise3(V, 6) - .1, 0, 1))
def b_caltrop(m):
    for d in (A(0, 1, 0), A(.94, -.33, 0), A(-.47, -.33, .82), A(-.47, -.33, -.82)): m.put(tube([A(0, .05, 0), A(0, .05, 0) + d * .15], [.022, .001], 5, 2, caps=(0, 0)), 'steel', '#c4c0b6')
def b_hook(m): m.put(tube([(0, .2, 0), (0, 0, 0), (0, -.12, .06), (0, -.1, .17), (0, .02, .19)], [.018, .02, .02, .018, .002], 6, 12), 'steel', '#d8d4c8'); m.put(ring(.035, .01, 10, 5).rot('x', PI / 2).move(0, .23, 0), 'steel', '#d8d4c8'); m.put(ball((.03, .06, .03), 4, (0, .12, 0)), 'glaze', '#c4392c')
def b_coin(m): m.put(sole(.09, .09, .022, 14).rot('x', PI / 2), 'gold', '#ffcc4d', wear=1.); m.put(ring(.075, .009, 14, 4).rot('x', PI / 2).move(0, 0, .012), 'gold', '#ffdf80')
def b_scaf(m):
    """poles and planks that stand round a tower while it is being built"""
    for x in (-1, 1):
        for z in (-1, 1): beam(m, (x * .98, 0, z * .98), (x * .98, 2.3, z * .98), .06, .06, '#a07a4c')
    for y in (.7, 1.45, 2.2): [beam(m, (-1.05, y, z * .98), (1.05, y, z * .98), .05, .05, '#a07a4c') for z in (-1, 1)]; [beam(m, (x * .98, y, -1.05), (x * .98, y, 1.05), .05, .05, '#a07a4c') for x in (-1, 1)]
    for y in (.74, 1.49): m.put(box(2.0, .04, .3, .01, 1, (0, y, .98)), 'planks', '#b08a58', dens=1.6); m.put(box(.3, .04, 2.0, .01, 1, (.98, y + .04, 0)), 'planks', '#b08a58', dens=1.6)
    beam(m, (-.98, .1, .98), (.98, 1.45, .98), .045, .04, '#8a6438'); beam(m, (.98, .1, .98), (.98, 1.45, -.98), .045, .04, '#8a6438'); ladder(m, (.5, 0, 1.25), (.5, 1.5, 1.05), .22, 7)
def b_spot(m):
    """an empty plot: set stones, a stake and a coil, waiting"""
    foot(m, .86, .12, seed=2); m.put(tube([(.3, .05, -.2), (.3, .62, -.2)], [.035, .03], 6, 2), 'wood', '#7a5a38', dens=2); m.put(extrude([(-.17, -.1), (.17, -.1), (.17, .1), (-.17, .1)], .03, .008).move(.3, .56, -.16), 'planks', '#a07a4c', dens=2.6); m.put(tube([(.3, .5, -.135), (.3, .59, -.135)], .012, 5, 2), 'gold', GO); m.put(box(.1, .022, .02, .004, 1, (.3, .60, -.135)), 'gold', GO); m.put(box(.05, .06, .03, .006, 1, (.3, .62, -.135)), 'gold', GO); m.put(rope_coil(.11, .022, 3, 16, .02).move(-.28, .1, .22), 'rope', '#c9ab74'); [m.put(box(.5, .07, .1, .012, 1).rot('y', .5).move(-.2, .12 + i * .07, -.25 + .03 * i), 'planks', '#8a6a48', dens=2) for i in range(2)]
def b_hold(m):
    """cords drawn tight round someone"""
    [m.put(ring(R_, .022, 18, 5, 1., (0, y, 0)).rot('x', t).rot('z', u), 'rope', '#d6bd88', dens=2) for R_, y, t, u in ((.36, .3, .2, .1), (.42, .5, -.15, .2), (.44, .72, .1, -.2), (.4, .95, -.2, .1), (.3, 1.15, .1, .1))]; [m.put(tube([(np.sin(a) * .4, .22, np.cos(a) * .4), (np.sin(a + .6) * .46, .65, np.cos(a + .6) * .46), (np.sin(a + 1.2) * .26, 1.2, np.cos(a + 1.2) * .26)], .018, 4, 7), 'rope', '#d6bd88', dens=2) for a in np.linspace(0, 6.283, 8)[:-1]]; [m.put(ball(.04, 3, (np.sin(a) * .44, .2, np.cos(a) * .44)), 'iron', '#5d6068') for a in np.linspace(0, 6.283, 7)[:-1]]
def b_plinth(m):
    """the turning stone the heroes stand on"""
    m.put(lathe([(.001, 0), (.98, 0), (1.0, .05), (.97, .1), (.9, .13), (.9, .25), (.94, .28), (.94, .33), (.86, .36), (.001, .36)], 40), 'masonry', '#8d8578', dens=1.6, wear=1.); m.put(ring(.9, .022, 40, 6).rot('x', PI / 2 * 0).move(0, .3, 0), 'gold', GO); m.put(ring(.72, .014, 40, 5).move(0, .362, 0), 'gold', GO)
    for i in range(12): a = i / 12 * 2 * PI; m.put(box(.1, .012, .05, .004, 1).move(.8, .366, 0).rot('y', a), 'gold', GO); m.put(box(.05, .09, .12, .012, 1).move(.905, .19, 0).rot('y', a + .13), 'rock', '#6f675c', dens=2, wear=1.)
def b_iron(m): boulder(m, (0, 0, 0), .06, 4)
def b_crowf(m): pass
def _wave(m, prof, W, deep, light, foam, nfoam, seed=0, tall=1., glow=.16):
    """water standing up and leaning over the road: X across, Z the way it runs"""
    r = np.random.default_rng(seed); prof = np.array(prof, float); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(prof, axis=0), axis=1))]; L /= L[-1]
    def f(u, v):
        z, y = np.interp(v, L, prof[:, 0]), np.interp(v, L, prof[:, 1]); x = (u * 2 - 1); e = 1 - np.abs(x) ** 3.2 * .72; k = 1 + .07 * np.sin(u * 17 + seed) + .05 * np.sin(u * 31 + 2); bow = -.34 * x ** 2
        return np.stack([x * W * (1 - .06 * v), y * e * k, z * (.55 + .45 * e) + bow + .035 * np.sin(u * 23 + v * 6)], -1)
    lo = not fine(); M = sheet(f, 17 if lo else 30, 11 if lo else 20, .05); ym = prof[:, 1].max()
    m.put(M, 'glaze', deep, col2=foam, pat=lambda V: np.clip((V[:, 1] / ym - .72) * 3.2 + .9 * noise3(V * A(1.6, .55, 1.6), 5, seed), 0, 1) ** 1.5 + np.clip(noise3(V * A(3.4, .5, 3.4), 6, seed + 3) * 2.4 - .5, 0, .75), vary=.12, wear=0, crease=85)
    top = prof[prof[:, 1].argmax()]; tip = prof[len(prof) * 3 // 5]
    for i in range(nfoam // 2 if lo else nfoam):
        x = r.uniform(-1, 1); e = 1 - abs(x) ** 3.2 * .72; q = r.random(); base = i % 3 == 0; p = A(x * W, r.uniform(.02, .09), prof[-1, 0] + r.uniform(-.05, .14) - .34 * x ** 2) if base else A(x * W * .96, (top[1] * (1 - q) + tip[1] * q) * e * r.uniform(.94, 1.04), (top[0] * (1 - q) + tip[0] * q) * (.55 + .45 * e) - .34 * x ** 2 + r.uniform(-.03, .05)); g = r.uniform(.028, .078) * (1.1 if base else 1) * tall * (1.3 if lo else 1)
        m.put(ball((g * 1.2, g * .85, g), 2 if lo else 3, p).noise(.012, 14, 2, i), 'plain', foam, wear=0, vary=.04, glow=glow)
def b_wave(m): _wave(m, [(-.62, .0), (-.42, .16), (-.22, .42), (-.02, .66), (.16, .78), (.34, .76), (.46, .64), (.48, .53), (.40, .56), (.30, .56), (.20, .46), (.16, .30), (.22, .13), (.38, .0)], 1.22, '#2b8794', '#7fd0d2', '#eef8f8', 120, 1)
def b_waveink(m): _wave(m, [(-.62, .0), (-.42, .14), (-.22, .36), (-.02, .56), (.16, .66), (.34, .63), (.46, .52), (.48, .42), (.40, .45), (.30, .46), (.20, .38), (.16, .25), (.22, .11), (.38, .0)], 1.22, '#0b0e18', '#18213a', '#1d2947', 70, 2, 1., 0.)
def b_cata(m): _wave(m, [(-.55, .0), (-.46, .55), (-.36, 1.1), (-.22, 1.52), (-.02, 1.72), (.18, 1.70), (.30, 1.55), (.33, 1.35), (.32, 1.0), (.33, .65), (.37, .3), (.47, .0)], 1.3, '#2f90a0', '#9fdfe0', '#f0f9f9', 190, 3, 1.3)
BITS = [one('b_' + n, f) for n, f in dict(bolt=b_bolt, arrow=b_arrow, stone=b_stone, rock=b_rock, chip=b_chip, splint=b_splint, netball=b_netball, net=b_net, cog=b_cog, cog2=b_cog2, jar=b_jar, keg=b_keg, coal=b_coal, ink=b_blobi, fan=b_fan, parasol=b_parasol, log=b_log, trapo=b_trapo, traps=b_traps, trapbo=b_trapbo, trapbs=b_trapbs, line=b_line, wall=b_wall, spike=b_spike, roots=b_roots, caltrop=b_caltrop, hook=b_hook, coin=b_coin, scaf=b_scaf, spot=b_spot, hold=b_hold, plinth=b_plinth).items()]; WAVES = [one('b_' + n, f) for n, f in dict(wave=b_wave, waveink=b_waveink, cata=b_cata).items()]
if __name__ == '__main__': ms = [make(f, (1., .5), (64, 32)) for f in BITS]; print([(m.name, [len(d['F']) for d in l]) for m, l in ms], pack('../assets/bits.pc', ms))
if __name__ == '__main__': ms = [make(f, (1., .5), (64, 32)) for f in WAVES]; print([(m.name, [len(d['F']) for d in l]) for m, l in ms], pack('../assets/f_waves.pc', ms))
