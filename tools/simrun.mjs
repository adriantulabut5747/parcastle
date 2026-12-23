// The map's own data for a simulated battle, read from the baked file.
import fs from 'fs'; import zlib from 'zlib'; import path from 'path'; const root = path.resolve(import.meta.dirname, '..');
export function worldOf(name) { const b = zlib.gunzipSync(fs.readFileSync(path.join(root, 'assets', `m_${name}.pc`))); const n = b.readUInt32LE(0), h = JSON.parse(b.subarray(4, 4 + n).toString()); return { roads: h.roads, routes: h.routes, spots: h.spots, gate: h.gate, bounds: h.bounds, swims: h.swims, wets: h.wets, tap: h.tap }; }
