// Water and ink that run along the road as one body: a front that stands up and curls over, a back that slides down behind it and thins to a film.
import * as THREE from 'three'; import { HEAD, LIGHT, BUMP } from './shaders.js'; import { col } from './fx.js'; const hex = (h) => new THREE.Vector3(...col(h));
const { sin, cos, abs, min, max } = Math; const clamp = (v, a = 0, b = 1) => max(a, min(b, v)), sm = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
// from under the lip, up over the crest and down the back: how far forward, how high
const PROF = [[.10, 0], [.05, .16], [.07, .36], [.17, .56], [.32, .70], [.42, .76], [.40, .86], [.26, .95], [.04, .99], [-.22, .93], [-.56, .78], [-1, .58], [-1.5, .40], [-2.1, .26], [-2.8, .15], [-3.6, .07], [-4.4, .02]], NA = 34;
const CV = (() => { const n = PROF.length, o = []; for (let i = 0; i < NA; i++) { const u = i / (NA - 1) * (n - 1), k = min(n - 2, u | 0), f = u - k, p = (j) => PROF[clamp(j, 0, n - 1)]; o.push([0, 1].map((c) => { const [a, b, d, e] = [p(k - 1)[c], p(k)[c], p(k + 1)[c], p(k + 2)[c]]; return .5 * (2 * b + (d - a) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (3 * b - a - 3 * d + e) * f * f * f); })); } let l = 0; o.forEach((q, i) => { if (i) l += Math.hypot(q[0] - o[i - 1][0], q[1] - o[i - 1][1]); q[2] = l; }); return o; })();
const VS = `${HEAD} in vec3 position, normal; in vec4 aQ; out vec3 vW, vN; out vec4 vQ; void main(){ vW = position; vN = normal; vQ = aQ; gl_Position = uProj * uView * vec4(position, 1); }`;
const FS = `${HEAD} ${LIGHT} ${BUMP} in vec3 vW, vN; in vec4 vQ; out vec4 o; uniform vec3 uDeep, uShallow, uFoam; uniform vec4 uS; // ink, seed, how solid, how tall
float body3(vec2 q, float t){ return vn(vec2(q.x * 1.7 + 4., q.y * .9 + t)) * .55 + vn(vec2(q.x * 4.6, q.y * 1.5 + t * 1.5)) * .35 + vn(vec2(q.x * 12., q.y * 2.6 + t * 2.3)) * .10; }
void main(){ vec3 v = normalize(uCam - vW), n = normalize(vN); if (dot(n, v) < 0.) n = -n; vec2 p = vQ.xy; float t = uTime * 1.5 + uS.y, hi = vQ.z, ed = vQ.w; // across, along its skin, height 0..1, 0 at the sides
  vec2 q = p + vec2(vn(p * 1.2 + t * .3), 0.) * .7; float big = vn(vec2(q.x * 1.7 + 4., q.y * .9 + t)), rope = vn(vec2(q.x * 4.6, q.y * 1.5 + t * 1.5)), thin = vn(vec2(q.x * 12., q.y * 2.6 + t * 2.3)), hair = vn(vec2(q.x * 29., q.y * 5. + t * 3.2));
  float h = body3(q, t); vec2 gr = vec2(body3(q + vec2(.05, 0), t) - h, body3(q + vec2(0, .05), t) - h) * 20.; n = bump(n, vW, vQ.xy, -gr * .34);
  float sh = shadowAt(vW + vec3(0, .1, 0), vec3(0, 1, 0)); vec3 lamp = lampAt(vW, n), amb = mix(uHorizon, uSky, n.y * .5 + .5); float nl = max(dot(n, uSunDir), 0.), thru = smoothstep(.45, 1., hi) * (.6 + rope * .5);
  vec3 body = mix(lin(uDeep), lin(uShallow), clamp(hi * .62 + big * .5 - .14, 0., 1.)); vec3 c = body * (uSunCol * sh * (.34 + .5 * nl + .55 * thru) + amb * 1.05 + lamp);
  float fr = .04 + .96 * pow(1. - max(dot(n, v), 0.), 5.); vec3 r = reflect(-v, n); r.y = abs(r.y); c = mix(c, envAt(r, .12) + lamp * .6, clamp(fr * mix(.9, .5, uS.x), 0., mix(.85, .22, uS.x))); vec3 hv = normalize(uSunDir + v); c += (uSunCol * sh * pow(max(dot(n, hv), 0.), 120.) * 3. + (uSky + lamp) * pow(max(dot(n, normalize(v + vec3(0, .8, 0))), 0.), 40.) * .3) * mix(.6, .42, uS.x);
  // foam: thick on the lip, torn into threads down the back, piled where it meets the ground
  float lip = smoothstep(.70, .98, hi) * smoothstep(2.6, 1.0, p.y), foot = smoothstep(.55, .0, p.y), lace = smoothstep(.54, .72, rope * .45 + thin * .38 + hair * .17); float f = clamp(lip * smoothstep(.22, .5, rope * .5 + hair * .5 + lip * .25) + foot * smoothstep(.3, .55, thin * .6 + hair * .4 + .12) + lace * (.30 + .34 * (1. - hi)) + (1. - ed) * .55 * smoothstep(.35, .6, thin), 0., 1.); f *= mix(1., .55, uS.x);
  vec3 fo = lin(uFoam) * (uSunCol * sh * (.42 + .4 * nl) + amb * 1.1 + lamp) * (.74 + .4 * hair); c = mix(c, fo, f * .94);
  float al = smoothstep(.0, .34, ed + (rope - .5) * .22) * smoothstep(.0, .11, hi + f * .05) * uS.z; al = max(al * mix(.93, .97, uS.x), f * al); if (al < .02) discard; o = vec4(toneMap(fogged(c, vW)), al); }`;
const LOOK = { water: ['#1f6f82', '#6fc6cc', '#f4fafa'], cataract: ['#1c6a80', '#7ecbd2', '#f6fbfb'], ink: ['#03070a', '#0c1c24', '#234048'] };
export const SURGE_SH = [VS, FS];
export class Surge {
  // half: how wide to each side; tall, long: its size; cols: how finely it is cut across
  constructor(B, kind, { half = 1.25, tall = .9, long = .9, cols = 13 } = {}) {
    Object.assign(this, { B, half, tall, long, nb: cols, out: 0, sd: Math.random() * 9 }); const n = NA * cols, g = this.g = new THREE.BufferGeometry(), at = (k, w) => { const a = new THREE.BufferAttribute(new Float32Array(n * w), w); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a.array; }; this.P = at('position', 3); this.N = at('normal', 3); this.Q = at('aQ', 4);
    const ix = []; for (let i = 0; i < NA - 1; i++) for (let j = 0; j < cols - 1; j++) { const a = i * cols + j; ix.push(a, a + cols, a + 1, a + 1, a + cols, a + cols + 1); } g.setIndex(ix); const L = LOOK[kind]; this.u = { uDeep: { value: hex(L[0]) }, uShallow: { value: hex(L[1]) }, uFoam: { value: hex(L[2]) }, uS: { value: new THREE.Vector4(kind === 'ink' ? 1 : 0, this.sd, 1, tall) } };
    this.m = new THREE.Mesh(g, B.G.mat(VS, FS, { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor, side: THREE.DoubleSide }, this.u)); this.m.frustumCulled = false; this.m.matrixAutoUpdate = false; this.m.renderOrder = 12; B.G.scene.add(this.m);
  }
  // at(d): the point d in front of its foot (behind is negative) with the way it runs; y(x, z): the ground; up 0..1: how far it has risen; run: how far it has come
  set(at, y, t, up = 1, run = 99) {
    const { P, N, Q, nb, half, tall, long } = this, T = t * 5 + this.sd, ks = max(1, half / 1.6); for (let i = 0; i < NA; i++) {
      const [f, h, l] = CV[i], d = max(f * long * (f > 0 ? tall / .9 / long : 1), -run - .5), p = at(d), g = y(p.x, p.z), k = clamp((run + d + .5) / .9) * up; for (let j = 0; j < nb; j++) {
        const b = j / (nb - 1) * 2 - 1, e = 1 - abs(b) ** 3, X = b * half, o = (i * nb + j), wob = 1 + .10 * sin(X * 3.1 + T) + .08 * sin(X * 6.7 - T * 1.4 + f) + .05 * sin(f * 4 + T * 1.2), hh = h * tall * k * wob * (.16 + .84 * e), s = -.34 * b * b * tall * sm(-2, .2, f) + .09 * sin(X * 4.3 + T * .8) * sm(-1, .1, f);
        P[o * 3] = p.x - p.dz * X * (1 - .05 * h) + p.dx * s; P[o * 3 + 1] = g + .025 + hh; P[o * 3 + 2] = p.z + p.dx * X * (1 - .05 * h) + p.dz * s; Q[o * 4] = X / ks + X * (1 - 1 / ks) * .6; Q[o * 4 + 1] = l * max(tall, long * .8); Q[o * 4 + 2] = h * k * (.3 + .7 * e); Q[o * 4 + 3] = e;
      }
    }
    for (let i = 0; i < NA; i++) for (let j = 0; j < nb; j++) { const o = (i * nb + j) * 3, a = (min(NA - 1, i + 1) * nb + j) * 3, b = (max(0, i - 1) * nb + j) * 3, c = (i * nb + min(nb - 1, j + 1)) * 3, d = (i * nb + max(0, j - 1)) * 3; const ux = P[a] - P[b], uy = P[a + 1] - P[b + 1], uz = P[a + 2] - P[b + 2], vx = P[c] - P[d], vy = P[c + 1] - P[d + 1], vz = P[c + 2] - P[d + 2]; let nx = vy * uz - vz * uy, ny = vz * ux - vx * uz, nz = vx * uy - vy * ux; const q = 1 / (Math.hypot(nx, ny, nz) + 1e-6); N[o] = nx * q; N[o + 1] = ny * q; N[o + 2] = nz * q; }
    for (const k of ['position', 'normal', 'aQ']) this.g.attributes[k].needsUpdate = true;
  }
  set alpha(a) { this.u.uS.value.z = a; }
  free() { if (this.dead) return; this.dead = 1; this.B.G.scene.remove(this.m); this.g.dispose(); this.m.material.dispose(); }
}
