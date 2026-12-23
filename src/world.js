// A place: its ground, water, sky, woods and houses, its lamps, and everything in it that moves on its own.
import * as THREE from 'three';
import * as SH from './shaders.js';
import { io, loadPack, models } from './assets.js';
import { LOOKS } from './looks.js';
const FOLIAGE = /^(larch|pine|bush|tuft|palm|fern|vine|jungle|reed|flag|gate|stall|willow|maple|lilies|bamboo|banner)/, SMALL = /^(tuft|fern|reed|lilies)/, THIN = /^(tuft|larch|bush|palm|fern|reed|flag|stall|jungle|vine|willow|maple|bamboo|lilies)/;
const hex = (h) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255));
export class World {
  constructor(G) { this.G = G; this.meshes = []; this.batches = []; }
  async load(name, { props = true } = {}) {
    const [pp, h] = await Promise.all([props ? loadPack(`p_${name}.pc`) : null, this.read(`m_${name}.pc`)]); this.h = h; this.name = name; const L = (this.look = LOOKS[name]); const B = h.buf, G = this.G;
    this.routes = h.routes; this.roads = Object.fromEntries(Object.entries(h.roads).map(([k, r]) => [k, r])); this.spots = h.spots; const f = h.hf; this.hf = { ...f, d: new Uint16Array(B, f.o, f.nx * f.nz) };
    this.ground(h.ground, B, L); for (const w of h.water) this.water(w, B, L); if (props) this.props(h.props); this.sky(L); this.apply(L.base); this.lamps = (h.lamps || []).map(([x, y, z, yaw, k]) => { const c = Math.cos(yaw), s = Math.sin(yaw); return { x: x + .25 * k * c, y: y + .93 * k, z: z - .25 * k * s, on: 1, seed: Math.random() * 9 }; }); return this;
  }
  async read(path) { let b = await io.bytes(path); if (b[0] === 0x1f && b[1] === 0x8b) b = await io.gunzip(b); const n = new DataView(b.buffer, b.byteOffset).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + n))); h.buf = b.slice(4 + n).buffer; return h; }
  y(x, z) { const f = this.hf, u = Math.max(0, Math.min(f.nx - 1.001, (x - f.x) / f.s)), v = Math.max(0, Math.min(f.nz - 1.001, (z - f.z) / f.s)), i = u | 0, j = v | 0, a = u - i, b = v - j, d = f.d, o = j * f.nx + i; return f.lo + f.sz * ((d[o] * (1 - a) + d[o + 1] * a) * (1 - b) + (d[o + f.nx] * (1 - a) + d[o + f.nx + 1] * a) * b) / 65535; }
  add(m, scene = this.G.scene) { m.frustumCulled = false; m.matrixAutoUpdate = false; scene.add(m); this.meshes.push([scene, m]); return m; }
  ground(g, B, L) {
    const pl = (T, o, n, c, C = c) => { const a = new T(B, o, n * c), r = new T(n * C); for (let k = 0; k < c; k++) for (let i = 0; i < n; i++) r[i * C + k] = a[k * n + i]; return r; }; const q = pl(Uint16Array, g.p, g.n, 3), P = new Float32Array(g.n * 3); for (let i = 0; i < g.n * 3; i++) P[i] = g.lo[i % 3] + (q[i] / 65535) * g.sz[i % 3];
    const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.BufferAttribute(P, 3)); ge.setAttribute('normal', new THREE.BufferAttribute(pl(Int8Array, g.nr, g.n, 3, 4), 4, true)); ge.setAttribute('aC', new THREE.BufferAttribute(pl(Uint8Array, g.c, g.n, 4), 4, true)); ge.setAttribute('aW', new THREE.BufferAttribute(pl(Uint8Array, g.w, g.n, 4), 4, true)); ge.setIndex(new THREE.BufferAttribute(new Uint32Array(B, g.ix, g.i).slice(), 1)); ge.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
    const R = L.ground, v4 = () => new THREE.Vector4(999, 999, 1, 0); this.rings = { A: [v4(), v4(), v4(), v4()], C: [v4(), v4(), v4(), v4()] }; this.gu = { uGL: { value: new THREE.Vector4(...R.layers) }, uGS: { value: new THREE.Vector4(...R.scale) }, uG0: { value: hex(R.col[0]) }, uG1: { value: hex(R.col[1]) }, uG2: { value: hex(R.col[2]) }, uG3: { value: hex(R.col[3]) }, uRough: { value: new THREE.Vector4(...R.rough) }, uWetAll: { value: R.wet || 0 }, uSpark: { value: R.spark || 0 }, uRingA: { value: this.rings.A }, uRingC: { value: this.rings.C } };
    const m = this.add(new THREE.Mesh(ge, this.G.mat(SH.groundVS, SH.groundFS, {}, this.gu))); m.renderOrder = 6; this.groundMesh = m; const s = this.add(new THREE.Mesh(ge, this.G.mat(SH.groundDepthVS, SH.depthFS, { colorWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 4 })), this.G.shS);
  }
  water(w, B, L) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(B, w.p, w.n * 3).slice(), 3)); g.setAttribute('aW', new THREE.BufferAttribute(new Float32Array(B, w.w, w.n * 4).slice(), 4)); g.setAttribute('aUV', new THREE.BufferAttribute(new Float32Array(B, w.uv, w.n * 2).slice(), 2)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(B, w.ix, w.i).slice(), 1)); const W = L.water; const u = { uDeep: { value: hex(W.deep) }, uShallow: { value: hex(W.shallow) }, uFoam: { value: hex(W.foam || '#f2f6f8') }, uRough: { value: W.rough ?? .5 }, uRain: { value: W.rain || 0 }, uFall: { value: w.kind === 'fall' ? 1 : 0 } };
    const m = this.add(new THREE.Mesh(g, this.G.mat(SH.waterVS, SH.waterFS, { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor, depthWrite: false, side: THREE.DoubleSide }, u))); m.renderOrder = w.kind === 'fall' ? 11 : 10; (this.waters ??= []).push({ m, u, kind: w.kind, ps: g.attributes.position.array });
  }
  sky(L) { const g = new THREE.SphereGeometry(1, 24, 14); this.su = { uSkyTop: { value: new THREE.Vector3() }, uSkyLow: { value: new THREE.Vector3() }, uSkyK: { value: new THREE.Vector4() } }; const m = this.add(new THREE.Mesh(g, this.G.mat(SH.skyVS, SH.skyFS, { side: THREE.BackSide, depthWrite: false, depthFunc: THREE.LessEqualDepth }, this.su))); m.renderOrder = 8; }
  props(P) {
    const q = this.G.q; for (const [n, list] of Object.entries(P)) { if (!models[n]) { console.warn('no prop', n); continue; } const small = SMALL.test(n); let L = list; if (small && q < 2) L = L.filter((_, i) => i % (q < 1 ? 4 : 2) === 0); const tree = /^(larch|pine|jungle|palm|maple|willow|bamboo)/.test(n); if (tree) { const inn = ([x, , z]) => Math.abs(x) < 20.5 && z > -13 && z < 12.5; const far = L.filter((p) => !inn(p)); if (far.length) this.put(n, far, 1, q); L = L.filter(inn); if (!L.length) continue; } const lod = q >= 3 ? 0 : tree || small ? 0 : /^(house|gate|belltower|shop|keep|town)/.test(n) ? (q >= 2 ? 0 : 1) : q >= 1 ? 0 : 1;
      this.put(n, L, lod, q); }
  }
  put(n, L, lod, q) {
    { const small = SMALL.test(n); const b = this.G.batch(n, L.length, { still: true, wind: FOLIAGE.test(n), flip: THIN.test(n), lod, shLod: 1, noShadow: small, order: small ? 5 : 3 }); b.begin(); for (const [x, y, z, k, yaw, lean, r, g, bl] of L) b.add(x, y, z, k, yaw, lean, 0, null, [r, g, bl, 1]); b.end(); b.list = L; this.batches.push(b); }
  }
  prop(n) { return this.batches.find((b) => b.m.name === n); }
  apply(k) { this.now = { ...k }; this.G.look(k); if (this.su) { this.su.uSkyTop.value.set(...k.skyTop); this.su.uSkyLow.value.set(...k.skyLow); this.su.uSkyK.value.set(...k.skyK); } if (this.gu && k.wet !== undefined) this.gu.uWetAll.value = k.wet; this.G.staticDirty = true; }
  // slide from one light to another
  blend(a, b, t) { const m = (x, y) => (Array.isArray(x) ? x.map((v, i) => v + (y[i] - v) * t) : typeof x === 'number' ? x + (y - x) * t : x); const o = {}; for (const k in a) o[k] = b[k] === undefined ? a[k] : m(a[k], b[k]); this.apply(o); }
  ring(i, x, z, r, a, c = [1, .82, .4]) { this.rings.A[i].set(x, z, r, a); this.rings.C[i].set(c[0], c[1], c[2], 1); }
  light(t) { const L = this.look.lamp; if (L) for (const l of this.lamps) { if (l.on < .01) continue; const f = (1 + Math.sin(t * 9 + l.seed * 7) * .04 + Math.sin(t * 23 + l.seed) * .03) * l.on * (this.lampK ?? 1); this.G.lamp(l.x, l.y - .9, l.z, L.r, L.c[0] * f, L.c[1] * f, L.c[2] * f); } }
  dispose() { for (const [s, m] of this.meshes) { s.remove(m); m.geometry.dispose(); m.material.dispose(); } for (const b of this.batches) this.G.drop(b); this.meshes = []; this.batches = []; this.waters = []; }
}
