// Loads our own packed models and surfaces. `io` is swapped by the node tools, so the same code runs with no browser.
import * as THREE from 'three';
import { LAYERS } from './shaders.js'; import { MeshoptDecoder as Mesh } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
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
// the second coding (tools/repack.mjs): meshopt streams, with the full-detail copy in its own file
const geo2 = (l, u8) => {
  const g = new THREE.BufferGeometry(), at = (q) => u8.subarray(q[0], q[0] + q[1]); const dec = (q, s) => { const o = new Uint8Array(l.n * s); Mesh.decodeVertexBuffer(o, l.n, s, at(q)); return o.buffer; };
  g.setAttribute('aP', new THREE.BufferAttribute(new Uint16Array(dec(l.p, 8)), 4, true)); g.setAttribute('aN', new THREE.BufferAttribute(new Int8Array(dec(l.nr, 4)), 4, true)); g.setAttribute('aUV', new THREE.BufferAttribute(new Int16Array(dec(l.uv, 4)), 2, false)); g.setAttribute('aC', new THREE.BufferAttribute(new Uint8Array(dec(l.c, 4)), 4, true));
  let k; if (l.kz) { k = new Uint8Array(l.n * 4); for (let i = 0; i < k.length; i++) k[i] = l.k[i & 3]; } else k = new Uint8Array(dec(l.k, 4)); g.setAttribute('aK', new THREE.BufferAttribute(k, 4, false));
  const w = l.n > 65535, ix = new Uint8Array(l.i * (w ? 4 : 2)); Mesh.decodeIndexBuffer(ix, l.i, w ? 4 : 2, at(l.ix)); g.setIndex(new THREE.BufferAttribute(w ? new Uint32Array(ix.buffer) : new Uint16Array(ix.buffer), 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6); return g;
};
// the coarse copy: the same points with a shorter list of corners
const far = (g0, l, u8, n = l.i2, x = l.x2) => { const g = new THREE.BufferGeometry(); for (const k in g0.attributes) g.setAttribute(k, g0.attributes[k]); const w = l.n > 65535, ix = new Uint8Array(n * (w ? 4 : 2)); Mesh.decodeIndexBuffer(ix, n, w ? 4 : 2, u8.subarray(x[0], x[0] + x[1])); g.setIndex(new THREE.BufferAttribute(w ? new Uint32Array(ix.buffer) : new Uint16Array(ix.buffer), 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6); return g; };
const open = async (path) => { let b = await io.bytes(path); if (b[0] === 0x1f && b[1] === 0x8b) b = await io.gunzip(b); const n = new DataView(b.buffer, b.byteOffset).getUint32(0, true); return [JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + n))), b.slice(4 + n)]; };
// hi: also fetch the full-detail copy. Phones leave it on the server.
export async function loadPack(path, hi = io.detail !== false) {
  const [[h, u8], H] = await Promise.all([open(path), hi && !io.old ? open(path.replace('.pc', '.hi.pc')).catch(() => null) : null, Mesh.ready]);
  for (const [name, m] of Object.entries(h.models)) {
    const M = { name, lo: m.lo, sz: m.sz, bones: m.bones.map(([n2, p, r]) => ({ name: n2, p, r })), marks: m.marks };
    if (h.v === 2) { M.geo = m.lod.map((l) => geo2(l, u8)); M.tris = m.lod.map((l) => l.i / 3); const L = m.lod[0]; if (L.x2) { M.geo.push(far(M.geo[0], L, u8)); M.tris.push(L.i2 / 3); } if (L.x3) M.sh = far(M.geo[0], L, u8, L.i3, L.x3); const q = H?.[0].models[name]; if (q) { M.geo.unshift(geo2(q.l, H[1])); M.tris.unshift(q.l.i / 3); M.hi = 1; } } else { M.geo = m.lod.map((l) => geo(m, l, u8.buffer)); M.tris = m.lod.map((l) => l.i / 3); M.hi = m.lod.length > 1; }
    models[name] = M;
  }
  h.buf = u8.buffer; return h;
}
export async function loadSurfaces(size = 512) {
  const n = LAYERS.length, half = Math.ceil(n / 2), S = size > 256 ? 512 : 256, step = S / size; const data = new Uint8Array(size * size * 4 * n); const sheets = await Promise.all(S > 256 ? [io.gray('mat0.webp'), io.gray('mat1.webp')] : [io.gray('mat0s.webp'), io.gray('mat1s.webp')]);
  const H = new Float32Array(size * size);
  for (let k = 0; k < n; k++) {
    const s = sheets[k < half ? 0 : 1], y0 = (k % half) * S, w = s.w, d = s.d; const at = (x, y) => d[((y0 + y) * w + x) * 4];
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const X = x * step, Y = y * step; H[y * size + x] = step > 1 ? (at(X, Y) + at(X + 1, Y) + at(X, Y + 1) + at(X + 1, Y + 1)) / 4 : at(X, Y); }
    let o = k * size * size * 4; const m = size - 1, q = size / 512;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const gx = (H[y * size + ((x + 1) & m)] - H[y * size + ((x - 1) & m)]) * 1.35 * q, gy = (H[((y + 1) & m) * size + x] - H[((y - 1) & m) * size + x]) * 1.35 * q;
      data[o++] = Math.max(0, Math.min(255, 128 + gx)); data[o++] = Math.max(0, Math.min(255, 128 + gy)); data[o++] = at(S + x * step, y * step); data[o++] = H[y * size + x];
    }
  }
  const t = new THREE.DataArrayTexture(data, size, size, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
