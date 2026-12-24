/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea B): "Code bookmarks" (idea from AstraEditor, MistWarp and RemixWarp, ZapWarp's own code).
   Tools → Bookmarks: give the spot you are looking at in the code area a name, and jump back to it later (it also picks the
   sprite). Bookmarks are kept on this computer for each project title (localStorage 'zwc-bookmarks'), not in the project file. */
(() => {
const KEY = 'zwc-bookmarks';
window.GW_CUSTOMIZE?.define('bookmarks', {
  css: `#zwcBookmarks .zwc-bk-add{display:flex;gap:8px;margin-bottom:10px}
#zwcBookmarks .zwc-bk-add input{flex:1;min-width:0;padding:8px 10px;border-radius:8px;border:1px solid rgba(127,127,127,.45);background:transparent;color:inherit;font:inherit}
#zwcBookmarks .zwc-bk-list{display:flex;flex-direction:column;gap:5px;max-height:min(50vh,420px);overflow:auto}
#zwcBookmarks .zwc-bk-row{display:flex;align-items:center;gap:6px}
#zwcBookmarks .zwc-bk-go{flex:1;min-width:0;display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:8px;border:1px solid rgba(124,92,255,.4);background:rgba(124,92,255,.12);color:inherit;font:600 13px/1.3 system-ui,sans-serif;text-align:left;cursor:pointer}
#zwcBookmarks .zwc-bk-go span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#zwcBookmarks .zwc-bk-go small{margin-left:auto;opacity:.65;white-space:nowrap}
#zwcBookmarks .zwc-bk-go:hover,#zwcBookmarks .zwc-bk-go:focus-visible{background:rgba(124,92,255,.28);outline:none}
#zwcBookmarks .zwc-bk-del{flex:none;width:32px;height:32px;border-radius:8px;border:1px solid rgba(127,127,127,.4);background:none;color:inherit;cursor:pointer}
#zwcBookmarks .zwc-bk-del:hover{color:#ef4444;border-color:#ef4444}
#zwcBookmarks .zwc-bk-none{margin:0;opacity:.75;font-size:13px}`,
  on(k) { k.tool('Bookmarks', 'fa-bookmark', () => show(k)); }
});
const proj = () => (document.getElementById('projectTitle')?.value || '').trim() || 'Untitled';
const load = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch { return {}; } };
const keep = o => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch {} };
const list = () => { const l = load()[proj()]; return Array.isArray(l) ? l.filter(b => b && typeof b.name === 'string') : []; };
const setList = l => { const o = load(); if (l.length) o[proj()] = l.slice(0, 100); else delete o[proj()]; keep(o); };
function view() {   // the middle of what the code area shows, in code-area units (the same at any zoom)
  const ws = document.getElementById('workspace'), cv = document.getElementById('workspaceCanvas'); if (!ws || !cv || !cv.offsetWidth) return null;
  const c = cv.getBoundingClientRect(), w = ws.getBoundingClientRect(), z = c.width / cv.offsetWidth || 1;
  return { x: Math.round((w.left + ws.clientWidth / 2 - c.left) / z), y: Math.round((w.top + ws.clientHeight / 2 - c.top) / z) };
}
function goTo(b) {
  const E = window.Engine; if (!E) return;
  const i = (E.sprites || []).findIndex(s => s && !s.isClone && (s.isStage || s.stageProxy ? 'Stage' : s.name) === b.sprite);
  if (i >= 0 && i !== E.activeSpriteIndex) { E.activeSpriteIndex = i; try { window.renderSpritesGrid?.(); window.updatePropertyInputs?.(); window.GW?.showSpriteScripts?.(i); } catch {} }
  document.getElementById('gwMainTabCode')?.click();
  requestAnimationFrame(() => { const ws = document.getElementById('workspace'), cv = document.getElementById('workspaceCanvas'); if (!ws || !cv || !cv.offsetWidth) return;
    const c = cv.getBoundingClientRect(), w = ws.getBoundingClientRect(), z = c.width / cv.offsetWidth || 1;
    ws.scrollTo({ left: ws.scrollLeft + c.left + b.x * z - (w.left + ws.clientWidth / 2), top: ws.scrollTop + c.top + b.y * z - (w.top + ws.clientHeight / 2), behavior: 'smooth' }); });
}
function show(k) {
  const h = k.h, E = window.Engine, cur = E?.sprites?.[E.activeSpriteIndex], who = cur ? (cur.isStage || cur.stageProxy ? 'Stage' : cur.name) : '';
  const box = h('div', { class: 'zwc-bk-list' });
  const name = h('input', { type: 'text', maxlength: '60', placeholder: 'Name for this spot, e.g. Player jump', 'aria-label': 'Bookmark name' });
  const paint = () => { box.textContent = ''; const l = list();
    if (!l.length) box.appendChild(h('p', { class: 'zwc-bk-none', text: 'No bookmarks yet. Scroll to a place in the code, give it a name and press "Bookmark this spot".' }));
    l.forEach((b, i) => box.appendChild(h('div', { class: 'zwc-bk-row' },
      h('button', { type: 'button', class: 'zwc-bk-go', title: 'Go to this spot', onclick: () => { document.querySelector('#zwcBookmarks .gw8-dlg-x')?.click(); goTo(b); } }, k.icon('fa-bookmark'), h('span', { text: b.name }), h('small', { text: b.sprite || '' })),
      h('button', { type: 'button', class: 'zwc-bk-del', title: 'Delete this bookmark', 'aria-label': 'Delete the bookmark ' + b.name, onclick: () => { const x = list(); x.splice(i, 1); setList(x); paint(); } }, k.icon('fa-xmark'))))); };
  const add = () => { const v = view(); if (!v) return k.toast('Open the Code tab first.'); const l = list();
    l.push({ name: name.value.trim() || 'Spot ' + (l.length + 1), sprite: who, x: v.x, y: v.y }); setList(l); name.value = ''; paint(); };
  name.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); add(); } });
  paint();
  window.GW_DIALOG?.({ id: 'zwcBookmarks', title: 'Bookmarks', wide: false, buttons: [{ text: 'Close', value: true, cls: 'ai primary' }],
    body: h('div', {}, h('div', { class: 'zwc-bk-add' }, name, h('button', { type: 'button', class: 'gw7-btn ai', onclick: add }, k.icon('fa-plus'), ' Bookmark this spot')), box) });
}
})();
