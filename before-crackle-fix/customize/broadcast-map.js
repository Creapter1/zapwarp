/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea C): "Broadcast diagram" (idea from TurboWarp Plus Editor and RemixWarp, ZapWarp's own
   code). Tools → Broadcast diagram lists every message: which sprites send it, which get it, and the messages nobody sends or
   nobody gets. Click a name to go to that script. It only reads the code. */
(() => {
window.GW_CUSTOMIZE?.define('broadcast-map', {
  css: `#zwcBroadcastMap .zwc-bm-sum{margin:0 0 10px;opacity:.8;font-size:13px}
#zwcBroadcastMap .zwc-bm-list{display:flex;flex-direction:column;gap:6px;max-height:min(60vh,520px);overflow:auto;padding-right:4px}
#zwcBroadcastMap .zwc-bm-row{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:center;padding:7px 8px;border-radius:9px;background:rgba(127,127,127,.08)}
#zwcBroadcastMap .zwc-bm-side{display:flex;flex-wrap:wrap;gap:4px;min-width:0}
#zwcBroadcastMap .zwc-bm-side.get{justify-content:flex-start}
#zwcBroadcastMap .zwc-bm-side.send{justify-content:flex-end}
#zwcBroadcastMap .zwc-bm-msg{display:flex;align-items:center;gap:6px;font-weight:800;white-space:nowrap;max-width:220px}
#zwcBroadcastMap .zwc-bm-msg span{overflow:hidden;text-overflow:ellipsis;padding:3px 10px;border-radius:999px;background:#ffbf00;color:#1f1300}
#zwcBroadcastMap .zwc-bm-msg i{opacity:.55;font-size:11px}
#zwcBroadcastMap .zwc-bm-chip{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:3px 9px;border-radius:7px;border:1px solid rgba(124,92,255,.45);background:rgba(124,92,255,.14);color:inherit;font:600 12px/1.3 system-ui,sans-serif;cursor:pointer}
#zwcBroadcastMap .zwc-bm-chip:hover,#zwcBroadcastMap .zwc-bm-chip:focus-visible{background:rgba(124,92,255,.3);outline:none}
#zwcBroadcastMap .zwc-bm-none{padding:3px 9px;border-radius:7px;border:1px dashed rgba(245,158,11,.7);color:#d97706;font:700 12px/1.3 system-ui,sans-serif}`,
  on(k) { k.tool('Broadcast diagram', 'fa-tower-broadcast', () => show(k)); }
});
function show(k) {
  const E = window.Engine, G = window.GW, ws = document.getElementById('workspaceCanvas'), msgs = new Map(), h = k.h;
  const who = st => { const s = E?.sprites?.[G?.stackOwner ? G.stackOwner(st) : 0]; return !s ? 'Sprite' : s.isStage || s.stageProxy ? 'Stage' : (s.name || 'Sprite'); };
  const slot = m => { let o = msgs.get(m); if (!o) msgs.set(m, o = { send: new Map(), get: new Map() }); return o; };
  const ANY = 'a message picked while the project runs';
  for (const st of ws ? ws.children : []) {
    if (!st.classList?.contains('block-stack')) continue;
    for (const b of st.querySelectorAll('.scratch-block[data-type="broadcast"],.scratch-block[data-type="broadcast_wait"],.scratch-block[data-type="when_broadcast"]')) {
      const sel = b.querySelector(':scope > .block-select'), hat = b.dataset.type === 'when_broadcast';
      const m = !hat && (b.hasAttribute('data-gw9-menu-expr') || sel?.hasAttribute('data-gw9-menu-expr')) ? ANY : (sel?.value || '').trim(); if (!m) continue;
      const side = hat ? slot(m).get : slot(m).send, n = who(st), e = side.get(n) || { n: 0, st }; e.n++; side.set(n, e);
    }
  }
  const go = st => { document.querySelector('#zwcBroadcastMap .gw8-dlg-x')?.click(); k.jump(st); };
  const chips = (map, cls, none) => h('div', { class: 'zwc-bm-side ' + cls }, map.size ? [...map].map(([n, e]) => h('button', { type: 'button', class: 'zwc-bm-chip', title: 'Go to this script', onclick: () => go(e.st) }, e.n > 1 ? n + ' ×' + e.n : n)) : h('span', { class: 'zwc-bm-none', text: none }));
  const names = [...msgs.keys()].sort((a, b) => (a === ANY) - (b === ANY) || a.localeCompare(b, undefined, { numeric: true }));
  const bad = names.filter(m => m !== ANY && (!msgs.get(m).send.size || !msgs.get(m).get.size)).length;
  const body = h('div', {},
    h('p', { class: 'zwc-bm-sum', text: names.length ? `${names.length} message${names.length === 1 ? '' : 's'} · ${bad ? bad + ' that nobody sends or nobody gets' : 'every message is sent and received'}. Senders on the left, receivers on the right.` : 'This project has no messages yet. "broadcast" sends one, "when I receive" gets it.' }),
    names.length ? h('div', { class: 'zwc-bm-list' }, names.map(m => { const o = msgs.get(m);
      return h('div', { class: 'zwc-bm-row' }, chips(o.send, 'send', 'nobody sends it'), h('div', { class: 'zwc-bm-msg' }, k.icon('fa-arrow-right'), h('span', { text: m, title: m }), k.icon('fa-arrow-right')), chips(o.get, 'get', m === ANY ? 'see "when I receive"' : 'nobody gets it')); })) : null);
  window.GW_DIALOG?.({ id: 'zwcBroadcastMap', title: 'Broadcast diagram', body, wide: true, buttons: [{ text: 'Close', value: true, cls: 'ai primary' }] });
}
})();
