// node tools/app.mjs tools/adapttest.mjs 844 390 x   phones that do not exist: where does the picture settle on each, how soon, and does it stay put
export default async ({ app, win }) => {
  const S = JSON.parse(win.localStorage.getItem('parcastle.v1')); void S; const LV = [[1.75, 2, 1, 4], [1.45, 2, 1, 4], [1.25, 2, 2, 3], [1.15, 0, 2, 3], [1, 0, 2, 2], [.85, 0, 3, 2], [.7, 0, 3, 0]];
  const cost = (p) => { const [r, m, e, b] = LV[app.lv]; return Math.max(p.lock || 16.7, p.cpu + p.tri / e * .3 + p.tri * .7 + p.px * r * r * (m ? 1.18 : 1) + p.px * .12 * b); }; const real = app.level; app.level = (l) => { app.lv = Math.max(0, Math.min(6, l)); }; const scr = app.screen; app.screen = 'battle';
  const P = { 'strong phone': { cpu: 5, tri: 2, px: 2 }, 'middling': { cpu: 7, tri: 5, px: 5.5 }, 'weak': { cpu: 10, tri: 9, px: 9 }, 'very weak': { cpu: 14, tri: 14, px: 16 }, 'saving its battery, 30 a second': { cpu: 5, tri: 2, px: 2, lock: 33.3 }, 'slow at thinking, quick at drawing': { cpu: 24, tri: 2, px: 2 } };
  for (const [n, p] of Object.entries(P)) { app.lv = 1; app.ad = null; const at = []; let t = 0, last = 1; while (t < 90) { const d = cost(p) / 1000 * (1 + (Math.random() - .5) * .06); t += d; app.adapt(d); if (app.lv !== last) { last = app.lv; at.push(t.toFixed(0) + 's:' + last); } } console.log(n.padEnd(38), 'step', app.lv, (1000 / cost(p)).toFixed(0) + ' a second', ' ', at.join(' ')); }
  app.level = real; app.screen = scr; app.ad = null;
};
