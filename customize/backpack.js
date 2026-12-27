/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 27 Dec 2026 (owner): Customization - "Backpack" (like the one of Scratch and TurboWarp, ZapWarp's own code). A bar at the bottom of
   the code, costume and sound areas keeps things for other sprites and other projects. Code: drop a script on the bar. Costumes and
   Sounds: the + button keeps the one that is open. Click a thing to use it here, or drag a script out of the bar. Everything stays in
   this browser (its own small database, 'zw-backpack'); nothing is sent anywhere. */
window.GW_CUSTOMIZE?.define('backpack', {
  css: `html.zwc-backpack :is(#gwWorkbenchCodeRegion,#gwCreativeRegion){padding-bottom:32px!important;box-sizing:border-box!important}
html.zwc-backpack-open :is(#gwWorkbenchCodeRegion,#gwCreativeRegion){padding-bottom:136px!important}
html.zwc-backpack #gw9ZoomDock{margin-bottom:32px}html.zwc-backpack-open #gw9ZoomDock{margin-bottom:136px}
#zwcPack{position:absolute;left:0;right:0;bottom:0;height:32px;z-index:45;display:flex;flex-direction:column;background:#12182b;border-top:1px solid #2b3560;color:#e5e7eb;font:600 13px/1.2 system-ui,sans-serif;box-sizing:border-box}
html.zwc-backpack-open #zwcPack{height:136px}
#zwcPack .top{display:flex;align-items:center;gap:8px;height:31px;flex:0 0 31px;padding:0 10px}
#zwcPack .top button{height:24px;border:0;border-radius:7px;background:#26305a;color:#fff;font:inherit;padding:0 10px;cursor:pointer}
#zwcPack .top .name{flex:1;background:none;text-align:left;display:flex;align-items:center;gap:8px;color:inherit;padding:0}
#zwcPack .top .name i{color:#a78bfa}
#zwcPack .list{flex:1;display:none;gap:8px;overflow-x:auto;overflow-y:hidden;padding:4px 10px 8px;scrollbar-width:thin}
html.zwc-backpack-open #zwcPack .list{display:flex}
#zwcPack .it{position:relative;flex:0 0 104px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;height:84px;padding:6px;border:1px solid #33406a;border-radius:10px;background:#1a2140;color:inherit;font:600 11.5px/1.2 system-ui,sans-serif;cursor:pointer;box-sizing:border-box;touch-action:none}
#zwcPack .it:hover,#zwcPack .it:focus-visible{border-color:#8b5cf6;outline:none}
#zwcPack .it img{width:46px;height:38px;object-fit:contain;pointer-events:none}
#zwcPack .it .sw{max-width:92px;padding:6px 8px;border-radius:7px;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-shadow:0 1px 1px #0006}
#zwcPack .it .cap{max-width:92px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#b6bfe0}
#zwcPack .it > i{font-size:20px;color:#f472b6}
#zwcPack .it .del{position:absolute;right:2px;top:2px;width:22px;height:22px;border:0;border-radius:50%;background:#3b1d2a;color:#fda4af;cursor:pointer;display:none;align-items:center;justify-content:center}
#zwcPack .it:hover .del,#zwcPack .it:focus-within .del{display:flex}
#zwcPack .none{align-self:center;color:#94a3b8;font-weight:500}
#zwcPack.over{background:#3b2a78;border-color:#a78bfa}
.zwc-pack-ghost{position:fixed;z-index:9999;pointer-events:none;opacity:.9;border-radius:8px;padding:8px 12px;color:#fff;font:700 12px system-ui}
html.zwc-light #zwcPack{background:#f3f0ff;border-color:#d8d2ff;color:#2c2360}
html.zwc-light #zwcPack .it{background:#fff;border-color:#d8d2ff}html.zwc-light #zwcPack .it .cap{color:#5b4f93}`,
  on(k) {
    const by = id => document.getElementById(id), h = k.h, E = () => window.Engine, C = () => window.GW_CLIP, MAX = 100;
    const spr = () => E()?.sprites?.[E().activeSpriteIndex || 0];
    /* ---- the store ---- */
    let dbp = null; const db = () => dbp || (dbp = new Promise((ok, no) => { const r = indexedDB.open('zw-backpack', 1); r.onupgradeneeded = () => r.result.createObjectStore('items', { keyPath: 'id', autoIncrement: true }); r.onsuccess = () => ok(r.result); r.onerror = () => { dbp = null; no(r.error); }; }));
    const run = async (mode, fn) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('items', mode), q = fn(t.objectStore('items')); t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => no(t.error); }); };
    k.undo(() => { dbp?.then(d => d.close()).catch(() => {}); dbp = null; });
    let items = [], open = false, gone = false; k.undo(() => { gone = true; });
    async function refresh() { try { items = await run('readonly', s => s.getAll()) || []; } catch { items = []; } if (!gone) paint(); }
    async function keep(it) {
      if (items.length >= MAX) { k.toast('The Backpack is full (100 things). Take something out first.'); return; }
      try { await run('readwrite', s => s.add({ ...it, when: Date.now() })); } catch { k.toast('This browser could not keep that in the Backpack.'); return; }
      k.toast(`“${it.name}” is in your Backpack.`); await refresh(); toggle(true); const l = bar.querySelector('.list'); l.scrollLeft = l.scrollWidth;
    }
    /* ---- the bar ---- */
    const list = h('div', { class: 'list', role: 'list' }), name = h('button', { type: 'button', class: 'name', 'aria-expanded': 'false', onclick: () => toggle() }), plus = h('button', { type: 'button', onclick: () => add() });
    const bar = h('div', { id: 'zwcPack', role: 'region', 'aria-label': 'Backpack' }, h('div', { class: 'top' }, name, plus), list); k.undo(() => { bar.remove(); document.documentElement.classList.remove('zwc-backpack-open'); dispatchEvent(new Event('resize')); });
    const where = () => by('gwMainTabSounds')?.classList.contains('active') || by('gwSoundViewport')?.offsetParent ? 'sound' : by('gwCostumeViewport')?.offsetParent ? 'costume' : 'code';
    let tab = '';
    function toggle(v = !open) { const was = open; open = v; document.documentElement.classList.toggle('zwc-backpack-open', open); paint(); if (was !== open) dispatchEvent(new Event('resize')); }
    function place() { const t = where(), host = by(t === 'code' ? 'gwWorkbenchCodeRegion' : 'gwCreativeRegion'); if (host && bar.parentElement !== host) { host.appendChild(bar); dispatchEvent(new Event('resize')); } if (t !== tab) { tab = t; paint(); } }
    function paint() {
      const n = items.length; name.replaceChildren(k.icon('fa-suitcase'), h('span', { text: n ? `Backpack (${n})` : 'Backpack' }), k.icon(open ? 'fa-chevron-down' : 'fa-chevron-up')); name.setAttribute('aria-expanded', String(open));
      plus.textContent = tab === 'costume' ? 'Keep this costume' : tab === 'sound' ? 'Keep this sound' : 'Keep the clicked script';
      if (!open) return;
      list.replaceChildren(...(n ? items.map(card) : [h('span', { class: 'none', text: 'Your Backpack is empty. Drop a script here, or keep a costume or a sound. It is there in every project in this browser.' })]));
    }
    function card(it) {
      const pic = it.kind === 'costume' ? h('img', { src: it.thumb || it.data, alt: '' }) : it.kind === 'sound' ? k.icon('fa-volume-high') : h('span', { class: 'sw', style: 'background:' + (/^#|^rgb/.test(it.color || '') ? it.color : '#4c97ff'), text: it.name });
      const c = h('div', { class: 'it', role: 'button', tabindex: '0', title: (it.kind === 'script' ? 'Script: ' : it.kind === 'sound' ? 'Sound: ' : 'Costume: ') + it.name + '. Click to use it here' + (it.kind === 'script' ? ', or drag it into the code.' : '.') }, pic, h('span', { class: 'cap', text: it.kind === 'script' ? `${it.n} block${it.n === 1 ? '' : 's'}` : it.name }),
        h('button', { type: 'button', class: 'del', 'aria-label': 'Take ' + it.name + ' out of the Backpack', title: 'Take it out of the Backpack', onclick: async e => { e.stopPropagation(); await run('readwrite', s => s.delete(it.id)).catch(() => {}); refresh(); } }, k.icon('fa-xmark')));
      c.addEventListener('keydown', e => { if (e.target === c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); use(it); } });
      c.addEventListener('pointerdown', e => { if (e.button !== 0 || e.target.closest('.del')) return; const x0 = e.clientX, y0 = e.clientY; let g = null;
        const mv = q => { if (!g && it.kind === 'script' && Math.hypot(q.clientX - x0, q.clientY - y0) > 6) { g = h('div', { class: 'zwc-pack-ghost', style: 'background:' + (/^#|^rgb/.test(it.color || '') ? it.color : '#4c97ff'), text: it.name }); document.body.appendChild(g); } if (g) { g.style.left = q.clientX + 4 + 'px'; g.style.top = q.clientY + 4 + 'px'; } };
        const end = q => { removeEventListener('pointermove', mv, true); removeEventListener('pointerup', end, true); removeEventListener('pointercancel', end, true); const drag = !!g; g?.remove(); if (q.type !== 'pointerup') return;
          if (!drag) { if (c.contains(q.target)) use(it); return; } const r = by('workspace').getBoundingClientRect(); if (q.clientX > r.left && q.clientX < r.right && q.clientY > r.top && q.clientY < r.bottom) use(it, q.clientX, q.clientY); };
        addEventListener('pointermove', mv, true); addEventListener('pointerup', end, true); addEventListener('pointercancel', end, true); });
      return c;
    }
    /* ---- into the backpack ---- */
    const text = n => [...n.childNodes].map(c => c.nodeType === 3 ? c.textContent : c.nodeType !== 1 || c.matches('.block-c-body,.block-c-else') ? '' : c.matches('input') ? ' ' + c.value + ' ' : c.matches('select') ? ' ' + (c.selectedOptions[0]?.textContent || '') + ' ' : text(c)).join('');
    const words = b => text(b).replace(/\s+/g, ' ').trim().slice(0, 60) || 'script';
    function keepScript(b) {
      const pk = C()?.take(b); if (!pk) return; const p = C().part(b), cs = getComputedStyle(p[0].querySelector(':scope > .block-c-header') || p[0]);
      keep({ kind: 'script', name: words(p[0]), color: cs.getPropertyValue('--block-color').trim() || cs.backgroundColor, n: p.reduce((q, x) => q + 1 + x.querySelectorAll('.scratch-block').length, 0), pk });
    }
    function add() {
      const s = spr(); if (!s) return;
      if (tab === 'code') { const b = C()?.last; if (b) keepScript(b); else k.toast('Click a script first, or drop one here.'); return; }
      if (tab === 'costume') { const c = s.costumes?.[s.activeCostume]; if (!c?.canvas) return; const t = document.createElement('canvas'), q = Math.min(1, 96 / Math.max(c.canvas.width, c.canvas.height)); t.width = Math.max(1, c.canvas.width * q); t.height = Math.max(1, c.canvas.height * q); t.getContext('2d').drawImage(c.canvas, 0, 0, t.width, t.height);
        keep({ kind: 'costume', name: c.name, data: c.canvas.toDataURL('image/png'), thumb: t.toDataURL('image/png'), rc: c.rc ? { x: c.rc.x, y: c.rc.y } : null, res: c.res || 1, format: c.dataFormat || 'png', svg: c.dataFormat === 'svg' ? c.svg : undefined }); return; }
      const a = s.sounds?.[Math.max(0, [...document.querySelectorAll('#gwSndItems .gw7-snd-item')].findIndex(x => x.getAttribute('aria-selected') === 'true'))]; if (!a) { k.toast('This sprite has no sound to keep yet.'); return; }
      const o = {}; for (const q of Object.keys(a)) if (['string', 'number', 'boolean'].includes(typeof a[q]) && !q.startsWith('__')) o[q] = a[q]; if (a.gwSfx) o.gwSfx = JSON.parse(JSON.stringify(a.gwSfx)); if (!o.dataUrl && !o.data) { k.toast('This sound could not be kept.'); return; }
      keep({ kind: 'sound', name: a.name, sound: o });
    }
    // a script dropped on the bar: a copy goes in, the script goes back where it was
    let from = null; const inside = e => { const r = bar.getBoundingClientRect(); return bar.isConnected && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
    const dragged = () => document.querySelector('#workspaceCanvas > .block-stack[data-dragging="true"]');
    k.on(document, 'pointerdown', e => { if (e.isTrusted) from = e.button === 0 && e.target.closest?.('#workspaceCanvas .scratch-block') ? { x: e.clientX, y: e.clientY, t: e.target, id: e.pointerId } : null; }, true);
    k.on(document, 'pointermove', e => { if (from) bar.classList.toggle('over', !!dragged() && inside(e)); }, true);
    k.on(document, 'pointerup', e => { bar.classList.remove('over'); const f = from; if (!e.isTrusted || !f) return; from = null; const st = dragged(); if (!st || !inside(e)) return; const b = st.querySelector(':scope > .scratch-block'); if (b) keepScript(b);
      e.stopImmediatePropagation(); const ev = (type, buttons) => (f.t.isConnected ? f.t : document).dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, composed: true, clientX: f.x, clientY: f.y, pointerId: f.id, pointerType: 'mouse', isPrimary: true, button: type === 'pointermove' ? -1 : 0, buttons })); ev('pointermove', 1); ev('pointerup', 0); }, true);
    /* ---- out of the backpack ---- */
    const free = (arr, n) => { const has = q => arr.some(x => x.name === q); if (!has(n)) return n; const base = n.replace(/\d+$/, '') || n; let i = 2; while (has(base + i)) i++; return base + i; };
    async function use(it, x, y) {
      const s = spr(); if (!s) return;
      if (it.kind === 'script') { by('gwMainTabCode')?.click(); const r = by('workspace').getBoundingClientRect(); const st = C()?.build(it.pk, x ?? r.left + Math.min(200, r.width / 3), y ?? r.top + 80); k.toast(st ? `Added to ${s.name}.` : 'That script could not be used here.'); return; }
      if (it.kind === 'costume') {
        const im = await new Promise(ok => { const q = new Image(); q.onload = () => ok(q); q.onerror = () => ok(null); q.src = it.data; }); if (!im) return k.toast('That costume could not be opened.');
        const cv = document.createElement('canvas'); cv.width = im.naturalWidth || 1; cv.height = im.naturalHeight || 1; cv.getContext('2d').drawImage(im, 0, 0);
        s.costumes.push({ name: free(s.costumes, it.name), canvas: cv, res: it.res || 1, natural: true, rc: it.rc ? { ...it.rc } : { x: cv.width / 2 / (it.res || 1), y: cv.height / 2 / (it.res || 1) }, dataFormat: it.format, ...(it.svg ? { svg: it.svg } : {}) }); s.activeCostume = s.costumes.length - 1;
        try { window.renderSpritesGrid?.(); window.GW_V1570_STUDIO?.renderCostumeList?.(true); window.GW_V1570_STUDIO?.refreshCostumeMenus?.(); window.GW?.refreshStage?.(); } catch {}
      } else {
        s.sounds = s.sounds || []; s.sounds.push({ ...it.sound, name: free(s.sounds, it.name), assetId: 'gwarp-sound-' + Date.now() + '-' + Math.floor(Math.random() * 1e4) });
        try { by('spritesGrid')?.dispatchEvent(new Event('click', { bubbles: true })); window.GW_V1570_STUDIO?.renderSoundList?.(true); window.GW?.refreshBlockMenus?.(); } catch {}
      }
      try { window.GW_DATAURL_RESET?.(); window.GW8?.pushHistory?.('backpack'); } catch {} k.toast(`Added “${it.name}” to ${s.name}.`);
    }
    const start = (n = 0) => { if (gone) return; if (!by('gwWorkbenchCodeRegion') || !E()) { if (n < 80) k.later(() => start(n + 1), 250); return; } place(); refresh(); k.every(place, 400); };
    start();
  }
});
