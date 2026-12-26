/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea B): "Block pinning" (idea from PenguinMod, AstraEditor and RemixWarp, ZapWarp's own code).
   Right-click a block in the block list → "Pin it": it gets a button in the Pinned bar at the bottom of the block list, which
   always stays in view (at the top it would hide each category's first blocks). Click a pinned block to add it to the middle of the code area (the same way the code area's search adds
   blocks); × unpins it. Pins are kept on this computer (localStorage 'zwc-pins'). */
(() => {
const KEY = 'zwc-pins';
const load = () => { try { const a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a.filter(p => p && typeof p.type === 'string').slice(0, 24) : []; } catch { return []; } };
const keep = a => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch {} };
const words = el => [...el.childNodes].map(n => n.nodeType === 3 ? n.textContent : n.tagName === 'SELECT' ? n.value : n.tagName === 'INPUT' ? n.value : n.tagName === 'OPTION' ? '' : n.nodeType === 1 ? words(n) : '').join(' ');
const label = b => words(b.querySelector(':scope > .block-c-header') || b).replace(/\s+/g, ' ').trim();
const tops = () => [...document.querySelectorAll('#paletteBlocks .scratch-block')].filter(b => !b.parentElement.closest('.scratch-block'));
const find = p => { const all = tops().filter(b => b.dataset.type === p.type); return all.find(b => label(b) === p.label) || all[0] || null; };
window.GW_CUSTOMIZE?.define('block-pins', {
  css: `#zwcPins{position:sticky;bottom:0;z-index:5;flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:4px;padding:7px 12px 9px;max-height:96px;overflow:auto;background:inherit;border-top:1px solid rgba(148,163,184,.28);box-shadow:0 -6px 14px rgba(0,0,0,.25)}
#zwcPins[hidden]{display:none}
#zwcPins > b{width:100%;font-size:10px;letter-spacing:.06em;text-transform:uppercase;opacity:.65}
#zwcPins .zwc-pin{display:inline-flex;align-items:center;max-width:100%;border-radius:6px;overflow:hidden;font:700 11px/1.2 system-ui,sans-serif;color:#fff;background:var(--c,#7c5cff)}
#zwcPins .zwc-pin button{border:0;background:none;color:inherit;font:inherit;cursor:pointer}
#zwcPins .zwc-pin .add{padding:4px 6px 4px 8px;max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#zwcPins .zwc-pin .x{padding:4px 6px;opacity:.75}
#zwcPins .zwc-pin button:hover,#zwcPins .zwc-pin button:focus-visible{background:rgba(0,0,0,.18);outline:none}
#zwcPinMenu{position:fixed;z-index:9000;padding:4px;border-radius:9px;background:#141a2e;border:1px solid #33406a;box-shadow:0 10px 26px rgba(0,0,0,.45)}
#zwcPinMenu button{display:block;padding:7px 12px;border:0;border-radius:6px;background:none;color:#e5e7eb;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;white-space:nowrap}
#zwcPinMenu button:hover,#zwcPinMenu button:focus-visible{background:#26305a;outline:none}
html.zwc-light #zwcPins{box-shadow:0 -6px 14px rgba(44,35,96,.08)}
html.zwc-light #zwcPinMenu{background:#fff;border-color:#d8d2ff}
html.zwc-light #zwcPinMenu button{color:#2c2360}
html.zwc-light #zwcPinMenu button:hover{background:#ece8ff}`,
  on(k) {
    const search = document.getElementById('gw154PaletteSearch'); if (!search) return;
    const row = k.add(k.h('div', { id: 'zwcPins', role: 'group', 'aria-label': 'Pinned blocks', hidden: '' }), search.parentElement);   // last in the list, so it can stick to the bottom
    const add = p => { const b = find(p), ws = document.getElementById('workspace'), M = window.GW_WS_MENU;
      if (!b || !ws || !M?.addAt) return k.toast('That block is not in the block list now.');
      document.getElementById('gwMainTabCode')?.click(); const r = ws.getBoundingClientRect(), st = M.addAt(b, r.left + r.width / 2 - 60, r.top + r.height / 3);
      if (st) { st.classList.add('zwc-flash'); setTimeout(() => st.classList.remove('zwc-flash'), 1800); } };
    const paint = () => { const pins = load(); row.textContent = ''; row.hidden = !pins.length; if (!pins.length) return;
      row.appendChild(k.h('b', { text: 'Pinned' }));
      pins.forEach((p, i) => { const b = find(p), c = b ? getComputedStyle(b.querySelector(':scope > .block-c-header') || b).backgroundColor : '#64748b';
        row.appendChild(k.h('span', { class: 'zwc-pin', style: '--c:' + c },
          k.h('button', { type: 'button', class: 'add', title: 'Add “' + p.label + '” to the code area', onclick: () => add(p) }, p.label || p.type),
          k.h('button', { type: 'button', class: 'x', title: 'Unpin', 'aria-label': 'Unpin ' + (p.label || p.type), onclick: () => { const a = load(); a.splice(i, 1); keep(a); paint(); } }, '×'))); }); };
    let menu = null; const shut = () => { menu?.remove(); menu = null; };
    k.undo(shut);
    k.on(document, 'contextmenu', e => {
      const b = e.target.closest?.('#paletteBlocks .scratch-block'); if (!b) return;
      let top = b; while (top.parentElement?.closest('#paletteBlocks .scratch-block')) top = top.parentElement.closest('#paletteBlocks .scratch-block');
      if (/^(get_var|list_contents)$/.test(top.dataset.type)) return;   // those have their own menu (rename, delete)
      e.preventDefault(); shut();
      const p = { type: top.dataset.type, label: label(top) }, pins = load(), at = pins.findIndex(x => x.type === p.type && x.label === p.label);
      menu = k.h('div', { id: 'zwcPinMenu', role: 'menu' }, k.h('button', { type: 'button', role: 'menuitem', onclick: () => { const a = load();
        if (at >= 0) a.splice(at, 1); else if (a.length >= 24) { k.toast('24 pinned blocks is the most. Unpin one first.'); shut(); return; } else a.push(p); keep(a); paint(); shut(); } }, at >= 0 ? 'Unpin it' : 'Pin it (always in view)'));
      document.body.appendChild(menu); menu.style.left = Math.min(e.clientX, innerWidth - menu.offsetWidth - 8) + 'px'; menu.style.top = Math.min(e.clientY, innerHeight - menu.offsetHeight - 8) + 'px';
      menu.querySelector('button').focus();
    }, true);
    k.on(document, 'pointerdown', e => { if (menu && !menu.contains(e.target)) shut(); }, true);
    k.on(document, 'keydown', e => { if (e.key === 'Escape') shut(); }, true);
    paint(); k.later(paint, 1500);   // colours again once the block list is drawn
  }
});
})();
