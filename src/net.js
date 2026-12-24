// Two players, one battle. Only taps and orders travel: both phones run the same rules from the same seed.
// One side leads: a few times a second it closes a turn (a quarter second of battle) with whatever both players ordered in
// it, and the other side plays the turns it is given. Every turn is kept, so a player who drops can come back and
// catch up, and if the leader drops the other one takes over where they stood. Uses Supabase Realtime broadcast only.
import { DT } from './sim.js'; import { HEROES } from './data.js'; import { S } from './save.js';
const URL_ = 'wss://cvdyhnrdmsvydfilberz.supabase.co/realtime/v1/websocket', KEY = 'sb_publishable_S2GsBaezeATRw3AAZCmkvA_UPNByZZN', V = 2; export const TURN = 10, GONE = 7; const LET = 'BCDFGHJKLMNPQRSTVWXZ'; const { min, max } = Math;
const store = { get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* private window */ } } };
// ---- one channel, kept open
export class Wire {
  constructor(topic, on) { this.topic = 'realtime:' + topic; this.on = on; this.ref = 1; this.up = false; this.tries = 0; this.dead = false; }
  open() { return new Promise((ok, no) => { this.ok = ok; this.no = no; this.dial(); this.t0 = setTimeout(() => { if (!this.up) { no(new Error('No answer from the room server. Check your connection.')); this.close(); } }, 12000); }); }
  dial() {
    if (this.dead) return; let w; try { w = this.w = new WebSocket(`${URL_}?apikey=${KEY}&vsn=1.0.0`); } catch (e) { return this.again(); }
    w.onopen = () => { this.jr = String(this.ref++); this.raw({ topic: this.topic, event: 'phx_join', payload: { config: { broadcast: { self: false, ack: false }, presence: { key: '' }, postgres_changes: [], private: false } }, ref: this.jr, join_ref: this.jr }); clearInterval(this.hb); this.hb = setInterval(() => this.raw({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(this.ref++) }), 22000); };
    w.onmessage = (m) => { let d; try { d = JSON.parse(m.data); } catch { return; } if (d.topic !== this.topic) return; if (d.event === 'phx_reply' && d.ref === this.jr) { if (d.payload?.status === 'ok') { this.up = true; this.tries = 0; clearTimeout(this.t0); this.ok?.(); this.ok = null; this.back?.(); } else { this.no?.(new Error('The room server said no. Try again in a moment.')); this.no = null; } } else if (d.event === 'broadcast' && d.payload?.event === 'm') this.on(d.payload.payload); else if (d.event === 'phx_close' || d.event === 'phx_error') w.close(); };
    w.onclose = () => { if (this.w !== w) return; this.up = false; clearInterval(this.hb); this.again(); }; w.onerror = () => {};
  }
  again() { if (this.dead) return; setTimeout(() => this.dial(), min(8000, 400 * 2 ** this.tries++)); }
  raw(o) { if (this.w?.readyState === 1) this.w.send(JSON.stringify(o)); }
  send(p) { if (this.up) this.raw({ topic: this.topic, event: 'broadcast', payload: { type: 'broadcast', event: 'm', payload: p }, ref: String(this.ref++), join_ref: this.jr }); }
  close() { this.dead = true; clearInterval(this.hb); clearTimeout(this.t0); try { this.w?.close(); } catch { /* already shut */ } }
}
const KEEP = new Set(['build', 'up', 'sell', 'skill', 'turn', 'boss', 'won', 'lost', 'wave']);
export class Net {
  constructor(app) { this.app = app; const ky = 'pc.id' + (globalThis.location ? new URLSearchParams(location.search).get('p') || '' : ''); let id = store.get(ky); if (!id) store.set(ky, (id = Math.random().toString(36).slice(2, 9))); this.id = id; this.stage = 'lobby'; this.lead = false; this.epoch = 0; this.reset(); this.map = S.last || 'larchfall'; this.mode = 'normal'; }
  reset() { this.hist = []; this.have = 0; this.cur = 0; this.q = []; this.out = []; this.acc = 0; this.k = 0; this.seen = 0; this.gone = false; this.rdy = false; this.fr = false; this.go = false; this.hs = {}; this.stall = 0; this.wentAt = 0; this.sent = 0; }
  now() { return performance.now() / 1000; }
  tell(o) { this.w?.send({ ...o, f: this.id, e: this.epoch }); }
  async wire(code) { this.code = code; this.w = new Net.Wire('parcastle-' + code.toLowerCase(), (m) => this.get(m)); this.w.back = () => { if (this.stage === 'battle' && !this.lead) this.tell({ k: 'need', n: this.have }); }; await this.w.open(); }
  // ---- opening and joining
  async host() { this.lead = true; this.me = 0; await this.wire(Array.from({ length: 4 }, () => LET[(Math.random() * LET.length) | 0]).join('')); this.app.go('room', this); }
  async join(code) { this.lead = false; this.me = 1; await this.wire(code); await new Promise((ok, no) => { this.ok = ok; const say = () => this.tell({ k: 'hi', v: V }); say(); let n = 0; this.jt = setInterval(() => { if (++n > 5) { clearInterval(this.jt); this.leave(true); no(new Error('Nobody is in that room. Check the four letters.')); } else say(); }, 1300); this.no = (t) => { clearInterval(this.jt); this.leave(true); no(new Error(t)); }; }); }
  set(map, mode) { this.map = map; this.mode = mode; }
  begin() { this.stage = 'pick'; this.picks = {}; this.app.go('heroes', { map: this.map, mode: this.mode, net: 1 }); }
  pick(h) { const f = this.picks[1 - this.me]; if (f === h) return this.note('Your friend already has ' + HEROES[h].name, 'Choose someone else.'); this.picks[this.me] = h; this.tell({ k: 'pick', h }); this.app.onPick?.(this.picks); this.start(); }
  start() { if (!this.lead || !this.picks[0] || !this.picks[1]) return; const up = { ...S.ups }; for (const k in this.fups || {}) up[k] = max(up[k] || 0, this.fups[k]); this.args = { map: this.map, mode: this.mode, heroes: [this.picks[0], this.picks[1]], seed: (Math.random() * 1e9) | 0, ups: up }; this.tell({ k: 'go', a: this.args, you: 1 - this.me }); this.launch(); }
  launch() { this.reset(); this.stage = 'battle'; this.seen = this.now(); this.run(); }
  run() { const a = this.args; this.app.battle(a.map, a.mode, a.heroes, { seed: a.seed, ups: a.ups, net: 1, me: this.gone ? -1 : this.me }); }
  note(t, s = '', pic) { const H = this.app.hud; if (H) H.banner(t, s, 1); else this.app.say?.(t + (s ? '. ' + s : '')); this.app.snd('horn_s'); }
  // ---- what the other side says
  get(m) {
    if (!m || m.f === this.id) return; const t = this.now(); if (this.fid && m.f !== this.fid) { if (m.k === 'hi' && this.lead) { if (this.gone && this.stage === 'battle') this.fid = m.f; else return this.tell({ k: 'full', to: m.f }); } else return; }
    if (m.to && m.to !== this.id) return; if (m.e > this.epoch && this.stage === 'battle') this.yield_(m.e); this.seen = t; if (this.gone && m.k !== 'bye' && this.stage === 'battle' && m.k !== 'hi') this.back();
    switch (m.k) {
      case 'hi': if (!this.lead) return; if (m.v !== V) return this.tell({ k: 'old', to: m.f }); this.fid = m.f; if (this.stage === 'battle' && this.args) { this.tell({ k: 'go', a: this.args, you: 1 - this.me }); return; } this.tell({ k: 'room', map: this.map, mode: this.mode, ups: S.ups }); if (this.stage === 'lobby') this.begin(); else if (this.picks?.[this.me]) this.tell({ k: 'pick', h: this.picks[this.me] }); break;
      case 'room': clearInterval(this.jt); this.fid = m.f; this.ok?.(); this.ok = null; this.map = m.map; this.mode = m.mode; if (this.stage === 'lobby') { this.tell({ k: 'ups', u: S.ups }); this.begin(); } break;
      case 'ups': this.fups = m.u; break; case 'full': this.no?.('That room already has two players.'); break; case 'old': this.no?.('One of you has an older version. Refresh the page on both sides.'); break;
      case 'pick': if (!this.picks) return; if (this.lead && this.picks[this.me] === m.h) { this.tell({ k: 'taken', h: m.h }); return; } this.picks[1 - this.me] = m.h; this.app.onPick?.(this.picks); this.start(); break;
      case 'taken': if (this.picks) { delete this.picks[this.me]; this.app.onPick?.(this.picks); this.note('Your friend already has ' + HEROES[m.h].name, 'Choose someone else.'); } break;
      case 'go': if (this.lead) return; clearInterval(this.jt); this.ok?.(); this.ok = null; this.fid = m.f; this.epoch = max(this.epoch, m.e || 0); this.me = m.you ?? 1; if (this.stage === 'battle' && this.args?.seed === m.a.seed) return; this.args = m.a; this.launch(); break;
      case 'rdy': if (this.lead) { this.fr = true; if (this.cur > 0) this.replay(m.n || 0); } break;
      case 'c': if (this.lead) for (const c of m.c) this.q.push([1 - this.me, c]); break;
      case 't': if (this.lead) return; this.take(m.n, m.c); this.go = true; break;
      case 'r': if (this.lead) return; if (m.all && this.differs(m)) { this.hist = []; this.have = 0; this.load(m); this.cur = 0; this.go = true; this.run(); return; } this.load(m); this.go = true; break;
      case 'need': if (this.lead) this.replay(m.n, m.all); break;
      case 'a': if (this.lead) { this.fn = m.n; if (m.h !== undefined && this.hs[m.n] !== undefined && this.hs[m.n] !== m.h && (this.fixes = (this.fixes || 0) + 1) < 4) { console.warn('out of step at', m.n); this.replay(0, 2); } } break;
      case 'say': this.app.hud?.friendSays?.(m.i); break;
      case 'bye': if (this.stage === 'battle') this.lost('Your friend left'); else { this.note('Your friend left the room'); this.leave(true); this.app.go('coop'); } break;
    }
  }
  take(n, c) { if (n < this.have) return; if (n > this.have) { (this.early ??= {})[n] = c; if (this.now() - this.sent > .6) { this.sent = this.now(); this.tell({ k: 'need', n: this.have }); } return; } this.hist[n] = c; this.have++; while (this.early?.[this.have]) { this.hist[this.have] = this.early[this.have]; delete this.early[this.have]; this.have++; } }
  replay(n, all = 0) { const L = []; for (let i = n; i < this.cur; i++) if (this.hist[i]?.length) L.push([i, this.hist[i]]); this.tell({ k: 'r', n, to_: this.cur, l: L, all }); }
  load(m) { for (let i = this.have; i < m.to_; i++) this.hist[i] = []; for (const [i, c] of m.l) if (i >= this.have) this.hist[i] = c; this.have = max(this.have, m.to_); while (this.early?.[this.have]) { this.hist[this.have] = this.early[this.have]; delete this.early[this.have]; this.have++; } }
  differs(m) { if (m.all > 1 || m.to_ < this.cur) return true; const T = Object.fromEntries(m.l); for (let i = 0; i < this.cur; i++) if (JSON.stringify(this.hist[i] || []) !== JSON.stringify(T[i] || [])) return true; return false; }
  // ---- somebody is gone, or back
  lost(t) { if (this.gone || this.app.sim?.over) return; this.gone = true; if (!this.lead) { this.lead = true; this.epoch++; this.me = this.me ?? 1; this.cur = min(this.cur, this.have); } const H = this.app.hud; if (H) H.me = -1; this.note(t, `Both heroes are yours. Room ${this.code} stays open.`); this.app.hud?.netUi?.(this); }
  back() { this.gone = false; this.fr = true; const H = this.app.hud; if (H) H.me = this.me; this.note('Your friend is back', 'One hero each again.'); this.app.hud?.netUi?.(this); }
  yield_(e) { // the other one took over while we were away: step back, and see whether our past is theirs
    this.epoch = e; if (!this.lead) return; this.lead = false; this.gone = false; this.q = []; this.hist.length = this.cur; this.have = this.cur; this.early = null; const H = this.app.hud; if (H) H.me = this.me; this.app.hud?.netUi?.(this); this.tell({ k: 'need', n: 0, all: 1 });
  }
  // ---- orders
  send(c) { if (this.lead) this.q.push([this.me, c]); else this.out.push(c); return true; }
  say(i) { this.tell({ k: 'say', i }); }
  apply(L) { const s = this.app.sim; for (const [w, c] of L) { if ((c.c === 'hero' || c.c === 'cast') && c.h !== w && !c.x2) continue; s.cmd(c); } }
  // ---- called every frame of the battle
  pump(dt) {
    const app = this.app, s = app.sim, t = this.now(); if (!this.rdy) { this.rdy = true; this.t0 = t; this.last = 0; }
    if (!this.lead) { if (this.out.length && t - this.sent > .16) { this.tell({ k: 'c', c: this.out }); this.out = []; this.sent = t; } if (!this.go && t - this.last > 1.2) { this.last = t; this.tell({ k: 'rdy', n: this.have }); } }
    if (t - this.seen > GONE && !this.gone && (this.go || this.cur > 0)) this.lost('Your friend dropped out');
    if (this.lead && !this.go) { if (this.fr || this.gone || t - this.t0 > 25) { this.go = true; app.hud?.netUi?.(this); } else { app.hud?.wait_?.('Waiting for your friend'); app.acc = 0; return; } }
    const back = this.have - this.cur; let budget = 1; if (!this.lead) { if (back > 6) { const end = performance.now() + 24; while (this.cur < this.have - 1 && performance.now() < end && !s.over) this.turn(s, 1); app.acc = 0; app.hud?.wait_?.('Catching up'); return; } budget = back > 3 ? 1.3 : back > 1 ? 1.06 : 1; }
    app.acc += min(dt, .1) * budget; let n = 0;
    while (app.acc >= DT && n++ < 9) { if (this.k === 0 && !this.open(s)) { app.acc = min(app.acc, DT); this.stall += dt; if (this.stall > .9) app.hud?.wait_?.('Waiting for your friend'); return; } this.stall = 0; s.step(); app.acc -= DT; if (++this.k >= TURN) { this.k = 0; this.cur++; } } if (app.acc > DT) app.acc = DT; if (this.stall === 0) app.hud?.wait_?.('');
  }
  open(s) { // the next turn: the leader closes it, the other needs to have it
    const n = this.cur; if (this.lead) { const c = this.q.map(([w, c]) => [w, this.gone && (c.c === 'hero' || c.c === 'cast') ? { ...c, x2: 1 } : c]); this.q = []; this.hist[n] = c; this.have = n + 1; if (n % 8 === 0) this.hs[n] = s.hash(); if (!this.gone || n % 16 === 0) this.tell({ k: 't', n, c }); } else { if (n >= this.have) { if (this.now() - this.sent > 1.4) { this.sent = this.now(); this.tell({ k: 'need', n: this.have }); } return false; } if (n % 8 === 0) this.tell({ k: 'a', n, h: s.hash() }); } this.apply(this.hist[n]); return true;
  }
  turn(s, quiet) { if (this.k === 0) this.apply(this.hist[this.cur]); while (this.k < TURN) { s.step(); this.k++; } this.k = 0; this.cur++; if (quiet) s.ev = s.ev.filter((e) => KEEP.has(e.ev)); }
  done() { this.stage = 'over'; setTimeout(() => this.shut(), 4000); }
  shut() { this.w?.close(); this.w = null; if (this.app.net === this) this.app.net = null; }
  leave(quiet) { clearInterval(this.jt); if (this.stage !== 'over') this.tell({ k: 'bye' }); const w = this.w; this.w = null; setTimeout(() => w?.close(), 300); if (this.app.net === this) this.app.net = null; if (!quiet) this.app.go('coop'); }
}
Net.Wire = Wire;
export const SAYS = ['Over here', 'Well done', 'Hold on', 'Save the gold'];
