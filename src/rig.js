// Skeletons that move. Rest turns are all zero, so a bone's turn is written straight in the figure's own axes (Y up, Z ahead, X to its left).
// Limbs are placed by where the hand or foot should be; the joints follow.
import { ROWS, BW } from './gfx.js';
const { sin, cos, sqrt, min, max, abs, PI, atan2, acos } = Math;
const tmp = new Float64Array(12);
const qmul = (o, a, b, c, d, e, f, g, h) => { o[0] = d * e + a * h + b * g - c * f; o[1] = d * f - a * g + b * h + c * e; o[2] = d * g + a * f - b * e + c * h; o[3] = d * h - a * e - b * f - c * g; };
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const over = (t, k = 1.7) => { t = clamp(t) - 1; return t * t * ((k + 1) * t + k) + 1; };
export const pulse = (t, a, b, c, d) => (t < a || t > d ? 0 : t < b ? ease((t - a) / (b - a)) : t < c ? 1 : 1 - ease((t - c) / (d - c)));
// keys: [[time, value or [values]], ...] read with soft joins
export function key(K, t, e = ease) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i - 1], b = K[i], f = (b[2] || e)((t - a[0]) / (b[0] - a[0])); return Array.isArray(a[1]) ? a[1].map((v, j) => lerp(v, b[1][j], f)) : lerp(a[1], b[1], f); } return K[K.length - 1][1]; }
export class Rig {
  constructor(model) {
    this.m = model; const B = this.B = model.bones, n = this.n = B.length; this.i = {}; B.forEach((b, i) => (this.i[b.name] = i)); this.p = Int8Array.from(B, (b) => b.p); this.r = new Float32Array(n * 3); B.forEach((b, i) => this.r.set(b.r, i * 3)); this.o = new Float32Array(n * 3); B.forEach((b, i) => { for (let k = 0; k < 3; k++) this.o[i * 3 + k] = b.r[k] - (b.p >= 0 ? B[b.p].r[k] : 0); });
    this.q = new Float32Array(n * 4); this.d = new Float32Array(n * 3); this.s = new Float32Array(n * 3); this.wq = new Float32Array(n * 4); this.wp = new Float32Array(n * 3); this.abs = new Uint8Array(n); this.out = new Float32Array(n * 12); this.sp = {};
    const R = (a) => this.r.subarray(this.i[a] * 3, this.i[a] * 3 + 3), len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); this.limb = {};
    for (const [k, a, b, c] of [['armL', 'armL', 'foreL', 'handL'], ['armR', 'armR', 'foreR', 'handR'], ['legL', 'legL', 'shinL', 'footL'], ['legR', 'legR', 'shinR', 'footR'], ['fl', 'fl0', 'fl1', 'fl2'], ['fr', 'fr0', 'fr1', 'fr2'], ['bl', 'bl0', 'bl1', 'bl2'], ['br', 'br0', 'br1', 'br2']]) if (this.i[a] !== undefined && this.i[c] !== undefined) this.limb[k] = { a: this.i[a], b: this.i[b], c: this.i[c], la: len(R(a), R(b)), lb: len(R(b), R(c)), ua: this.dir(R(a), R(b)), ub: this.dir(R(b), R(c)) };
    this.reset();
  }
  dir(a, b) { const x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; }
  has(b) { return this.i[b] !== undefined; }
  at(b) { const i = this.i[b] * 3; return [this.r[i], this.r[i + 1], this.r[i + 2]]; }
  reset() { const { q, d, s, abs: a, n } = this; for (let i = 0; i < n; i++) { q[i * 4] = q[i * 4 + 1] = q[i * 4 + 2] = 0; q[i * 4 + 3] = 1; d[i * 3] = d[i * 3 + 1] = d[i * 3 + 2] = 0; s[i * 3] = s[i * 3 + 1] = s[i * 3 + 2] = 1; a[i] = 0; } this.goal = {}; return this; }
  // turn a bone: yaw last, so pitch and roll stay the figure's own
  t(b, x = 0, y = 0, z = 0) { const i = this.i[b]; if (i === undefined) return this; const cx = cos(x / 2), sx = sin(x / 2), cy = cos(y / 2), sy = sin(y / 2), cz = cos(z / 2), sz = sin(z / 2); const a = sx * cy * cz + cx * sy * sz, e = cx * sy * cz - sx * cy * sz, f = cx * cy * sz - sx * sy * cz, w = cx * cy * cz + sx * sy * sz; const Q = this.q, o = i * 4; qmul(tmp, Q[o], Q[o + 1], Q[o + 2], Q[o + 3], a, e, f, w); Q[o] = tmp[0]; Q[o + 1] = tmp[1]; Q[o + 2] = tmp[2]; Q[o + 3] = tmp[3]; return this; }
  mv(b, x = 0, y = 0, z = 0) { const i = this.i[b] * 3; if (i === i) { this.d[i] += x; this.d[i + 1] += y; this.d[i + 2] += z; } return this; }
  sc(b, x = 1, y = x, z = x) { const i = this.i[b] * 3; if (i === i) { this.s[i] *= x; this.s[i + 1] *= y; this.s[i + 2] *= z; } return this; }
  // where a limb should reach (figure space), which way the joint bends
  reach(l, x, y, z, bx, by, bz) { this.goal[l] = [x, y, z, bx, by, bz]; return this; }
  // hand target given from the chest's own frame (so it rides the body)
  hold(l, x, y, z, bx, by, bz) { this.goal[l] = [x, y, z, bx, by, bz, 1]; return this; }
  // point a bone's +Z along (x, y, z) in figure space, its +Y near up
  point(b, x, y, z, ux = 0, uy = 1, uz = 0) { const i = this.i[b]; if (i === undefined) return this; this.goal['@' + b] = [i, x, y, z, ux, uy, uz]; return this; }
  _w(i) { const p = this.p[i], o = i * 3, wq = this.wq, wp = this.wp; const Q = this.q; if (p < 0) { wq.set(Q.subarray(i * 4, i * 4 + 4), i * 4); for (let k = 0; k < 3; k++) wp[o + k] = this.o[o + k] + this.d[o + k]; return; } const a = p * 4; const x = this.o[o] * this.s[p * 3] + this.d[o], y = this.o[o + 1] * this.s[p * 3 + 1] + this.d[o + 1], z = this.o[o + 2] * this.s[p * 3 + 2] + this.d[o + 2]; const qx = wq[a], qy = wq[a + 1], qz = wq[a + 2], qw = wq[a + 3]; const tx = 2 * (qy * z - qz * y), ty = 2 * (qz * x - qx * z), tz = 2 * (qx * y - qy * x); wp[o] = wp[p * 3] + x + qw * tx + qy * tz - qz * ty; wp[o + 1] = wp[p * 3 + 1] + y + qw * ty + qz * tx - qx * tz; wp[o + 2] = wp[p * 3 + 2] + z + qw * tz + qx * ty - qy * tx; if (this.abs[i]) return; const b = i * 4; qmul(tmp, qx, qy, qz, qw, Q[b], Q[b + 1], Q[b + 2], Q[b + 3]); wq[b] = tmp[0]; wq[b + 1] = tmp[1]; wq[b + 2] = tmp[2]; wq[b + 3] = tmp[3]; }
  _frame(i, d, u, d2, u2) { // world turn taking rest pair (d, u) onto (d2, u2)
    const f = (a, b) => { let x = [...a]; let y = b.map((v, k) => v - x[k] * (b[0] * x[0] + b[1] * x[1] + b[2] * x[2])); let l = Math.hypot(...y); if (l < 1e-4) { y = abs(x[1]) < .9 ? [0, 1, 0] : [1, 0, 0]; const e = y[0] * x[0] + y[1] * x[1] + y[2] * x[2]; y = y.map((v, k) => v - x[k] * e); l = Math.hypot(...y); } y = y.map((v) => v / l); return [x, y, [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]]; };
    const A = f(d, u), B = f(d2, u2); const m = (r, c) => B[0][r] * A[0][c] + B[1][r] * A[1][c] + B[2][r] * A[2][c]; const a = m(0, 0), b = m(1, 1), c = m(2, 2), t = a + b + c; let x, y, z, w;
    if (t > 0) { const s = sqrt(t + 1) * 2; w = s / 4; x = (m(2, 1) - m(1, 2)) / s; y = (m(0, 2) - m(2, 0)) / s; z = (m(1, 0) - m(0, 1)) / s; } else if (a > b && a > c) { const s = sqrt(1 + a - b - c) * 2; w = (m(2, 1) - m(1, 2)) / s; x = s / 4; y = (m(0, 1) + m(1, 0)) / s; z = (m(0, 2) + m(2, 0)) / s; } else if (b > c) { const s = sqrt(1 + b - a - c) * 2; w = (m(0, 2) - m(2, 0)) / s; x = (m(0, 1) + m(1, 0)) / s; y = s / 4; z = (m(1, 2) + m(2, 1)) / s; } else { const s = sqrt(1 + c - a - b) * 2; w = (m(1, 0) - m(0, 1)) / s; x = (m(0, 2) + m(2, 0)) / s; y = (m(1, 2) + m(2, 1)) / s; z = s / 4; }
    const o = i * 4; this.wq[o] = x; this.wq[o + 1] = y; this.wq[o + 2] = z; this.wq[o + 3] = w; this.abs[i] = 1; }
  _limb(k, g) {
    const L = this.limb[k]; if (!L) return; const { a, b, c } = L, wp = this.wp; const P = [wp[a * 3], wp[a * 3 + 1], wp[a * 3 + 2]]; let T = [g[0], g[1], g[2]], pole = [g[3] ?? 0, g[4] ?? 0, g[5] ?? (k[0] === 'a' ? -1 : 1)];
    if (g[6]) { const h = this.i.chest ?? this.i.body; const v = this.rot(h, T); T = [v[0] + wp[h * 3], v[1] + wp[h * 3 + 1], v[2] + wp[h * 3 + 2]]; pole = this.rot(h, pole); }
    let x = T[0] - P[0], y = T[1] - P[1], z = T[2] - P[2], d = Math.hypot(x, y, z) || 1e-4; const M = (L.la + L.lb) * .999, m = abs(L.la - L.lb) + .004; const dd = clamp(d, m, M); x /= d; y /= d; z /= d; const ca = clamp((L.la * L.la + dd * dd - L.lb * L.lb) / (2 * L.la * dd), -1, 1), sa = sqrt(1 - ca * ca); const e = pole[0] * x + pole[1] * y + pole[2] * z; let n = [pole[0] - x * e, pole[1] - y * e, pole[2] - z * e]; let l = Math.hypot(...n); if (l < 1e-3) { n = [0, 0, 1]; l = 1; } n = n.map((v) => v / l);
    const u = [x * ca + n[0] * sa, y * ca + n[1] * sa, z * ca + n[2] * sa], E = [P[0] + u[0] * L.la, P[1] + u[1] * L.la, P[2] + u[2] * L.la], H = [P[0] + x * dd, P[1] + y * dd, P[2] + z * dd], v = [(H[0] - E[0]) / L.lb, (H[1] - E[1]) / L.lb, (H[2] - E[2]) / L.lb]; const rn = k[0] === 'a' ? [0, 0, -1] : (k[0] === 'b' ? [0, 0, L.ua[2] < 0 ? -1 : 1] : [0, 0, 1]);
    this._frame(a, L.ua, rn, u, n); this._w2(b); this._frame(b, L.ub, rn, v, n); this._w2(c); if (k[0] !== 'a') { const h = this.i.hips ?? this.i.body, o = c * 4; const f = g[7] || 0; const Q = this.q; if (h !== undefined) { const hq = h * 4; const yaw = atan2(2 * (this.wq[hq + 3] * this.wq[hq + 1] + this.wq[hq] * this.wq[hq + 2]), 1 - 2 * (this.wq[hq] ** 2 + this.wq[hq + 1] ** 2)); qmul(tmp, 0, sin(yaw / 2), 0, cos(yaw / 2), Q[o], Q[o + 1], Q[o + 2], Q[o + 3]); this.wq.set([tmp[0], tmp[1], tmp[2], tmp[3]], o); this.abs[c] = 1; } }
  }
  _w2(i) { const k = this.abs[i]; this.abs[i] = 1; this._w(i); this.abs[i] = k; }
  rot(i, v) { const a = i * 4, W = this.wq, x = v[0], y = v[1], z = v[2], qx = W[a], qy = W[a + 1], qz = W[a + 2], qw = W[a + 3], tx = 2 * (qy * z - qz * y), ty = 2 * (qz * x - qx * z), tz = 2 * (qx * y - qy * x); return [x + qw * tx + qy * tz - qz * ty, y + qw * ty + qz * tx - qx * tz, z + qw * tz + qx * ty - qy * tx]; }
  // a spot fixed to a bone, given in rest space, where it is now (after solve)
  spot(b, x, y, z) { const i = this.i[b] ?? 0, r = this.r; const v = this.rot(i, [x - r[i * 3], y - r[i * 3 + 1], z - r[i * 3 + 2]]); return [v[0] + this.wp[i * 3], v[1] + this.wp[i * 3 + 1], v[2] + this.wp[i * 3 + 2]]; }
  mark(n) { const k = this.m.marks[n]; return k ? this.spot(this.B[k.b].name, ...k.p) : [0, .6, 0]; }
  solve(out = this.out, off = 0) {
    const n = this.n, G = this.goal; const lead = {}; for (const k in this.limb) if (G[k]) lead[this.limb[k].a] = k;
    const late = []; for (let i = 0; i < n; i++) { const k = lead[i]; if (k) { this._w2(i); this._limb(k, G[k]); continue; } const pt = G['@' + this.B[i].name]; if (pt) { this._w2(i); const l = Math.hypot(pt[1], pt[2], pt[3]) || 1; this._frame(i, [0, 0, 1], [0, 1, 0], [pt[1] / l, pt[2] / l, pt[3] / l], [pt[4], pt[5], pt[6]]); if (this.q[i * 4 + 3] !== 1) { const o = i * 4, W = this.wq, Q = this.q; qmul(tmp, W[o], W[o + 1], W[o + 2], W[o + 3], Q[o], Q[o + 1], Q[o + 2], Q[o + 3]); W[o] = tmp[0]; W[o + 1] = tmp[1]; W[o + 2] = tmp[2]; W[o + 3] = tmp[3]; } continue; } if (this.abs[i]) this._w2(i); else this._w(i); }
    // a hand set to hold a point on what the other hand carries
    const { wq, wp, r, s } = this; for (let i = 0; i < n; i++) { const a = i * 4, o = i * 3, x = wq[a], y = wq[a + 1], z = wq[a + 2], w = wq[a + 3], sx = s[o], sy = s[o + 1], sz = s[o + 2]; const m00 = (1 - 2 * (y * y + z * z)) * sx, m01 = 2 * (x * y - z * w) * sy, m02 = 2 * (x * z + y * w) * sz, m10 = 2 * (x * y + z * w) * sx, m11 = (1 - 2 * (x * x + z * z)) * sy, m12 = 2 * (y * z - x * w) * sz, m20 = 2 * (x * z - y * w) * sx, m21 = 2 * (y * z + x * w) * sy, m22 = (1 - 2 * (x * x + y * y)) * sz, X = r[o], Y = r[o + 1], Z = r[o + 2]; const k = off + i * 12; out[k] = m00; out[k + 1] = m01; out[k + 2] = m02; out[k + 3] = wp[o] - m00 * X - m01 * Y - m02 * Z; out[k + 4] = m10; out[k + 5] = m11; out[k + 6] = m12; out[k + 7] = wp[o + 1] - m10 * X - m11 * Y - m12 * Z; out[k + 8] = m20; out[k + 9] = m21; out[k + 10] = m22; out[k + 11] = wp[o + 2] - m20 * X - m21 * Y - m22 * Z; }
    return out;
  }
  // loose things (capes, hair, tails) hang on damped pendulums; vx, vz: how the figure is moving in its own axes
  sway(names, dt, vx, vz, o = {}) {
    const K = this.sp[names[0]] ??= names.map(() => [0, 0, 0, 0]); const k = o.k ?? 46, c = o.c ?? 7.5; const wind = o.wind ?? 0; names.forEach((b, i) => { const p = K[i], lag = 1 / (1 + i * .55); const tx = clamp(vz * (o.gain ?? .5), -.4, 1.15) * (i ? .55 : 1) + wind * (.5 + i * .3) + (o.rest ?? 0), tz = clamp(-vx * (o.gain ?? .5), -.8, .8) * (i ? .5 : 1); for (let st = 0; st < 2; st++) { const h = min(dt, .05) / 2; p[2] += ((tx - p[0]) * k * lag - p[2] * c) * h; p[3] += ((tz - p[1]) * k * lag - p[3] * c) * h; p[0] += p[2] * h; p[1] += p[3] * h; } p[0] = clamp(p[0], -.5, 1.7); p[1] = clamp(p[1], -1, 1); this.t(b, p[0], 0, p[1]); }); return this;
  }
}
// ---- legs that carry a body: feet stay where they land. ph 0..1 is one full cycle, S its length on the ground
export function gait(R, ph, o = {}) {
  const S = o.S ?? .8, duty = o.duty ?? .62, lift = o.lift ?? .1, w = o.w ?? 1, hip = o.hip ?? .02; const z = S * duty; const k = o.k ?? 1; const out = [];
  for (const [side, sg, off] of [['L', 1, 0], ['R', -1, .5]]) { const f = R.at('foot' + side); let p = (ph + off) % 1; if (p < 0) p += 1; let fz, fy = 0, pitch = 0; if (p < duty) { const u = p / duty; fz = z * (.5 - u); pitch = u < .12 ? -lerp(o.strike ?? .35, 0, u / .12) : u > .62 ? ease((u - .62) / .38) * (o.toe ?? .75) : 0; fy = pitch > 0 ? sin(pitch) * .075 : 0; } else { const u = (p - duty) / (1 - duty), e = ease(u); fz = lerp(-z / 2, z / 2, e); fy = sin(u * PI) ** .8 * lift + (1 - u) * sin(o.toe ?? .75) * .075; pitch = lerp(o.toe ?? .75, -(o.strike ?? .35), ease(u * 1.1)); } const x = f[0] * (o.wide ?? 1) + sg * (o.out ?? 0); R.reach('leg' + side, x, f[1] + fy * k, f[2] + fz * k, sg * (o.knee ?? .12), .1, 1); R.t('foot' + side, pitch * k, sg * (o.turn ?? .12), 0); out.push(p); }
  const a = ph * PI * 2; R.mv('hips', sin(a) * (o.sway ?? .012), (o.bob ?? .02) * cos(a * 2 + (o.bobP ?? 2.6)) - (o.sink ?? .02), o.dz ?? 0); R.t('hips', o.lean ?? .06, sin(a) * -(o.twist ?? .12), cos(a) * hip); return a;
}
// ---- a move played into a strip of frames, for crowds
export function strip(model, fn, dur, fps = 30, loop = true) { const R = new Rig(model); const n = max(2, Math.round(dur * fps)) + (loop ? 0 : 1), w = R.n * 12, d = new Float32Array(n * w); for (let i = 0; i < n; i++) { R.reset(); const t = loop ? i / n : i / (n - 1); fn(R, t, t * dur); R.solve(d, i * w); } return { d, n, w, dur, loop, fps }; }
export function play(G, row, A, ta, B, tb, mixB) { // A at 0..1, melting into B
  const at = (S, t) => { let f = S.loop ? ((t % 1) + 1) % 1 * S.n : clamp(t) * (S.n - 1); const i = Math.floor(f), j = S.loop ? (i + 1) % S.n : min(i + 1, S.n - 1); return [i * S.w, j * S.w, f - i]; }; const O = G.bones, o = row * BW * 4, [a0, a1, f] = at(A, ta), D = A.d, w = A.w; if (!B || mixB <= 0) { for (let k = 0; k < w; k++) O[o + k] = D[a0 + k] + (D[a1 + k] - D[a0 + k]) * f; return; } const [b0, b1, g] = at(B, tb), E = B.d; for (let k = 0; k < w; k++) { const x = D[a0 + k] + (D[a1 + k] - D[a0 + k]) * f, y = E[b0 + k] + (E[b1 + k] - E[b0 + k]) * g; O[o + k] = x + (y - x) * mixB; } }
export const poseRow = (G, row, R) => R.solve(G.bones, row * BW * 4);
