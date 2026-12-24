// What each place does on its own: the thing you can tap, what closes the second road until halfway, spray at the foot of
// the falls, and how each boss comes in. Drawing only; the rules are in sim.js.
import { C } from './fx.js'; import { models } from './assets.js'; import { Surge } from './surge.js';
const { sin, cos, random, floor, atan2, hypot, max, min, abs, PI } = Math, rnd = (a, b) => a + (b - a) * random(), lerp = (a, b, t) => a + (b - a) * t;
const row = (B) => { const r = B.G.row(); B.mat(r, 0, 0, 1, 0, 1, 0, 1); return r; };
// ---- the closed road: a heap of something across it, gone in a cloud when the road opens
function close(B, kinds, tint, dust) {
  const R = B.W.roads.b; if (!R || B.s.turned || B.o.live === 0) return; const b = B.W.h.bounds; const i = R.findIndex((p) => p[0] > b[0] + 1.6 && p[0] < b[1] - 1.6 && p[2] > b[2] + 1.2 && p[2] < b[3] - .9); if (i < 0) return; const p = R[i], q = R[Math.min(R.length - 1, i + 2)], d = hypot(q[0] - p[0], q[2] - p[2]) || 1, dx = (q[0] - p[0]) / d, dz = (q[2] - p[2]) / d; const L = {}; let n = 0;
  for (const [k, s, o, a, y = 0] of kinds) { const x = p[0] - dz * o + dx * a, z = p[2] + dx * o + dz * a; (L[k] ??= []).push([x, B.W.y(x, z) + y - .06, z, s, n++ * 2.1, 0, tint[0], tint[1], tint[2]]); }
  B.heap = { list: Object.entries(L).map(([k, l]) => { const c = B.G.batch(k, l.length, { still: true, lod: 0, shLod: 1 }); c.begin(); for (const [x, y, z, s, yaw, , r, g, u] of l) c.add(x, y, z, s, yaw, 0, 0, null, [r, g, u, 1]); c.end(); return c; }), x: p[0], z: p[2], dust }; B.G.staticDirty = true;
}
function open(B) { const h = B.heap; if (!h) return; B.heap = null; for (const b of h.list) B.G.drop(b); B.G.staticDirty = true; for (let i = 0; i < 3; i++) B.fx.dust(h.x + rnd(-1, 1), h.z + rnd(-1, 1), 10, 1.8, h.dust); B.debris(h.x, B.y(h.x, h.z) + .5, h.z, 14, 'b_chip', 1.6, 1.5); B.kick(.3); B.sfx('crash', h.x, h.z, .9); B.sfx('roll', h.x, h.z, .7); }
const spray = (P, big = 1) => (B, dt) => { if (B.low) return; for (const [x, y, z, w] of P) if (random() < dt * 9 * big) B.fx.puff(x + rnd(-w, w), y + rnd(0, .3), z + rnd(-.2, .5), { vx: rnd(-.3, .3), vy: rnd(.3, .9) * big, vz: rnd(.2, .8), L: 2.4, s: .35 * big, s1: 1.1 * big, c: '#eef6f8', a: .28, k: floor(random() * 4), sp: .2, fi: .25, fo: .6 }); };
const ROCKS = [['rock0', .85, -.9, 0], ['rock1', .95, .1, .1], ['rock2', .8, 1.0, -.1], ['rock1', .6, -.4, .5, .45], ['rock0', .6, .55, -.3, .5], ['rock2', .5, -1.3, .5]];
// ---- bosses come in, each in their own way
const enter = {
  juno(B, f) { f.fall = { t: 0, T: .75, h: 9, f: () => { B.kick(.7); B.fx.dust(f.x, f.z, 26, 2.6); B.debris(f.x, f.y + .2, f.z, 12, 'b_chip', 1.3, 1); B.sfx('crash', f.x, f.z, .9); B.sfx('thump', f.x, f.z, 1); if (f.has('roar')) f.once('roar'); } }; for (let i = 0; i < 2; i++) B.after.push({ t: 1.5 + i * .42, f: () => { B.kick(.3); B.fx.dust(f.x, f.z, 10, 1.8); B.sfx('thump', f.x, f.z, 1); } }); },
  snapper(B, f) { f.once('wake', 0, 0, 1); for (let i = 0; i < 9; i++) B.after.push({ t: i * .28, f: () => { B.kick(.24); B.fx.dust(f.x + rnd(-1.4, 1.4), f.z + rnd(-1.2, 1.2), 6, 1.6, '#8a7a5a'); B.debris(f.x + rnd(-1, 1), f.y + 1.2, f.z + rnd(-.6, .6), 2, 'b_chip', 1.2, .8); if (i % 3 === 0) B.sfx('crash', f.x, f.z, .6); } }); },
  otto(B, f) { f.fall = { t: 0, T: .9, h: -2.6, up: 1 }; for (let i = 0; i < 6; i++) B.after.push({ t: i * .16, f: () => { B.debris(f.x + rnd(-.6, .6), B.y(f.x, f.z) + .1, f.z + rnd(-.6, .6), 4, 'b_chip', 1.5, 1); B.fx.dust(f.x, f.z, 9, 1.7, '#9a8468'); } }); B.kick(.5); B.sfx('crash', f.x, f.z, 1); for (let i = 0; i < 4; i++) B.after.push({ t: i * .5, f: () => { B.fx.sparks(f.x, f.y + 1.2, f.z, 20, '#ffb050', 5); B.fx.flash(f.x, f.y + 1.4, f.z, 1.6, '#ffb060', .2); B.fx.dust(f.x, f.z, 8, 1.6); B.sfx('clang', f.x, f.z, .9); } }); },
  vesper(B, f) { B.lampDip = 2.6; B.sfx('blow', f.x, f.z, 1); for (let i = 0; i < 26; i++) B.after.push({ t: random() * 2.4, f: () => B.fx.puff(f.x + rnd(-2, 2), f.y + rnd(2, 5), f.z + rnd(-1.5, 1.5), { L: 2.6, s: .07, s1: .02, c: '#ffe2a0', k: C.glow, add: 1, vy: -1.2, sway: .6 }) }); },
  boiler(B, f) { const top = [f.x, f.y + 2.4, f.z]; for (let i = 0; i < 3; i++) B.after.push({ t: .2 + i * .45, f: () => { B.fx.bolt([f.x + rnd(-3, 3), 16, f.z - 5], top, '#e6f4ff', .2); B.G.post.flash = [.2, .22, .28]; B.after.push({ t: .08, f: () => (B.G.post.flash = [0, 0, 0]) }); B.fx.sparks(...top, 22, '#cfe8ff', 6); B.kick(.4); B.sfx('thunder', f.x, f.z, 1); for (let k = 0; k < 5; k++) B.fx.puff(f.x + rnd(-.6, .6), f.y + 1.6, f.z + rnd(-.6, .6), { vy: rnd(1, 2.4), L: 1.8, s: .3, s1: 1.1, c: '#f2f4f4', a: .6, k: floor(random() * 4), sp: 1 }); } }); },
};
const on = (e, B) => { if (e.ev === 'boss') { const go = (n) => B.after.push({ t: .001, f: () => { const f = B.fig.get(e.id); if (f) enter[e.k]?.(B, f); else if (n) go(n - 1); } }); go(6); } else if (e.ev === 'turn') open(B); else if (e.ev === 'relight') B.lampDip = 0; };
const lamps = (B, dt) => { if (B.lampDip > 0) { B.lampDip -= dt; B.W.lampK = B.lampDip > .4 ? .12 + .2 * (random() < .12) : 1 - B.lampDip * 2; if (B.lampDip <= 0) B.W.lampK = 1; } };
export const HOOKS = {
  larchfall: { start(B) { close(B, [...ROCKS, ['rock0', .7, .3, -.7], ['rock1', .5, -.8, -.6]], [1.9, 2.05, 2.25], '#f4f8ff'); }, on, frame: lamps },
  rootwater: {
    start(B) { close(B, [...ROCKS, ['fern0', 1.2, -.9, .6], ['fern0', 1.1, .8, .6], ['bush2', .8, 0, -.7]], [.84, .95, .8], '#9a8a68'); const M = B.s.M.bossAt; if (M && B.o.live && !B.s.E.some((e) => e.k === 'snapper')) B.hill = { x: M[0], z: M[1] }; },
    on(e, B) { on(e, B); if (e.ev === 'boss' && B.hill) { B.hill.f?.free(); B.hill = null; } },
    frame(B, dt) {
      lamps(B, dt); spr1(B, dt); const h = B.hill; if (h) { if (!h.f) { h.f = B.figure('snapper'); if (h.f) { h.f.x = h.f.px = h.x; h.f.z = h.f.pz = h.z; h.f.yaw = 2.2; h.f.y = B.W.y(h.x, h.z) - .34; } else B.hill = null; } if (h.f) { h.f.hold('wake', .02 + .012 * sin(B.t * .7)); h.f.draw(0, [0, 0, 0, 0]); } }
      if (B.turned && (B.rise ?? 0) < 1) { B.rise = min(1, (B.rise ?? 0) + dt / 9); for (const w of B.W.waters) if (w.kind !== 'fall') { w.m.matrix.makeTranslation(0, .19 * B.rise, 0); w.m.matrixWorld.copy(w.m.matrix); } }
      if (B.damT >= 0) { B.damT += dt; const t = B.damT - .3, u = t / 1.7; if (u > 1) { B.damT = -1; B.dam?.free(); B.dam = null; } else if (u > 0) { const k = min(1, u * 5) * min(1, (1 - u) * 2.6), z = -11 + t * 5.6; B.dam ??= new Surge(B, 'cataract', { half: 6.4, tall: 1.62, long: 1.25, cols: 49 }); B.dam.alpha = min(1, (1 - u) * 4); B.dam.set((d) => ({ x: -.4, z: z + d, dx: 0, dz: 1 }), () => .16 + .19 * (B.rise || 0), B.t, k, 9); for (let i = 0; i < 9; i++) { const x = -.4 + rnd(-6, 6); if (random() < dt * 17) B.fx.puff(x, .5 + .7 * k, z - abs(x) * .12, { L: .6, s: .26, s1: .7, c: '#e8f6f8', a: .5, k: floor(random() * 4), vz: rnd(.6, 2), vy: rnd(.6, 1.8), g: 5, sp: 2 }); if (random() < dt * 20) B.fx.splash(x, .8, z + .3 - abs(x) * .12, 3, '#dff2f4', .8); } } }
    },
    tap(e, B) { if (e.k !== 'dam') return; B.damT = 0; B.sfx('dam', -.4, -10, 1); B.kick(.25); for (let i = 0; i < 46; i++) B.after.push({ t: i * .022, f: () => { const x = -.4 + rnd(-1.2, 1.2); B.fx.puff(x, 5.0, -11.7, { vx: rnd(-.6, .6), vy: rnd(-.5, .6), vz: rnd(1.4, 2.6), g: 8, L: 1, s: .4, s1: .9, c: '#e8f6f8', a: .9, k: floor(random() * 4), sp: 1.5 }); B.fx.puff(x, 5, -11.6, { vx: rnd(-1, 1), vz: rnd(2, 4), vy: rnd(0, 1), g: 9, L: .9, s: .08, c: '#ffffff', k: C.drop, dir: 1 }); } }); },
    tapfx(e, B) { surge(B, e.x, e.z); },
  },
  mine: {
    start(B) { close(B, ROCKS, [.72, .7, .7], '#8a7a6a'); B.cartRow = row(B); B.cartT = -1; }, on, stop(B) { B.G.freeRow(B.cartRow); },
    tap(e, B) { if (e.k === 'cart') { B.cartT = 0; B.sfx('cart', 0, 0, 1); } },
    tapfx(e, B) { B.fx.sparks(e.x, B.y(e.x, e.z) + .2, e.z, 7, '#ffc070', 4); B.fx.dust(e.x, e.z, 3, 1.1); if (random() < .3) B.kick(.12); },
    frame(B, dt) {
      const P = B.s.o.world.tap?.path; if (!P || B.o.live === 0) return; let x, z, yaw, y; if (B.cartT >= 0) { B.cartT += dt; const u = max(0, (B.cartT - .5) / .13), i = floor(u); if (i >= P.length - 1) { const over = (u - P.length + 1) * .13; [x, z] = P[P.length - 1]; const [a, b] = P[P.length - 2]; yaw = atan2(x - a, z - b); z += over * 5.2; y = B.W.y(P[P.length - 1][0], P[P.length - 1][1]) + over * 1.2 - over * over * 9; if (over > 1.3) { B.cartT = -1; return; } } else { const [a, b] = P[i], [c, d] = P[i + 1]; const f = u - i; x = lerp(a, c, f); z = lerp(b, d, f); yaw = atan2(c - a, d - b); y = B.W.y(x, z) + abs(sin(B.cartT * 34)) * .03; if (u > 0 && random() < dt * 40) B.fx.sparks(x + rnd(-.3, .3), y + .08, z, 1, '#ffd08a', 3); } } else if (B.s.tapCd < 3) { [x, z] = P[0]; yaw = atan2(P[1][0] - x, P[1][1] - z); y = B.W.y(x, z); z -= B.s.tapCd * .7; } else return;
      B.put(B.batch('mcart', 3), x, y + .03, z, 1.12, yaw + CART, 0, B.cartRow, [0, 0, 0, 0]);
    },
  },
  row: {
    start(B) { close(B, [['crate', 1.2, -.8, 0], ['crate', 1.1, .2, .15], ['barrel', 1.1, 1.0, 0], ['crate', .9, -.3, .1, .62], ['barrel', 1, -1.4, .3], ['crate', .9, .7, -.5]], [1, 1, 1], '#a89a88'); B.rk = []; }, on,
    tap(e, B) { if (e.k !== 'rocket') return; const w = B.s.o.world.tap; for (let i = 0; i < 5; i++) B.rk.push({ t: -i * .22, x0: w.x + (i - 2) * .22, z0: w.z, y0: B.W.y(w.x, w.z) + 1.2, x1: e.x + [0, 1.3, -1.1, .4, -.6][i], z1: e.z + [0, .3, .8, -1.2, -.7][i] }); B.sfx('rocket', w.x, w.z, 1); },
    tapfx(e, B) { const y = B.y(e.x, e.z) + .7; B.firework(e.x, y, e.z, .62); B.fx.boom(e.x, B.y(e.x, e.z), e.z, .55); B.kick(.12); },
    frame(B, dt) { lamps(B, dt); if (B.rk) for (let i = B.rk.length - 1; i >= 0; i--) { const r = B.rk[i]; r.t += dt; if (r.t < 0) continue; if (!r.s) { r.s = 1; B.fx.puff(r.x0, r.y0 - .4, r.z0 + .3, { L: 1, s: .2, s1: .8, c: '#d8d4cc', a: .7, k: 0 }); } const u = r.t / .9; if (u >= 1) { B.rk.splice(i, 1); continue; } const x = lerp(r.x0, r.x1, u), z = lerp(r.z0, r.z1, u), y = lerp(r.y0, B.y(r.x1, r.z1) + .7, u) + sin(u * PI) * 5.4; B.fx.puff(x, y, z, { L: .12, s: .2, c: '#fff4d0', k: C.glow, add: 1, fi: 0 }); for (let k = 0; k < 2; k++) B.fx.puff(x, y, z, { vx: rnd(-.5, .5), vy: rnd(-.8, .2), vz: rnd(-.5, .5), L: .5, s: .05, c: '#ffb050', c1: '#ff5a20', k: C.spark, add: 1 }); B.G.lamp(x, 1, z, 3, .5, .3, .1); } },
  },
  keep: {
    start(B) { close(B, ROCKS, [.86, .92, 1.02], '#a8aeb4'); }, on,
    tap(e, B) { if (e.k !== 'rod') return; const w = B.s.o.world.tap, top = [w.x, B.W.y(w.x, w.z) + 3.3, w.z]; B.rodT = .8; B.sfx('zap', w.x, w.z, .9); for (let i = 0; i < 14; i++) B.after.push({ t: i * .05, f: () => { B.fx.sparks(...top, 3, '#cfe8ff', 3); B.G.lamp(w.x, 2, w.z, 4, .3, .5, .8); } }); B.after.push({ t: .72, f: () => { B.fx.bolt([w.x + rnd(-2, 2), 18, w.z - 6], top, '#eaf6ff', .24); B.fx.flash(...top, 2.4, '#dff0ff', .2); } }); },
    tapfx(e, B) { const w = B.s.o.world.tap, y = B.y(e.x, e.z); for (let i = 0; i < 3; i++) B.fx.bolt([w.x, B.W.y(w.x, w.z) + 3.3, w.z], [e.x + rnd(-.8, .8), y + .1, e.z + rnd(-.8, .8)], '#dff0ff', .17); strike(B, e.x, e.z, 1.2); },
    frame(B, dt) { spr2(B, dt); },
  },
};
const CART = 0, spr1 = spray([[-.4, .5, -10.5, 1]], .8), spr2 = spray([[-3.1, -4.4, -11.5, 1.4], [3.1, -4.4, -11.5, 1.4], [0, -4.4, -11.6, .8]], 1.9);
export function strike(B, x, z, k = 1) { const y = B.y(x, z); B.fx.flash(x, y + .5, z, 2.6 * k, '#dff0ff', .22); B.fx.sparks(x, y + .3, z, 24 * k, '#cfe8ff', 6); B.fx.mark(x, z, { k: 1, s: 1.5 * k, c: '#14161a', a: .8, L: 6 }); B.fx.mark(x, z, { k: 4, s: 2.6 * k, c: '#cfe4ff', a: .9, L: .45 }); B.fx.dust(x, z, 8, 1.3); B.G.post.flash = [.13, .15, .2]; B.after.push({ t: .07, f: () => (B.G.post.flash = [0, 0, 0]) }); B.kick(.32 * k); B.sfx('thunder', x, z, 1); }
function surge(B, x, z) { const y = B.y(x, z) + .1; for (let i = 0; i < 6 * B.fx.scale; i++) { B.fx.puff(x + rnd(-.8, .8), y + rnd(0, .9), z + rnd(-.8, .8), { L: .8, s: .4, s1: .95, c: '#dff2f4', a: .9, k: floor(random() * 4), vx: rnd(-1.4, 1.4), vy: rnd(.6, 2.6), vz: rnd(-.6, 1.6), g: 6, sp: 2 }); B.fx.puff(x + rnd(-.6, .6), y + .4, z + rnd(-.6, .6), { L: .7, s: .07, c: '#ffffff', k: C.drop, vx: rnd(-2, 2), vy: rnd(2, 5), vz: rnd(-1, 2), g: 11, dir: 1 }); } B.fx.mark(x, z, { k: 1, s: 1.5, c: '#2a4a44', a: .5, L: 3 }); if (random() < .4) B.kick(.1); }
