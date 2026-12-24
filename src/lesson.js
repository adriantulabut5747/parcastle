// The first short battle: seven small steps, each one done by the player's own hand.
import { pt } from './turn.js'; import { h, btn, clear } from './dom.js'; import { S, save } from './save.js';
const ST = [
  { at: (L) => L.spot(5), text: 'This ring of stones is an empty plot. Tap it.', ok: (L) => L.hud.menuE && !L.s.towers[L.hud.sel]?.k && ((L.a = L.hud.sel), (L.b = L.a === 3 ? 5 : 3), 1) },
  { only: 'bar', at: (L) => L.item('Barracks'), text: 'Choose the Barracks. Three soldiers will hold the road.', ok: (L) => L.s.towers[L.a].k, back: (L) => !L.hud.menuE },
  { only: 'net', at: (L) => (L.hud.menuE && !L.s.towers[L.hud.sel]?.k ? L.item('Net Post') : L.spot(L.b)), text: 'Now a Net Post up here. Nets slow a whole group.', ok: (L) => { const T = L.s.towers.find((t) => t.k === 'net'); if (T) L.b = T.i; return T; } },
  { at: (L) => L.horn(), text: 'Ready? Sound the horn and the first ones come.', ok: (L) => L.s.wn >= 0 },
  { at: (L) => L.hero(0), text: 'This is the Sniper. Tap him, then tap the road near your soldiers.', ok: (L) => L.s.H[0].ord },
  { at: (L) => L.skill(0), text: 'When a skill glows it is ready. Long Shot goes through everyone on the road.', ok: (L) => L.cast, wait: (L) => L.s.E.length > 1 },
  { at: (L) => L.call(0), text: 'Two villagers will help whenever you ask. Tap this, then the road.', ok: (L) => L.men },
  { at: (L) => (L.hud.menuE && L.hud.sel === L.b ? L.item('up') : L.spot(L.b)), text: 'Gold comes from everyone you beat. Tap your Net Post and make it stronger.', ok: (L) => !L.s.towers[L.b].k || L.s.towers[L.b].lv > 0, wait: (L) => L.s.gold >= 100 },
  { text: 'That is all there is to know. Beat the last wave and the road is yours.', ok: () => false },
];
export class Lesson {
  constructor(app, hud, s) { this.app = app; this.hud = hud; this.s = s; this.i = -1; this.box = h('div.tut.paper.rise', { style: 'left:50%;translate:-50% 0;top:calc(var(--u)*3 + var(--st))' }); this.sp = h('div.spot'); hud.root.append(this.sp, this.box); this.next(); const c = app.cmd.bind(app); app.cmd = (o) => { const r = c(o); if (r !== false) { if (o.c === 'cast') this.cast = 1; if (o.c === 'men') this.men = 1; } return r; }; this.undo = () => (app.cmd = App_cmd.bind(app)); const App_cmd = Object.getPrototypeOf(app).cmd; }
  next() { this.i++; const q = ST[this.i]; clear(this.box).append(h('div.row.sp', h('span', q.text), btn('Skip', () => this.end(), { title: 'Skip the lesson' }))); this.hud.only = q.only; if (q.only && this.hud.menuE && !this.s.towers[this.hud.sel]?.k) this.hud.buildMenu(this.hud.sel); this.box.classList.remove('rise'); void this.box.offsetWidth; this.box.classList.add('rise'); }
  spot(i) { const T = this.s.towers[i]; return this.hud.B.proj(T.x, T.y + .3, T.z); } mid(e) { if (!e) return null; const r = e.getBoundingClientRect(); return pt(r.left + r.width / 2, r.top + r.height / 2); } item(t) { const m = this.hud.menuE; return m ? this.mid(t === 'up' ? m.querySelector('button') : m.querySelector(`[title="${t}"]`)) : null; } horn() { return this.mid(this.hud.hn[0]?.el); } hero(i) { return this.mid(this.hud.hs[i].face); } skill(i) { return this.mid(this.hud.hs[i].sk[0].b); } call(i) { return this.mid(this.hud.calls[i].b); }
  update() { const q = ST[this.i]; if (!q || this.done) return; if (this.i < 3 && this.s.gold < 75) this.s.gold = 75; if (q.back?.(this) && this.i > 0 && !q.ok(this)) { this.i -= 2; this.next(); return; } const w = q.wait && !q.wait(this); this.box.style.opacity = w ? 0 : 1; const p = !w && q.at?.(this); this.sp.style.display = p ? '' : 'none'; if (p) { this.sp.style.left = p[0] + 'px'; this.sp.style.top = p[1] + 'px'; } this.aside(); if (q.ok(this)) { this.app.snd('ui_buy'); this.next(); } }
  aside() { // the note steps down when a ring of towers opens behind it
    const m = this.hud.menuE, y = 'calc(var(--u)*3 + var(--st))'; if (m !== this.mm) { this.mm = m; this.box.style.top = y; this.box.style.bottom = ''; this.low = 0; } if (!m || this.low) return; const a = this.box.getBoundingClientRect();
    if ([...m.querySelectorAll('button')].some((e) => { const b = e.getBoundingClientRect(); return b.left < a.right && b.right > a.left && b.top < a.bottom && b.bottom > a.top; })) { this.low = 1; this.box.style.top = 'auto'; this.box.style.bottom = 'calc(var(--u)*4)'; }
  }
  end() { if (this.done) return; this.done = 1; S.lesson = 1; save(); this.undo(); this.app.go('map', 'larchfall'); }
}
