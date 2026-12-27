/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea C): "Project checker" (idea from AstraEditor and RemixWarp, ZapWarp's own code).
   Tools → Check the project gives a score out of 100 and lists: variables and lists no block uses, loose scripts (blocks with
   no hat on top, so they never run by themselves) and very long scripts (over 120 blocks, hard to read). Click a script to go
   to it. It only reads the project; nothing is changed or deleted. */
(() => {
const LONG = 120;
window.GW_CUSTOMIZE?.define('project-check', {
  css: `#zwcProjectCheck .zwc-pc-top{display:flex;align-items:center;gap:14px;margin-bottom:10px}
#zwcProjectCheck .zwc-pc-score{flex:none;width:86px;height:86px;border-radius:50%;display:grid;place-items:center;font:900 24px/1 system-ui,sans-serif;border:6px solid var(--zwc-pc,#16a34a)}
#zwcProjectCheck .zwc-pc-score small{display:block;font-size:11px;font-weight:700;opacity:.7;text-align:center}
#zwcProjectCheck .zwc-pc-top p{margin:0;font-size:13px;opacity:.85}
#zwcProjectCheck .zwc-pc-list{max-height:min(52vh,460px);overflow:auto;padding-right:4px}
#zwcProjectCheck h4{margin:12px 0 6px;font-size:13px;display:flex;align-items:center;gap:7px}
#zwcProjectCheck h4 i{color:#d97706}
#zwcProjectCheck h4.ok i{color:#16a34a}
#zwcProjectCheck .zwc-pc-items{display:flex;flex-wrap:wrap;gap:5px}
#zwcProjectCheck .zwc-pc-item{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:4px 9px;border-radius:7px;border:1px solid rgba(124,92,255,.4);background:rgba(124,92,255,.12);color:inherit;font:600 12px/1.3 system-ui,sans-serif}
#zwcProjectCheck button.zwc-pc-item{cursor:pointer}
#zwcProjectCheck button.zwc-pc-item:hover,#zwcProjectCheck button.zwc-pc-item:focus-visible{background:rgba(124,92,255,.28);outline:none}
#zwcProjectCheck .zwc-pc-tip{margin:4px 0 0;font-size:12px;opacity:.7}`,
  on(k) { k.tool('Check the project', 'fa-clipboard-check', () => show(k)); }
});
function show(k) {
  const E = window.Engine, G = window.GW, ws = document.getElementById('workspaceCanvas'), h = k.h;
  const stacks = ws ? [...ws.children].filter(st => st.classList?.contains('block-stack')) : [];
  const owner = st => { const s = E?.sprites?.[G?.stackOwner ? G.stackOwner(st) : 0]; return !s ? 'Sprite' : s.isStage || s.stageProxy ? 'Stage' : (s.name || 'Sprite'); };
  // every name a block points at: the menus' chosen values and the names inside reporter blocks
  const used = new Set();
  for (const sel of ws ? ws.querySelectorAll('.block-select') : []) used.add(sel.value);
  for (const el of ws ? ws.querySelectorAll('[data-expr],[data-gw9-menu-expr]') : []) {
    const t = (el.getAttribute('data-expr') || '') + (el.getAttribute('data-gw9-menu-expr') || '');
    for (const m of t.matchAll(/"(?:name|list|var|variable)":"((?:[^"\\]|\\.)*)"/g)) { try { used.add(JSON.parse('"' + m[1] + '"')); } catch {} }
  }
  const unused = [], seen = new Set();
  const look = (obj, kind, where) => { for (const n of Object.keys(obj || {})) { const id = kind + where + '\u0001' + n; if (seen.has(id)) continue; seen.add(id); if (!used.has(n)) unused.push({ n, kind, where }); } };
  look(E?.variables, 'variable', 'all sprites'); look(E?.lists, 'list', 'all sprites');
  for (const s of E?.sprites || []) { if (s.isClone) continue; const w = s.isStage || s.stageProxy ? 'Stage' : (s.name || 'Sprite'); look(s.localVars, 'variable', w); look(s.localLists, 'list', w); }
  const isHat = b => !!b && (b.classList.contains('gw-hat-block') || /^when_/.test(b.dataset.type || '') || b.dataset.type === 'define_custom');
  const label = st => (st.firstElementChild?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40) || 'script';
  const loose = stacks.filter(st => st.firstElementChild && !isHat(st.firstElementChild));
  const long = stacks.map(st => [st, st.querySelectorAll('.scratch-block').length]).filter(([, n]) => n > LONG);
  const score = Math.max(0, 100 - Math.min(30, unused.length * 4) - Math.min(30, loose.length * 3) - Math.min(25, long.length * 5));
  const go = st => { document.querySelector('#zwcProjectCheck .gw8-dlg-x')?.click(); k.jump(st); };
  const part = (title, list, item, tip) => [h('h4', { class: list.length ? '' : 'ok' }, k.icon(list.length ? 'fa-triangle-exclamation' : 'fa-circle-check'), `${title}: ${list.length || 'none'}`),
    list.length ? h('div', { class: 'zwc-pc-items' }, list.slice(0, 60).map(item)) : null, list.length && tip ? h('p', { class: 'zwc-pc-tip', text: tip }) : null];
  const body = h('div', {},
    h('div', { class: 'zwc-pc-top', style: '--zwc-pc:' + (score >= 85 ? '#16a34a' : score >= 60 ? '#d97706' : '#dc2626') },
      h('div', { class: 'zwc-pc-score' }, h('span', {}, String(score), h('small', { text: '/ 100' }))),
      h('p', { text: score === 100 ? 'Looks great: no unused variables, no loose scripts and no very long scripts.' : 'Fewer problems = a higher score. The checker only reads your project; it never changes or deletes anything.' })),
    h('div', { class: 'zwc-pc-list' },
      part('Unused variables and lists', unused, u => h('span', { class: 'zwc-pc-item', title: `The ${u.kind} "${u.n}" (${u.where}) is not used by any block.` }, `${u.n} (${u.kind}, ${u.where})`), 'No block uses them, so they may be left over from earlier.'),
      part('Loose scripts', loose, st => h('button', { type: 'button', class: 'zwc-pc-item', title: 'Go to this script', onclick: () => go(st) }, `${owner(st)}: ${label(st)}`), 'They have no hat block on top, so they never start by themselves. Click one to go to it.'),
      part(`Very long scripts (over ${LONG} blocks)`, long, ([st, n]) => h('button', { type: 'button', class: 'zwc-pc-item', title: 'Go to this script', onclick: () => go(st) }, `${owner(st)}: ${label(st)} (${n} blocks)`), 'Long scripts are hard to read. My Blocks can split them into parts.')));
  window.GW_DIALOG?.({ id: 'zwcProjectCheck', title: 'Project checker', body, wide: true, buttons: [{ text: 'Close', value: true, cls: 'ai primary' }] });
}
})();
