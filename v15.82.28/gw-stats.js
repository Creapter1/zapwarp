/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
// G-Warp visit counter (v15.58.0, owner 2026-10-26: "how many people visit and are active online, in the app or the web").
// Counts devices (each one once), opens of the app and who is online right now - on the website and in the app.
// 26 Dec 2026 (owner: "I want the exact amount, not the same people going in and out"): the website count starts again from zero and
// counts a device ONCE, whichever page it opens first; coming back or refreshing adds nothing. "Website visits" are not counted any more.
// The app's own numbers and "online now" work as before.
// Stores ONLY numbers and a random session code: no names, no IP address, no location, no cookies.
// Uses a free Firebase Realtime Database (access rules: a separate database.rules.json). Numbers: stats.html
(() => {
  const DB = 'https://gwarp-stats-16c00-default-rtdb.firebaseio.com'; // <- the owner's database link, e.g. 'https://gwarp-stats-default-rtdb.firebaseio.com' (empty = counter off)
  window.GW_STATS_DB = DB;
  if (!DB || !/^(creapter1\.github\.io|(www\.)?playzapwarp\.com)$/.test(location.hostname)) return; // only the real site: not tests, not downloaded copies
  if (/stats\.html$/.test(location.pathname)) return; // looking at the numbers is not a visit
  const where = /app\.html$/.test(location.pathname) ? 'app' : 'site';
  const send = (path, body, method = 'PUT') => fetch(`${DB}/${path}.json`, { method, body: body === undefined ? undefined : JSON.stringify(body), keepalive: true }).then(r => r.ok, () => false);
  /* 9 Dec 2026 (owner): open any page once with #nocount (or ?nocount) and this browser's visits are not counted any more;
     #count switches it back. "Online now" still shows the tab. */
  let mine = false; try { const q = location.hash + location.search; if (/[#?&]nocount\b/.test(q)) localStorage.setItem('gw-nocount', '1'); if (/[#?&]count\b/.test(q)) localStorage.removeItem('gw-nocount'); mine = !!localStorage.getItem('gw-nocount'); } catch {}
  const add1 = k => { if (!mine) send('counts/' + k, { '.sv': { increment: 1 } }); };
  if (where === 'app') {
    add1('appVisits');
    try { if (!localStorage.getItem('gw-counted-app')) { localStorage.setItem('gw-counted-app', '1'); add1('appPeople'); } } catch {}
  }
  /* The device count. The marker 'gw-device' is only "1": it is not an id and is never sent. It is set before sending, so two pages
     opened together count once, and taken back if the number could not be saved, so the next page tries again. Not counted: search
     robots and test browsers, pages loaded but never looked at, and browsers that can't remember the marker (they would count each time). */
  const robot = navigator.webdriver || /bot\b|crawl|spider|slurp|headless|lighthouse|preview/i.test(navigator.userAgent);
  const device = () => {
    if (mine || robot || document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', device);
    try {
      if (localStorage.getItem('gw-device')) return; localStorage.setItem('gw-device', '1'); if (localStorage.getItem('gw-device') !== '1') return;
      send('counts/sitePeople', { '.sv': { increment: 1 } }).then(ok => { if (!ok) localStorage.removeItem('gw-device'); });
    } catch {}
  };
  document.addEventListener('visibilitychange', device); device();
  // "online now" = this tab is open and visible; a heartbeat every 30 s, gone when the tab closes
  const id = Math.random().toString(36).slice(2, 12), me = `online/${where}/${id}`;
  const beat = () => { if (document.visibilityState === 'visible') send(me, { '.sv': 'timestamp' }); };
  beat(); setInterval(beat, 30000); document.addEventListener('visibilitychange', beat);
  addEventListener('pagehide', () => send(me, undefined, 'DELETE'));
})();
