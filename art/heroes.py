"""The eleven heroes, rebuilt in the round from their Parcade looks."""
from people import *
GOLD = '#d8a93e'; INK = '#121114'
def sniper():
    m = Man('sniper', extra=[('tail0', 'head', (0, 1.0, -.27)), ('tail1', 'tail0', (0, .96, -.36))]); s = m
    m.head('fair', brow=.9, browc='#1b130f', eye=(.31, .023, .047)); H, R = m.H, m.R
    # watch cap, ribbed cuff, knot
    cap = ball((R[0] * 1.075, R[1] * 1.06, R[2] * 1.08), 8, H + A(0, .012, -.004), 2.3); cap.V = np.c_[cap.V[:, 0], np.maximum(cap.V[:, 1], H[1] + .045), cap.V[:, 2]]; s.put(cap, 'knit', '#23232a', 'head')
    n = seg(60, 20); s.put(lathe([(R[0] * 1.06, H[1] + .02), (R[0] * 1.125, H[1] + .035), (R[0] * 1.13, H[1] + .085), (R[0] * 1.07, H[1] + .105)], n, (1, 1.0), None).warp(lambda V: V + np.c_[V[:, 0], 0 * V[:, 0], V[:, 2]] * (.012 * np.cos(np.arctan2(V[:, 0], V[:, 2]) * 30))[:, None]), 'knit', '#1b1b21', 'head')
    # face cloth to under the eyes, with folds, and its tail
    s.put(lathe([(R[0] * .62, H[1] - .235), (R[0] * .93, H[1] - .19), (R[0] * 1.055, H[1] - .10), (R[0] * 1.045, H[1] - .055), (R[0] * 1.0, H[1] - .05)], 28, (1, 1.0), (5, .02, .5)), 'cloth', '#191a20', 'head')
    s.put(ball((.045, .04, .04), 4, H + A(0, -.03, -R[2] * 1.05)), 'cloth', '#15161b', 'head')
    for q in (-1, 1): s.put(sheet(lambda u, v: np.stack([q * .02 + (u - .5) * .05 + q * v * .05, H[1] - .03 - v * .08 + .01 * np.sin(v * 7), -R[2] * 1.06 - v * .2], -1), 3, 7, .01), 'cloth', '#1d1e25', w=chain(['tail0', 'tail1'], [(0, 1.0, -.27), (0, .96, -.36), (0, .92, -.5)], .05))
    # brass scope ring over one eye
    p, nn = m.onhead(-.30, -.055, .02, True); s.put(ring(.062, .009, 22, 6, 1.6).rot('x', PI / 2).rot('y', -.30).move(*p), 'gold', '#d9b04a', 'head'); s.put(band(R[0] * 1.03, .014, .008, 26, (1, 1), H + A(0, .0, 0)), 'leather', '#3b2a1c', 'head')
    m.torso('#4a5361', 'cloth', fold=None, grad=(.75, 1.05)); m.belt(m.hy + .02, '#2a221c'); 
    # collar, harness, chest pouch with bolts, rope bag, steel eight
    s.put(ring(.085, .032, 16, 6, 1.1, (0, m.ny - .002, 0), (1.05, 1)), 'cloth', '#1a1b21', 'chest')
    m.strap(-.9, m.sy - .02, .9, m.hy + .06, '#20201f', .034); m.strap(.9, m.sy - .02, -.9, m.hy + .06, '#20201f', .034)
    for a in (-.32, 0, .32): m.pouch(a, m.cy + .045, (.052, .066, .032), '#5b606b', 'cloth', 'chest')
    m.pouch(1.5, m.hy - .01, (.085, .1, .055), '#666c78', 'cloth'); m.pouch(-1.55, m.hy - .015, (.075, .09, .05), '#4b4f59', 'cloth')
    p, _ = m.on(.55, m.hy - .02, .03); s.put(ring(.017, .005, 12, 5).rot('x', PI / 2).move(*p) + ring(.021, .005, 12, 5).rot('x', PI / 2).move(*(p + A(0, -.038, 0))), 'steel', '#c9ccd2', 'hips')
    # grey pack with a rolled blanket and a quiver of black bolts
    b = A(0, m.sy - .085, -.175); s.put(box(.21, .22, .1, .035, 3, b, 3), 'cloth', '#7b818d', 'chest', grad=(.72, 1.06)); s.put(box(.215, .09, .108, .03, 3, b + A(0, .075, -.004), 2), 'cloth', '#6a707c', 'chest')
    for q in (-1, 1): s.put(box(.018, .16, .012, .004, 1, b + A(q * .055, -.03, -.055)), 'leather', '#33261c', 'chest'); s.put(box(.026, .02, .014, .004, 1, b + A(q * .055, .02, -.06)), 'gold', '#b98f3e', 'chest')
    s.put(tube([b + A(-.13, .135, 0), b + A(.13, .135, 0)], .045, 12, 5, caps=(2, 2)), 'knit', '#4d5560', 'chest'); s.put(ring(.047, .007, 12, 5, 1.6).rot('z', PI / 2).move(*(b + A(.07, .135, 0))) + ring(.047, .007, 12, 5, 1.6).rot('z', PI / 2).move(*(b + A(-.07, .135, 0))), 'leather', '#2c2119', 'chest')
    q0 = b + A(-.135, .0, -.01); s.put(tube([q0 + A(.02, -.12, 0), q0 + A(-.02, .11, 0)], [.036, .042], 10, 3, caps=(1, 2)), 'leather', '#3a2a1e', 'chest')
    for i in range(5): d = A(np.sin(i * 1.9) * .018, .11, np.cos(i * 1.9) * .018); s.put(tube([q0 + d + A(-.02, 0, 0), q0 + d + A(-.032, .07, 0)], .0055, 5, 2), 'wood', '#1c1a1c', 'chest'); [s.put(box(.003, .035, .026, .001).rot('y', k * PI / 3).move(*(q0 + d + A(-.032, .055, 0))), 'feather', '#c9c4b8', 'chest') for k in range(3 if fine() else 1)]
    m.arms('#4a5361', 'cloth', cuff=dict(col='#33363f', l=.045)); m.hands('#1a1a1e'); m.legs('#2b2d35', blouse=.12); m.boots('#4a3020', '#1a1410', h=.13, lace='#a08a62')
    for nm, q in (('L', 1), ('R', -1)): s.put(ring(.078, .011, 14, 5, 1.8).move(m.lx * q, m.hy - .09, .003), 'leather', '#20201f', 'leg' + nm); s.put(box(.06, .055, .03, .012, 2).move(m.lx * q * 1.04, m.knee, .062), 'leather', '#3a3c44', 'shin' + nm)
    crossbow(s, 'propR', m.m.joint('propR')); return m.m
def crossbow(s, bone, at, L=.98):
    """black as a crow, long as he is. It points along +Z from his grip"""
    P = lambda *a: A(*a) + at; k = 'wood'; c = '#201d20'
    s.put(tube([P(0, -.012, -.27), P(0, .012, -.14), P(0, .03, .05), P(0, .034, .34), P(0, .034, .66)], [.036, .026, .026, .024, .02], 8, 9, flat=1.25, up=(1, 0, 0)), k, c, bone, vary=.1); s.put(box(.052, .1, .035, .014, 2, P(0, -.02, -.285)), 'gold', '#a9853c', bone)
    s.put(tube([P(0, .0, .0), P(0, -.055, -.03)], [.017, .02], 7, 3), 'leather', '#3b2a1e', bone); s.put(tube([P(0, -.0, .03), P(0, -.032, .045), P(0, -.03, .015)], .005, 5, 6), 'gold', '#c79c44', bone)
    s.put(box(.018, .012, .62, .004, 1, P(0, .062, .33)), 'steel', '#4a4d55', bone); s.put(box(.05, .036, .05, .01, 2, P(0, .055, .02)), 'iron', '#2b2c33', bone)
    # limbs: black horn with gold bands, swept back
    for q in (-1, 1): s.put(tube([P(0, .044, .63), P(q * .12, .05, .635), P(q * .25, .052, .57), P(q * .345, .05, .455), P(q * .36, .05, .42)], [.026, .024, .018, .012, .009], 7, 10, flat=.62, up=(0, 1, 0)), 'glaze', '#1c1a1f', bone, vary=.12); s.put(ring(.023, .006, 10, 5, 1.8).rot('z', PI / 2).move(*P(q * .13, .05, .632)) + ring(.013, .005, 9, 5, 1.6).rot('x', PI / 2).move(*P(q * .345, .05, .45)), 'gold', GOLD, bone); s.put(tube([P(q * .355, .052, .43), P(0, .066, .06)], .0045, 5, 2), 'rope', '#d9cdb0', bone)
    s.put(ring(.03, .006, 12, 5).rot('x', PI / 2).move(*P(0, .03, .7)), 'iron', '#33343b', bone)
    # brass sight
    s.put(tube([P(0, .115, -.06), P(0, .115, .12)], [.019, .023], 12, 3, caps=(2, 2)), 'gold', '#c79c44', bone); s.put(tube([P(0, .115, .118), P(0, .115, .126)], .0185, 12, 2, caps=(2, 2)), 'glaze', '#2b4a55', bone); [s.put(box(.012, .035, .014, .003, 1, P(0, .088, z)), 'gold', '#a9853c', bone) for z in (-.02, .08)]
    # the bolt, ready
    s.put(tube([P(0, .078, .08), P(0, .078, .66)], .0075, 6, 2), 'wood', '#6b4a2c', bone); s.put(tube([P(0, .078, .66), P(0, .078, .74)], [.017, .001], 6, 2, caps=(2, 0)), 'steel', '#dfe3ea', bone)
    s.put(strap([P(0, -.02, -.22), P(.05, -.11, .0), P(.02, -.07, .34), P(0, .012, .5)], [(1, 0, 0)] * 4, .022, .006, 9), 'leather', '#6b4a2c', bone)
def ken():
    m = Man('ken', extra=capebones(.56, -.13, 3, .15) + [('fea', 'head', (.24, 1.12, -.08))]); s = m
    m.head('fair', brow=.3, browc='#4a2c1a', stub='#b98a68', top=.1); H, R = m.H, m.R
    # wide flat brim, creased low crown, red band, feather
    y = H[1] + .10; br = lambda V: np.c_[V[:, 0], V[:, 1] + .10 * (V[:, 0] / .42) ** 2 - .03 * (np.abs(V[:, 2]) / .4) ** 2 + .012 * np.sin(np.arctan2(V[:, 0], V[:, 2]) * 3), V[:, 2]]
    s.put(lathe([(.18, y - .012), (.36, y - .016), (.425, y - .002), (.43, y + .010), (.36, y + .008), (.18, y + .014)], 40, (1.0, .92), sm=False).warp(br), 'leather', '#5b3a24', 'head', crease=70)
    cr = lathe([(.272, y - .01), (.28, y + .05), (.272, y + .15), (.25, y + .215), (.18, y + .235), (.001, y + .225)], 30, (1, .97), m=14); cr.V[:, 1] -= .05 * np.exp(-(cr.V[:, 0] / .05) ** 2) * (cr.V[:, 1] > y + .12) + .03 * np.exp(-((np.abs(cr.V[:, 0]) - .13) / .05) ** 2) * np.exp(-((cr.V[:, 2] - .17) / .07) ** 2) * (cr.V[:, 1] > y + .1); s.put(cr, 'leather', '#63402a', 'head', crease=75)
    s.put(band(.279, .046, .012, 32, (1, .97), (0, y + .03, 0)), 'cloth', '#b32a22', 'head'); s.put(ball((.03, .026, .02), 4, (.1, y + .036, -.25)) + tube([(.1, y + .03, -.25), (.13, y - .0, -.3), (.12, y - .05, -.33)], [.016, .014, .01], 5, 5, flat=.4), 'cloth', '#a0241d', 'head')
    f = feather(.26, .034, .3); f.rot('x', -1.0).rot('y', -.7).move(.225, y + .05, -.07); s.put(f, 'feather', '#e8e2d4', 'fea', col2='#8c2a1e', pat=lambda V: np.clip((V[:, 1] - y - .15) * 14, 0, 1)); s.put(ball(.011, 3, (.228, y + .055, -.06)), 'gold', GOLD, 'head')
    s.put(lathe([(R[0] * .7, H[1] - .16), (R[0] * 1.03, H[1] - .06), (R[0] * 1.05, H[1] + .1)], 20, (1, 1), None, (1.75, 4.53)), 'hair', '#4a2c1a', 'head', uvrot=True)
    m.torso('#8a5a34', 'leather', fold=(7, .03, 1), grad=(.7, 1.08)); m.belt(m.hy + .015, '#3a2416', buckle=GOLD, w=.052)
    # stitched yoke with fringe, lacing, horn, rope, satchel
    s.put(lathe([(.172, m.sy - .075), (.176, m.sy - .05), (.15, m.sy + .012), (.085, m.ny)], 22, (1.12, .92)), 'leather', '#74492a', 'chest')
    if fine():
        for i in range(26): a = i / 26 * 2 * PI; p, n = m.on(a, m.sy - .068, .022); s.put(tube([p, p + A(0, -.035, 0) + n * .004, p + A(np.sin(i * 7) * .006, -.06 - .012 * (i % 3), 0)], [.007, .006, .002], 4, 3), 'leather', '#a5713f', 'chest', wear=0)
    for i in range(4): p, _ = m.on(0, m.cy + .01 + i * .03, .012); s.put(tube([p + A(-.022, 0, 0), p + A(.022, .02, .003)], .0055, 5, 2) + tube([p + A(.022, 0, 0), p + A(-.022, .02, .003)], .0055, 5, 2), 'rope', '#e2cfa0', 'chest')
    m.strap(-1.0, m.sy, 1.3, m.hy + .03, '#3a2416', .036); s.put(fuzz(ring(.066, .036, 26, 10, 1.2, (0, m.ny + .006, 0), (1.15, 1.05)), .016), 'fur', '#6d4a30', 'chest')
    p, n = m.on(1.45, m.hy - .0, .05); s.put(tube([p + A(-.01, .06, -.03), p + A(.02, .0, 0), p + A(.02, -.05, .05)], [.03, .024, .006], 9, 7, caps=(2, 1)), 'glaze', '#e4d3ac', 'hips', col2='#7a5a38', pat=lambda V: np.clip((V[:, 1] - p[1] + .02) * 10, 0, 1))
    p, n = m.on(-1.45, m.hy - .03, .045); s.put(rope_coil(.062, .013, 4, 18, .012).rot('z', PI / 2).rot('y', 0).move(*(p + A(.02, 0, 0))), 'rope', '#c9ab74', 'hips')
    m.pouch(-.6, m.hy - .02, (.055, .06, .035), '#6b4426'); m.pouch(.55, m.hy - .02, (.05, .055, .035), '#6b4426')
    # the net, rolled on his back, lead sinkers hanging
    b = A(0, m.sy - .04, -.19); s.put(tube([b + A(-.19, -.06, 0), b + A(0, 0, -.015), b + A(.19, .06, 0)], [.06, .068, .06], 12, 9, caps=(2, 2)), 'rope', '#b99d68', 'chest', dens=1.2, uvrot=True)
    if fine():
        for i in range(7): t = (i - 3) / 3.2; c = b + A(t * .18, t * .06, -.012); s.put(ring(.066, .006, 12, 4).rot('z', PI / 2 + .4).move(*c), 'rope', '#8f7446', 'chest')
    for x in (-.16, -.08, .1, .17): s.put(tube([b + A(x, x * .3 - .05, -.02), b + A(x * 1.05, x * .3 - .14, -.03)], .004, 4, 3), 'rope', '#b99d68', 'cape0'); s.put(ball((.016, .02, .016), 3, b + A(x * 1.05, x * .3 - .155, -.03)), 'iron', '#5d6068', 'cape0')
    # duster: split tails
    m.skirt('#6b4529', 'leather', m.hy - .17, m.hy + .02, .205, .158, (PI * .28, PI * 1.72), (7, .06, 1.2))
    m.arms('#8a5a34', 'leather', cuff=dict(col='#d8c29a', mat='fur', r=1.35, l=.05, at=.9)); m.hands('#1b1716'); m.legs('#2c241f', 'leather'); m.boots('#4b2f1d', '#1f140d', h=.125, trim=('#cdb891', 'fur'), heel=.02)
    return m.m
HEROES = dict(sniper=sniper, ken=ken)
if __name__ == '__main__':
    import sys, time
    names = sys.argv[1:] or list(HEROES); t = time.time()
    for n in names:
        md, lods = make(HEROES[n]); print(n, [(len(d['V']), len(d['F'])) for d in lods], pack(f'../assets/h_{n}.pc', [(md, lods)]), round(time.time() - t, 1))
