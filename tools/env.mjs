// Runs the game's own drawing code in node, with no browser: a WebGL 2 context, file reads instead of fetch, a canvas for pictures.
import createGL from 'gl'; import fs from 'fs'; import zlib from 'zlib'; import path from 'path'; import { createCanvas, loadImage } from '@napi-rs/canvas';
const root = path.resolve(import.meta.dirname, '..'); const noop = () => {};
export function stubs() { globalThis.self ??= globalThis; globalThis.window ??= globalThis; globalThis.document ??= { createElement: (t) => (t === 'canvas' ? createCanvas(16, 16) : { style: {}, addEventListener: noop }), createElementNS: (_, t) => (t === 'canvas' ? createCanvas(16, 16) : { style: {}, addEventListener: noop }), addEventListener: noop }; globalThis.requestAnimationFrame ??= noop; }
stubs();
export async function gfx(w, h, quality = 2) {
  const { Gfx } = await import('../src/gfx.js'); const A = await import('../src/assets.js'); const gl = createGL(w, h, { preserveDrawingBuffer: true, antialias: false }, { contextType: 'webgl2' });
  A.io.bytes = async (p) => new Uint8Array(fs.readFileSync(path.join(root, 'assets', p))); A.io.gunzip = async (b) => new Uint8Array(zlib.gunzipSync(b)); A.io.gray = async (p) => { const im = await loadImage(fs.readFileSync(path.join(root, 'assets', p))); const c = createCanvas(im.width, im.height), g = c.getContext('2d'); g.drawImage(im, 0, 0); return { w: im.width, h: im.height, d: g.getImageData(0, 0, im.width, im.height).data }; }; A.io.rgba = async (p) => { const r = await A.io.gray(p); return { width: r.w, height: r.h, data: r.d }; };
  const canvas = { width: w, height: h, style: {}, addEventListener: noop, removeEventListener: noop, getContext: () => gl }; const G = new Gfx(canvas, { context: gl, quality, width: w, height: h, ratio: 1, preserve: true });
  const shot = (file, crop) => { const px = new Uint8Array(w * h * 4); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px); const c = createCanvas(w, h), g = c.getContext('2d'), im = g.createImageData(w, h); for (let y = 0; y < h; y++) im.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); for (let i = 3; i < im.data.length; i += 4) im.data[i] = 255; g.putImageData(im, 0, 0); if (file) fs.writeFileSync(file, file.endsWith('png') ? c.toBuffer('image/png') : c.toBuffer('image/jpeg', 90)); return c; };
  return { G, gl, A, shot };
}
