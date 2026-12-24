/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner: "TurboWarp beat us with their update": TurboWarp 1.17's debugger shows which blocks take the most time):
   "Script profiler" (idea from TurboWarp's debugger and Scratch Addons, ZapWarp's own code).
   Tools → Script profiler opens a small window over the code area. While it is open, every turn of every script is timed, and the
   window lists the scripts that took the most time in the last second: their sprite, their first blocks, milliseconds per second
   and their share. Clones that run the same script count together. Click a script to go to it.
   While the window is open the timing costs some speed (ZapWarp's fastest way of running scripts waits until it is closed);
   closing it stops the timing. Nothing in the project is changed. */
(() => {
let P = null;   // the open profiler: { box, list, sum, wrap, inner, timer, paused, cur, last }
window.GW_CUSTOMIZE?.define('script-profiler', {
  css: `#zwcProf{position:fixed;right:18px;bottom:18px;z-index:9000;width:min(380px,calc(100vw - 36px));max-height:min(56vh,520px);display:flex;flex-direction:column;border-radius:12px;border:1px solid rgba(124,92,255,.55);background:#141425;color:#ececf6;box-shadow:0 14px 40px rgba(0,0,0,.45);font:13px/1.35 system-ui,sans-serif}
#zwcProf header{display:flex;align-items:center;gap:8px;padding:9px 10px 9px 12px;border-bottom:1px solid rgba(124,92,255,.35)}
#zwcProf header b{flex:1;font-size:14px}
#zwcProf header button{border:1px solid rgba(124,92,255,.45);background:rgba(124,92,255,.14);color:inherit;border-radius:7px;padding:4px 8px;font:600 12px/1 system-ui,sans-serif;cursor:pointer}
#zwcProf header button:hover,#zwcProf header button:focus-visible{background:rgba(124,92,255,.3);outline:none}
#zwcProf .zwc-pf-sum{padding:8px 12px 4px;opacity:.85}
#zwcProf .zwc-pf-list{overflow:auto;padding:4px 8px 10px}
#zwcProf .zwc-pf-row{display:block;width:100%;text-align:left;border:0;background:none;color:inherit;padding:5px 6px;border-radius:7px;cursor:pointer;font:inherit}
#zwcProf .zwc-pf-row:hover,#zwcProf .zwc-pf-row:focus-visible{background:rgba(124,92,255,.18);outline:none}
#zwcProf .zwc-pf-top{display:flex;gap:8px;align-items:baseline}
#zwcProf .zwc-pf-ms{flex:none;min-width:64px;font-weight:800;font-variant-numeric:tabular-nums}
#zwcProf .zwc-pf-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#zwcProf .zwc-pf-bar{height:4px;border-radius:3px;margin-top:4px;background:linear-gradient(90deg,#8b5cf6,#facc15);min-width:2px}
#zwcProf .zwc-pf-empty{padding:10px 6px;opacity:.75}
html.zwc-light #zwcProf{background:#fff;color:#1e1b4b;border-color:#c4b5fd;box-shadow:0 14px 40px rgba(76,29,149,.18)}
@media (prefers-reduced-motion:reduce){#zwcProf *{transition:none!important}}`,
  on(k) { k.tool('Script profiler', 'fa-stopwatch', () => (P ? close() : open(k))); k.undo(close); }
});

const ST = () => { try { return ScriptThread; } catch { return null; } };   // ZapWarp's script class (declared in the editor's own code)
const spriteName = s => !s ? 'Sprite' : s.isStage || s.stageProxy ? 'Stage' : (s.name || 'Sprite');
const words = el => {   // a block's own words: dropdowns and number boxes by their value, the blocks inside a C block left out
  if (!el) return ''; let out = '';
  const walk = n => { for (const c of n.childNodes) {
    if (c.nodeType === 3) out += c.nodeValue + ' ';
    else if (c.nodeType === 1) { if (c.classList.contains('scratch-block')) continue;
      if (c.tagName === 'SELECT') out += (c.selectedOptions[0]?.textContent || c.value || '') + ' ';
      else if (c.tagName === 'INPUT' || c.tagName === 'TEXTAREA') out += (c.value || '') + ' ';
      else if (c.classList.contains('fa-flag')) out += 'green flag ';
      else walk(c); } } };
  walk(el); return out.replace(/\s+/g, ' ').trim();
};

function keyOf(th) {   // one entry per script: the script's stack in the code area (clones running the same script share it)
  const b = th.blocks && th.blocks[0], st = b && b.parentElement;
  return st || th.blocks || th;
}
function labelOf(th, st) {
  const first = st && st.firstElementChild, second = first && first.nextElementSibling;
  return [words(first), words(second)].filter(Boolean).join(' → ').slice(0, 80) || 'script';
}

function open(k) {
  const T = ST(); if (!T || !T.prototype || typeof T.prototype.step !== 'function') { k.toast('The script profiler can\'t run here.'); return; }
  const h = k.h, list = h('div', { class: 'zwc-pf-list' }), sum = h('div', { class: 'zwc-pf-sum' });
  const pause = h('button', { type: 'button', text: 'Pause' }), reset = h('button', { type: 'button', text: 'Reset' }), x = h('button', { type: 'button', title: 'Close', 'aria-label': 'Close the script profiler' }, k.icon('fa-xmark'));
  const box = h('section', { id: 'zwcProf', role: 'dialog', 'aria-label': 'Script profiler' }, h('header', {}, k.icon('fa-stopwatch'), h('b', { text: 'Script profiler' }), pause, reset, x), sum, list);
  document.body.appendChild(box);
  const ws = document.getElementById('workspace')?.getBoundingClientRect(), bw = box.offsetWidth;
  const place = (x, y) => { box.style.left = Math.max(4, Math.min(innerWidth - bw - 4, x)) + 'px'; box.style.top = Math.max(4, Math.min(innerHeight - box.offsetHeight - 4, y)) + 'px'; box.style.right = box.style.bottom = 'auto'; };
  if (ws && ws.width > bw + 40) { box.style.left = Math.max(4, ws.right - bw - 16) + 'px'; box.style.right = 'auto'; box.style.bottom = Math.max(4, innerHeight - ws.bottom + 64) + 'px'; }   // above the zoom buttons, growing upwards
  const bar = box.querySelector('header'); bar.style.cursor = 'move'; bar.style.touchAction = 'none';
  bar.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; const r = box.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top; bar.setPointerCapture(e.pointerId);
    const move = ev => place(ev.clientX - dx, ev.clientY - dy), up = () => { bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up); bar.removeEventListener('pointercancel', up); };
    bar.addEventListener('pointermove', move); bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up); });
  P = { box, list, sum, cur: new Map(), last: new Map(), lastAt: performance.now(), paused: false, inner: null, wrap: null, timer: 0, k };
  const inner = T.prototype.step;
  const wrap = function () {   // times one turn of one script
    if (wrap.off || !P || P.paused) return inner.apply(this, arguments);
    const t0 = performance.now();
    try { return inner.apply(this, arguments); }
    finally {
      const d = performance.now() - t0, key = keyOf(this); let e = P.cur.get(key);
      if (!e) { e = { ms: 0, turns: 0, th: this, clones: false }; P.cur.set(key, e); }
      e.ms += d; e.turns++; if (this.sprite && this.sprite.isClone) e.clones = true;
    }
  };
  P.inner = inner; P.wrap = wrap; T.prototype.step = wrap;
  const roll = () => {   // every second: the last second's numbers are shown, a new second starts
    if (!P || P.paused) return; const now = performance.now(), secs = Math.max(0.25, (now - P.lastAt) / 1000);
    P.last = P.cur; P.lastSecs = secs; P.cur = new Map(); P.lastAt = now; draw();
  };
  roll.gwRunCritical = true;   // keep counting every second while a project runs (editor timers are slowed down then, gw-run-throttle.js)
  P.timer = setInterval(roll, 1000);
  pause.onclick = () => { if (!P) return; P.paused = !P.paused; pause.textContent = P.paused ? 'Go on' : 'Pause'; if (!P.paused) { P.cur = new Map(); P.lastAt = performance.now(); } draw(); };
  reset.onclick = () => { if (!P) return; P.cur = new Map(); P.last = new Map(); P.lastAt = performance.now(); draw(); };
  x.onclick = close;
  draw();
}

function draw() {
  if (!P) return; const { list, sum, k } = P, h = k.h, secs = P.lastSecs || 1;
  const rows = [...P.last.entries()].map(([key, e]) => ({ key, e, per: e.ms / secs })).sort((a, b) => b.per - a.per);
  const total = rows.reduce((a, r) => a + r.per, 0), E = window.Engine;
  sum.textContent = P.paused ? 'Paused. Press Go on to time the scripts again.'
    : !E?.isRunning && !rows.length ? 'Press the green flag: the scripts that take the most time show up here.'
    : `Scripts used ${total < 10 ? total.toFixed(1) : Math.round(total)} ms of the last second (${Math.min(100, Math.round(total / 10))}%).`;
  list.replaceChildren(...(rows.length ? rows.slice(0, 15).map(({ key, e, per }) => {
    const st = key instanceof Element ? key : null, name = `${spriteName(e.th.sprite)}${e.clones ? ' and its clones' : ''}: ${labelOf(e.th, st)}`;
    return h('button', { type: 'button', class: 'zwc-pf-row', title: st && st.isConnected ? `Go to this script (${e.turns} turns in the last second)` : `${e.turns} turns in the last second`,
      onclick: () => { if (st && st.isConnected) k.jump(st); } },
      h('div', { class: 'zwc-pf-top' }, h('span', { class: 'zwc-pf-ms', text: (per < 10 ? per.toFixed(1) : String(Math.round(per))) + ' ms' }), h('span', { class: 'zwc-pf-name', text: name })),
      h('div', { class: 'zwc-pf-bar', style: `width:${Math.max(1, Math.round(100 * per / (rows[0].per || 1)))}%` }));
  }) : [h('div', { class: 'zwc-pf-empty', text: P.paused ? '' : 'No script has run in the last second.' })]));
}

function close() {
  if (!P) return; const T = ST();
  clearInterval(P.timer);
  if (T && T.prototype.step === P.wrap) T.prototype.step = P.inner;   // ZapWarp's fastest way of running scripts comes back
  else if (P.wrap) P.wrap.off = true;                                  // something was added on top since: just stop timing
  P.box.remove(); P = null;
}
})();
