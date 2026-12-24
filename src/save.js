// What the player has earned, kept on this device only.
import { PLACES, HERO_AT, UP_COST, UPS } from './data.js';
const K = 'parcastle.v1'; const fresh = () => ({ maps: {}, ups: {}, seen: {}, heroes: ['sniper', 'ken'], set: { music: .7, sfx: .8, q: 'auto', shake: true }, lesson: 0, kills: 0, battles: 0, medals: {}, met: {}, taps: {}, pets: {} });
export let S = fresh(); try { const o = JSON.parse(localStorage.getItem(K)); if (o && typeof o === 'object') { const f = fresh(); S = { ...f, ...o, set: { ...f.set, ...o.set } }; } } catch { /* a private window, or nothing saved yet */ }
export const save = () => { try { localStorage.setItem(K, JSON.stringify(S)); } catch { /* full or blocked: the game goes on */ } };
export const wipe = () => { const set = S.set; for (const k in S) delete S[k]; Object.assign(S, fresh(), { set }); save(); };
export const cleared = () => PLACES.filter((p) => (S.maps[p]?.normal || 0) > 0).length;
export const open = (p) => { const i = PLACES.indexOf(p); return i <= 0 || (S.maps[PLACES[i - 1]]?.normal || 0) > 0; };
export const hasHero = (k) => cleared() >= HERO_AT[k];
export const starsOf = (p) => { const m = S.maps[p] || {}; return (m.normal || 0) + (m.hard ? 1 : 0) + ((m.endless || 0) >= 20 ? 1 : 0); };
export const allStars = () => PLACES.reduce((a, p) => a + starsOf(p), 0);
export const spent = () => Object.entries(S.ups).reduce((a, [k, n]) => a + UP_COST.slice(0, n).reduce((x, y) => x + y, 0) * (UPS[k] ? 1 : 0), 0);
