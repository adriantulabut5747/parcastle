// The first short battle: seven small steps, each one done by the player's own hand.
import { pt } from './turn.js'; import { h, btn, clear } from './dom.js'; import { S, save } from './save.js';
const ST = [
  { see: 5, at: (L) => L.spot(5), text: 'This ring of stones is an empty plot. Tap it.', ok: (L) => L.hud.menuE && !L.s.towers[L.hud.sel]?.k && ((L.a = L.hud.sel), (L.b = L.a === 3 ? 5 : 3), 1) },
  { only: 'bar', at: (L) => (L.free() ? L.item('Barracks') : L.spot(L.a)), text: 'Tap the Barracks. Three soldiers will hold the road.', ok: (L) => L.s.towers.some((t) => t.k === 'bar') && ((L.a = L.s.towers.findIndex((t) => t.k === 'bar')), (L.b = L.a === 3 ? 5 : 3), 1) },
  { see: 3, only: 'net', at: (L) => (L.free() ? L.item('Net Post') : L.spot(L.b)), text: (L) => (L.free() ? 'Choose the Net Post. Nets slow a whole group.' : 'Now tap this plot, for a tower that helps them.'), ok: (L) => { const T = L.s.towers.find((t) => t.k === 'net'); if (T) L.b = T.i; return T; } },
  { see: 'horn', at: (L) => L.horn(), text: 'Tap the horn and the first ones come.', ok: (L) => L.s.wn >= 0 },
  { see: 'hero', at: (L) => (L.hud.hero === 0 ? L.near() : L.hero(0)), text: (L) => (L.hud.hero === 0 ? 'Now tap the road beside your soldiers.' : 'This is the Sniper. Tap the picture, then tap the road beside your soldiers.'), ok: (L) => L.s.H[0].ord },
  { at: (L) => L.skill(0), text: 'A skill that glows is ready. Tap it: Long Shot goes through everyone on the road.', ok: (L) => L.cast, wait: (L) => L.s.E.length > 1 },
  { at: (L) => (L.hud.aim?.k === 'men' ? L.near() : L.call(0)), text: (L) => (L.hud.aim?.k === 'men' ? 'Now tap the road.' : 'Two villagers will help whenever you ask. Tap this, then the road.'), ok: (L) => L.men },
  { at: (L) => (L.hud.menuE && L.hud.sel === L.b ? L.item('up') : L.spot(L.b)), text: (L) => (L.hud.menuE && L.hud.sel === L.b ? 'Tap the picture at the top to make it stronger.' : 'Gold comes from everyone you beat. Tap your Net Post to make it stronger.'), ok: (L) => !L.s.towers[L.b].k || L.s.towers[L.b].lv > 0, wait: (L) => L.s.gold >= 100 },
  { text: 'That is all there is to know. Hold the gate until the last one falls.', ok: () => false },
];
export class Lesson {
  constructor(app, hud, s) { this.app = app; this.hud = hud; this.s = s; this.i = -1; this.box = h('div.tut.paper.rise', { style: 'left:50%;translate:-50% 0;top:calc(var(--u)*3 + var(--st))' }); this.sp = h('div.spot'); hud.root.append(this.sp, this.box); this.next(); const c = app.cmd.bind(app); app.cmd = (o) => { const r = c(o); if (r !== false) { if (o.c === 'cast') this.cast = 1; if (o.c === 'men') this.men = 1; } return r; }; this.undo = () => (app.cmd = App_cmd.bind(app)); const App_cmd = Object.getPrototypeOf(app).cmd; }
  next() { this.i++; const q = ST[this.i]; this.hud.only = q.only; this.look(q.see); if (q.see === 'horn') this.hud.waveUi(); if (q.only && this.hud.menuE && !this.s.towers[this.hud.sel]?.k) this.hud.buildMenu(this.hud.sel); this.say(); }
  say() { const q = ST[this.i], t = typeof q.text === 'function' ? q.text(this) : q.text; if (t === this.t && this.ti === this.i) return; this.t = t; this.ti = this.i; clear(this.box).append(h('div.row.sp', h('span', t), btn('Skip', () => this.end(), { title: 'Skip the lesson' }))); this.box.classList.remove('rise'); void this.box.offsetWidth; this.box.classList.add('rise'); }
  // the picture goes to what the words are about
  look(w) { if (w === undefined) return; const c = this.hud.B.cam, s = this.s; let p; if (w === 'horn') p = this.hud.hn[0]?.p; else { const T = s.towers[w === 'hero' ? this.a : w === 3 ? this.b ?? 3 : w]; p = T; } if (!p) return; c.td = this.hud.dMax * (w === 'horn' ? .92 : .74); if (w === 'horn') { c.tx = (p.x + s.towers[this.a].x) / 2; c.tz = (p.z + s.towers[this.a].z) / 2; } else { c.tx = p.x; c.tz = p.z; } }
  free() { return this.hud.menuE && !this.s.towers[this.hud.sel]?.k; }
  near() { const T = this.s.towers[this.a], p = T?.rally || T; return p && this.hud.B.proj(p.x ?? p[0], this.hud.B.y(p.x ?? p[0], p.z ?? p[1]), p.z ?? p[1]); }
  spot(i) { const T = this.s.towers[i]; return this.hud.B.proj(T.x, T.y + .3, T.z); } mid(e) { if (!e) return null; const r = e.getBoundingClientRect(); return pt(r.left + r.width / 2, r.top + r.height / 2); } item(t) { const m = this.hud.menuE; return m ? this.mid(t === 'up' ? m.querySelector('button') : m.querySelector(`[title="${t}"]`)) : null; } horn() { return this.mid(this.hud.hn[0]?.el); } hero(i) { return this.mid(this.hud.hs[i].face); } skill(i) { return this.mid(this.hud.hs[i].sk[0].b); } call(i) { return this.mid(this.hud.calls[i].b); }
  update() { const q = ST[this.i]; if (!q || this.done) return; if (this.i < 3 && this.s.gold < 75) this.s.gold = 75; this.say(); const w = q.wait && !q.wait(this); this.box.style.opacity = w ? 0 : 1; const p = !w && q.at?.(this); this.sp.style.display = p ? '' : 'none'; if (p) { this.sp.style.left = p[0] + 'px'; this.sp.style.top = p[1] + 'px'; } this.aside(); if (q.ok(this)) { this.app.snd('ui_buy'); this.next(); } }
  aside() { // the note steps down when a ring of towers opens behind it
    const m = this.hud.menuE, y = 'calc(var(--u)*3 + var(--st))'; if (m !== this.mm) { this.mm = m; this.box.style.top = y; this.box.style.bottom = ''; this.low = 0; } if (!m || this.low) return; const a = this.box.getBoundingClientRect();
    if ([...m.querySelectorAll('button')].some((e) => { const b = e.getBoundingClientRect(); return b.left < a.right && b.right > a.left && b.top < a.bottom && b.bottom > a.top; })) { this.low = 1; this.box.style.top = 'auto'; this.box.style.bottom = 'calc(var(--u)*4)'; }
  }
  stop() { this.done = 1; this.undo(); this.sp.remove(); this.box.remove(); }
  end() { if (this.done) return; S.lesson = 1; save(); this.stop(); this.app.go('map', 'larchfall'); }
}
