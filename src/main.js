import { App } from './app.js'; import { io } from './assets.js'; import { S } from './save.js';
io.v = '?' + (document.documentElement.dataset.v || '0'); const app = new App(); if (new URLSearchParams(location.search).has('dev')) { window.app = app; window.S = S; }
app.boot().catch((e) => { console.error(e); const p = document.querySelector('.load p'); if (p) p.textContent = 'Something did not load. Check your connection and open the page again.' + (window.app ? ' ' + e.message + ' ' + (e.stack || '').slice(0, 600) : ''); });
