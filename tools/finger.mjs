// a pretend finger for tools/app.mjs: presses land on the picture the way a phone sends them, a little off and never quite still
export const finger = ({ app, step, $, win }) => {
  const cv = $('#c'); let id = 1; const real = app.G.render.bind(app.G); const ev = (el, t, x, y) => { const e = new win.MouseEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: y }); Object.defineProperty(e, 'pointerId', { value: id }); Object.defineProperty(e, 'pointerType', { value: 'touch' }); el.dispatchEvent(e); };
  return {
    fast(on) { app.G.render = on ? () => { app.G.cam.updateMatrixWorld(); app.G.lamps.length = 0; } : real; },
    async tap(x, y, j = 0) { ev(cv, 'pointerdown', x, y); await step(1); ev(cv, 'pointermove', x + j, y + j * .6); await step(2); ev(cv, 'pointerup', x + j, y + j * .6); id++; await step(3); },
    async drag(a, b, n = 8) { ev(cv, 'pointerdown', ...a); for (let i = 1; i <= n; i++) { ev(cv, 'pointermove', a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n); await step(1); } ev(cv, 'pointerup', ...b); id++; await step(3); },
    // draw something out of its button and let go over the ground
    async pull(el, a, b, n = 8) { ev(el, 'pointerdown', ...a); for (let i = 1; i <= n; i++) { ev(el, 'pointermove', a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n); await step(1); } ev(el, 'pointerup', ...b); id++; await step(3); },
  };
};
