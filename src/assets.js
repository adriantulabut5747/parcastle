// Loads our own packed models and surfaces. `io` is swapped by the node tools, so the same code runs with no browser.
import * as THREE from 'three';
import { LAYERS } from './shaders.js';
export const io = {
  base: 'assets/', v: '',
  async bytes(path) { const r = await fetch(io.base + path + io.v); if (!r.ok) throw new Error(path + ' ' + r.status); return new Uint8Array(await r.arrayBuffer()); },
  async gunzip(b) { return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); },
  async gray(path) { const im = new Image(); im.src = io.base + path + io.v; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); return { w: im.width, h: im.height, d: g.getImageData(0, 0, im.width, im.height).data }; },
  async rgba(path) { const im = new Image(); im.src = io.base + path + io.v; await im.decode(); return im; },
};
export const models = {};
const geo = (h, l, buf) => {
  const planar = (T, o, n, c) => { const a = new T(buf, o, n * c), r = new T(n * c); for (let k = 0; k < c; k++) for (let i = 0; i < n; i++) r[i * c + k] = a[k * n + i]; return r; };
  const g = new THREE.BufferGeometry(); const p3 = planar(Uint16Array, l.p, l.n, 3), p4 = new Uint16Array(l.n * 4); for (let i = 0; i < l.n; i++) { p4[i * 4] = p3[i * 3]; p4[i * 4 + 1] = p3[i * 3 + 1]; p4[i * 4 + 2] = p3[i * 3 + 2]; }
  g.setAttribute('aP', new THREE.BufferAttribute(p4, 4, true)); g.setAttribute('aN', new THREE.BufferAttribute(planar(Int8Array, l.nr, l.n, 4), 4, true)); g.setAttribute('aUV', new THREE.BufferAttribute(planar(Int16Array, l.uv, l.n, 2), 2, false));
  g.setAttribute('aC', new THREE.BufferAttribute(planar(Uint8Array, l.c, l.n, 4), 4, true)); g.setAttribute('aK', new THREE.BufferAttribute(planar(Uint8Array, l.k, l.n, 4), 4, false));
  g.setIndex(new THREE.BufferAttribute(l.w ? new Uint32Array(buf, l.ix, l.i).slice() : new Uint16Array(buf, l.ix, l.i).slice(), 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6); return g;
};
export async function loadPack(path) {
  let b = await io.bytes(path); if (b[0] === 0x1f && b[1] === 0x8b) b = await io.gunzip(b); const n = new DataView(b.buffer, b.byteOffset).getUint32(0, true); const h = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + n))); const buf = b.slice(4 + n).buffer;
  for (const [name, m] of Object.entries(h.models)) models[name] = { name, lo: m.lo, sz: m.sz, bones: m.bones.map(([n2, p, r]) => ({ name: n2, p, r })), marks: m.marks, geo: m.lod.map((l) => geo(m, l, buf)), tris: m.lod.map((l) => l.i / 3) };
  h.buf = buf; return h;
}
export async function loadSurfaces(size = 512) {
  const n = LAYERS.length, half = Math.ceil(n / 2), step = 512 / size; const data = new Uint8Array(size * size * 4 * n); const sheets = await Promise.all([io.gray('mat0.webp'), io.gray('mat1.webp')]);
  const H = new Float32Array(size * size);
  for (let k = 0; k < n; k++) {
    const s = sheets[k < half ? 0 : 1], y0 = (k % half) * 512, w = s.w, d = s.d; const at = (x, y) => d[((y0 + y) * w + x) * 4];
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const X = x * step, Y = y * step; H[y * size + x] = step > 1 ? (at(X, Y) + at(X + 1, Y) + at(X, Y + 1) + at(X + 1, Y + 1)) / 4 : at(X, Y); }
    let o = k * size * size * 4; const m = size - 1, q = size / 512;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const gx = (H[y * size + ((x + 1) & m)] - H[y * size + ((x - 1) & m)]) * 1.35 * q, gy = (H[((y + 1) & m) * size + x] - H[((y - 1) & m) * size + x]) * 1.35 * q;
      data[o++] = Math.max(0, Math.min(255, 128 + gx)); data[o++] = Math.max(0, Math.min(255, 128 + gy)); data[o++] = at(512 + x * step, y * step); data[o++] = H[y * size + x];
    }
  }
  const t = new THREE.DataArrayTexture(data, size, size, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
