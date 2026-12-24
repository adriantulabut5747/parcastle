// node tools/repack.mjs [files]   squeezes the packs that art/*.py writes: better triangle order, meshopt coding, and the full-detail
// copy split into its own file (x.hi.pc) so a phone never downloads it. Safe to run twice: files already squeezed are left alone.
import fs from 'fs'; import zlib from 'zlib'; import { MeshoptEncoder as E, MeshoptSimplifier as Z } from 'meshoptimizer';
await E.ready; const files = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync('assets').filter((f) => /^(p_|f_|h_|t_|bits)/.test(f) && f.endsWith('.pc') && !f.endsWith('.hi.pc')).map((f) => 'assets/' + f);
let A = 0, L = 0, H = 0; for (const f of files) {
  let b = fs.readFileSync(f); const s0 = b.length; if (b[0] === 0x1f) b = zlib.gunzipSync(b); const n = b.readUInt32LE(0), h = JSON.parse(b.subarray(4, 4 + n).toString()); if (h.v === 2) { const hs = f.replace('.pc', '.hi.pc'); A += s0; L += s0; H += fs.existsSync(hs) ? fs.statSync(hs).size : 0; continue; }
  const buf = Buffer.from(b.subarray(4 + n)).buffer.slice(0); const src = new Uint8Array(b.subarray(4 + n)).buffer; const out = [{ parts: [], o: 0 }, { parts: [], o: 0 }], heads = [{ v: 2, models: {} }, { v: 2, models: {} }];
  for (const [name, m] of Object.entries(h.models)) m.lod.forEach((l, k) => {
    const T = (Ty, o, c, w) => { const a = new Ty(src, o, l.n * c), r = new Ty(l.n * w); for (let j = 0; j < c; j++) for (let i = 0; i < l.n; i++) r[i * w + j] = a[j * l.n + i]; return r; };
    let ix = l.w ? new Uint32Array(src.slice(l.ix, l.ix + l.i * 4)) : Uint32Array.from(new Uint16Array(src.slice(l.ix, l.ix + l.i * 2))); const [map, uniq] = E.reorderMesh(ix, true, true);
    const re = (a, w) => { const r = new a.constructor(uniq * w); for (let i = 0; i < l.n; i++) if (map[i] !== 0xffffffff) for (let j = 0; j < w; j++) r[map[i] * w + j] = a[i * w + j]; return r; };
    const P = re(T(Uint16Array, l.p, 3, 4), 4), N = re(T(Int8Array, l.nr, 4, 4), 4), U = re(T(Int16Array, l.uv, 2, 2), 2), C = re(T(Uint8Array, l.c, 4, 4), 4), K = re(T(Uint8Array, l.k, 4, 4), 4);
    const span = Math.max(...m.sz); const cut = span < 1.2 ? 12 : span < 6 ? 6 : 3; for (let i = 0; i < P.length; i++) P[i] = Math.min(65535, Math.round(P[i] / cut) * cut); for (let i = 0; i < N.length; i++) if (i % 4 < 3) N[i] = Math.max(-127, Math.min(127, Math.round(N[i] / 3) * 3)); for (let i = 0; i < C.length; i++) if (i % 4 < 3) C[i] = Math.min(255, Math.round(C[i] / 2) * 2);
    const w = m.lod.length > 1 && k === 0 ? 1 : 0, o = out[w]; const put = (u8) => { const at = o.o; o.parts.push(u8); o.o += u8.length; const pad = (4 - o.o % 4) % 4; if (pad) { o.parts.push(new Uint8Array(pad)); o.o += pad; } return [at, u8.length]; };
    const enc = (a, s) => put(E.encodeVertexBuffer(new Uint8Array(a.buffer, a.byteOffset, a.byteLength), uniq, s)); const kz = K.every((v, i) => v === K[i % 4]);
    const q = { n: uniq, i: ix.length, p: enc(P, 8), nr: enc(N, 4), uv: enc(U, 4), c: enc(C, 4), k: kz ? [...K.slice(0, 4)] : enc(K, 4), kz: kz ? 1 : undefined, ix: put(E.encodeIndexBuffer(new Uint8Array(ix.buffer), ix.length, 4)) };
    const M = (heads[w].models[name] ??= w ? {} : { lo: m.lo, sz: m.sz, bones: m.bones, marks: m.marks, extra: m.extra }); if (w) M.l = q; else (M.lod ??= []).push(q);
  });
  const { models: _, ...rest } = h; Object.assign(heads[0], rest, { v: 2, models: heads[0].models, hi: out[1].o > 0 }); const wr = (hd, o, to) => { let j = Buffer.from(JSON.stringify(hd)); while ((4 + j.length) % 4) j = Buffer.concat([j, Buffer.from(' ')]); const l4 = Buffer.alloc(4); l4.writeUInt32LE(j.length); const z = zlib.gzipSync(Buffer.concat([l4, j, ...o.parts.map((x) => Buffer.from(x.buffer, x.byteOffset, x.byteLength))]), { level: 9 }); fs.writeFileSync(to, z); return z.length; };
  const a = wr(heads[0], out[0], f), c = out[1].o ? wr(heads[1], out[1], f.replace('.pc', '.hi.pc')) : 0; A += s0; L += a; H += c; console.log(f, s0 >> 10, '->', a >> 10, '+', c >> 10);
}
console.log('all', A >> 10, 'K ->', L >> 10, 'K +', H >> 10, 'K full detail');
