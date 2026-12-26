/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* gw-i18n.js - ZapWarp in other languages.
   15 Dec 2026 (owner: language picker): people can change the app's language in the G logo menu and in Settings
   (both use this file, so they always show the same choice). English is the default.

   - English loads nothing: no language file, no watcher, nothing on the page changes.
   - Another language: its file languages/<code>.json is read once (from next to this app, else from ZapWarp's website),
     kept in this browser (IndexedDB) so it also works offline afterwards, and dropped from memory when you go back to English.
   - Words are swapped where people read them: text, title, placeholder and aria-label. Words with no translation stay English.
   - Never translated: names of projects, sprites, costumes, sounds, variables and lists, text typed into boxes, the stage,
     comments, My Blocks, and extensions made by other people.
   - Block text is drawn in the language on top of each block (a shadow root); the block itself keeps its English words,
     so running, saving and sharing projects work exactly as before.
   window.GW_I18N = { current(), name(), set(code), openPicker(), t(text), orig(element, attribute), ready } */
(() => {
  'use strict';
  if (window.GW_I18N) return;
  const KEY = 'gwarp-language', HOME = 'https://creapter1.github.io/zapwarp/languages/';
  const PACKS = '20261215'; // version of the language files; tools/i18n/build.py writes it, a new value downloads them again
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch {} } };
  let code = (store.get(KEY) || 'en').toLowerCase();
  let pack = null; // the language file in use (null = English)
  let job = 0;     // the newest language request wins

  /* ---------- the language files: from this folder, else from the website; kept in IndexedDB ---------- */
  const idb = (() => {
    let dbp = null;
    const open = () => dbp || (dbp = new Promise((res, rej) => { try { const r = indexedDB.open('gw-i18n', 1); r.onupgradeneeded = () => r.result.createObjectStore('files'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }));
    const run = (mode, fn) => open().then(db => new Promise((res, rej) => { const t = db.transaction('files', mode), q = fn(t.objectStore('files')); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }));
    return { get: k => run('readonly', s => s.get(k)).catch(() => null), put: (k, v) => run('readwrite', s => s.put(v, k)).catch(() => null) };
  })();
  const places = file => { const a = []; try { a.push(new URL('languages/' + file, location.href).href); } catch {} if (!a.includes(HOME + file)) a.push(HOME + file); return a; };
  async function download(file) {
    for (const u of places(file)) { try { const r = await fetch(u, { cache: 'no-cache' }); if (r.ok) return await r.json(); } catch {} }
    return null;
  }
  async function getFile(file, ok) {
    const kept = await idb.get(file);
    if (kept && kept.v === PACKS && ok(kept.data)) return kept.data;
    const fresh = await download(file);
    if (fresh && ok(fresh)) { idb.put(file, { v: PACKS, data: fresh }); return fresh; }
    return kept && ok(kept.data) ? kept.data : null; // offline: an older copy is better than none
  }
  const loadPack = c => getFile(c + '.json', d => !!d && d.code === c && d.ui && typeof d.ui === 'object');
  const loadList = () => getFile('index.json', d => !!d && Array.isArray(d.languages));

  /* ---------- looking words up ---------- */
  const norm = s => String(s).replace(/\s+/g, ' ').trim();
  const LETTER = /\p{L}/u;
  let ui = null, pats = null;
  function prepare(p) {
    ui = new Map(Object.entries(p.ui || {}));
    pats = [];
    for (const [k, v] of Object.entries(p.pat || {})) {
      const parts = k.split(/\{(\d+)\}/); let re = '^', lit = '';
      for (let i = 0; i < parts.length; i++) { if (i % 2) re += '(.+?)'; else { re += parts[i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); lit += parts[i]; } }
      if (lit.replace(/[^\p{L}]/gu, '').length >= 3) pats.push({ re: new RegExp(re + '$', 'u'), order: parts.filter((x, i) => i % 2).map(Number), out: v, head: parts[0].slice(0, 4) });
    }
  }
  function look(k) {
    const t = ui.get(k); if (t != null) return t;
    for (const p of pats) {
      if (p.head && !k.startsWith(p.head)) continue;
      const m = p.re.exec(k); if (!m) continue;
      const vals = {}; p.order.forEach((n, i) => { vals[n] = m[i + 1]; });
      return p.out.replace(/\{(\d+)\}/g, (x, n) => (vals[n] != null ? vals[n] : x));
    }
    return null;
  }
  const t = s => (pack && s ? (look(norm(s)) ?? s) : s);

  /* ---------- where words are never changed ---------- */
  // user content, extensions by other makers, and code: never translated
  const SKIP = ['script', 'style', 'noscript', 'textarea', 'code', 'pre', 'svg', 'canvas', '[contenteditable="true"]', '[contenteditable=""]', '[translate="no"]', '.notranslate',
    '.scratch-block', '.block-stack', '#workspaceCanvas', '#sayBubble', '[data-var-monitor]', '[data-list-monitor]', '.gw-remote-cursor', '#gwRemoteCursors',
    '#dynamicAiExtensionDock', '#gw10LibDlg', '#gw30AddMenu', '#projectTitle', '.gw154-project-pill', '#gw28Notice', '.gw38-comment',
    '#gw154StageFrame', '#spritesGrid', '#gw154BackdropList', '.gw7-cos-name', '.gw7-snd-name',
    'option:not([value])'].join(','); // 15 Dec 2026: an option with no value uses its text as its value (the Song maker's instrument pickers); translating it changed what was picked
  // words other parts of the app look for by their English text: changing them would break those parts, so they stay English
  const KEEP = [
    ['#gwStageDock', /^(Small|Normal|Large|Stage)$/], ['.gw154-section-label', /^Stage$/], ['#panelSprites', /^your sprites$/i],
    ['#extra-apps-dropdown .extra-menu-section', /./], ['#extra-apps-dropdown', /^(File|Not saved to a file yet)$/, 'button'],
    ['#gwSndRecordBtn', /^Record$/], ['#gwCosPlayBtn', /./], ['#gw12DangerDlg .gw8-dlg-foot', /anyway/],
    ['[role="dialog"]', /^(Extensions|Add blocks|Built in|Added ✓|Pen|Safe|Tilemap & Behaviors)$/]];
  const skipEl = el => !!el.closest(SKIP);
  const keep = (el, k) => KEEP.some(([sel, re, but]) => re.test(k) && el.closest(sel) && !(but && el.closest(but)));

  /* ---------- text and attributes ---------- */
  const ATTRS = ['title', 'placeholder', 'aria-label'];
  const orig = new WeakMap(), mine = new WeakMap(); // English we replaced, what we wrote
  let fights = new WeakMap(), tick = 0; // elements where the app writes its English back; tick = one scan or one batch of changes
  const aOrig = new WeakMap(), aMine = new WeakMap();
  let refs = new Set(); // weak references to everything changed, so going back to English finds them all
  const remember = x => { refs.add(new WeakRef(x)); if (refs.size > 30000) refs = new Set([...refs].filter(r => r.deref())); };
  function stubborn(el) { // the app keeps putting its English back into this element: let it, after a few rounds
    // 15 Dec 2026 (bug hunt): counted once per scan or batch (an element with many words is not a fight), and the count starts
    // again with every language change: after trying about 7 languages quickly, nothing was translated any more until a reload
    const now = Date.now(), f = fights.get(el) || { c: 0, t: 0, k: -1 };
    if (f.c > 6) return true;
    if (f.k === tick) return false;
    f.c = now - f.t < 2000 ? f.c + 1 : 0; f.t = now; f.k = tick; fights.set(el, f);
    return f.c > 6;
  }
  function doText(n) {
    const v = n.nodeValue; if (!v || v.length > 4000) return;
    if (mine.get(n) === v) return;
    orig.delete(n); mine.delete(n);
    const p = n.parentElement; if (!p) return;
    const k = norm(v); if (!k || !LETTER.test(k)) return;
    const tr = look(k); if (tr == null || tr === k) return;
    if (skipEl(p) || keep(p, k)) return;
    if (stubborn(p)) return;
    const nv = v.match(/^\s*/)[0] + tr + v.match(/\s*$/)[0];
    orig.set(n, v); mine.set(n, nv); n.nodeValue = nv; remember(n);
  }
  function doAttr(el, a) {
    const v = el.getAttribute(a); if (!v) return;
    const m = aMine.get(el); if (m && m[a] === v) return;
    const o = aOrig.get(el) || {}; delete o[a]; if (m) delete m[a];
    const k = norm(v); if (!LETTER.test(k)) return;
    const tr = look(k); if (tr == null || tr === k || skipEl(el) || keep(el, k)) return;
    o[a] = v; aOrig.set(el, o); const mm = m || {}; mm[a] = tr; aMine.set(el, mm);
    el.setAttribute(a, tr); remember(el);
  }

  /* ---------- blocks: the words are drawn in a shadow root; the block keeps its English text ---------- */
  let rtlSheet = null;
  const hostsOf = b => {
    const head = b.querySelector(':scope > .block-c-header'); if (!head) return [b];
    const out = [head];
    for (const c of b.children) if (c !== head && c.tagName === 'DIV' && !c.children.length && !c.matches('.block-c-body,.block-c-footer') && /\S/.test(c.textContent)) out.push(c);
    return out;
  };
  // a word in its own element ("and" / "or" in bold, the words of a block dropped into a slot): drawn in the language, not shown itself
  const isWord = n => (n.tagName === 'B' || n.classList.contains('gw7-w')) && !n.children.length;
  const patOf = host => { let s = '', k = 0; const els = []; for (const n of host.childNodes) { if (n.nodeType === 3) s += n.nodeValue; else if (n.nodeType === 1) { if (isWord(n)) s += ' ' + n.textContent + ' '; else { els.push(n); s += ' %' + (++k) + ' '; } } } return { p: norm(s), els }; };
  const hostSet = new Set(); // weak references to blocks with a shadow root
  function shadow(host) { if (host.shadowRoot) return host.shadowRoot.__gwi ? host.shadowRoot : null; try { const sr = host.attachShadow({ mode: 'open', slotAssignment: 'manual' }); sr.__gwi = true; hostSet.add(new WeakRef(host)); return sr; } catch { return null; } }
  function passThrough(host) { const sr = host.shadowRoot; if (!sr || !sr.__gwi) return; const s = document.createElement('slot'); sr.adoptedStyleSheets = []; sr.replaceChildren(s); s.assign(...[...host.childNodes].filter(n => n.nodeType === 1 || n.nodeType === 3)); }
  function drawHost(host, row) {
    const { p, els } = patOf(host);
    if (!row || norm(row[0]) !== p || row[1] === row[0]) { passThrough(host); return; }
    const parts = row[1].split(/(%\d+)/), nodes = [], used = new Set();
    const rtl = pack && pack.dir === 'rtl', slots = [];
    for (const x of parts) {
      const m = /^%(\d+)$/.exec(x);
      if (!m) { if (x) nodes.push(document.createTextNode(x)); continue; }
      const el = els[m[1] - 1]; if (!el || used.has(el)) { passThrough(host); return; } used.add(el);
      const s = document.createElement('slot'); slots.push([s, el]);
      if (rtl) { const w = document.createElement('span'); w.style.cssText = 'display:contents;direction:ltr'; w.append(s); nodes.push(w); } else nodes.push(s); // boxes keep left-to-right inside
    }
    if (used.size !== els.length) { passThrough(host); return; } // every box, menu and slot must still show
    const sr = shadow(host); if (!sr) return;
    sr.replaceChildren(...nodes); slots.forEach(([s, el]) => s.assign(el));
    sr.adoptedStyleSheets = pack && pack.dir === 'rtl' && rtlSheet ? [rtlSheet] : [];
  }
  function doChip(c) { // a block dropped into a slot is drawn as a small "chip"; it uses the same words as the block
    const t = c.dataset.node, list = pack ? [...(pack.blocks?.[t] || []), ...(pack.chips?.[t] || [])] : [];
    if (!list.length && !c.shadowRoot) return;
    const p = patOf(c).p; drawHost(c, list.find(r => norm(r[0]) === p) || null);
  }
  function doBlock(b) {
    const rows = pack && pack.blocks ? pack.blocks[b.dataset.type] : null;
    hostsOf(b).forEach((h, i) => { if (rows || h.shadowRoot) drawHost(h, rows ? rows[i] : null); });
    b.querySelectorAll('.gw7-chip[data-node]').forEach(c => { if (c.closest('.scratch-block') === b) doChip(c); });
    // menu choices inside blocks stay English: they are part of the block itself, which is saved and shared as it is
  }
  function undoBlocks() { for (const r of hostSet) { const h = r.deref(); if (h) passThrough(h); else hostSet.delete(r); } }

  /* ---------- walking the page, and watching it while a language is on ---------- */
  function scan(root) {
    if (!root) return;
    if (root.nodeType === 3) { if (pack) doText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 11) return;
    if (root.nodeType === 1 && root.classList.contains('scratch-block')) doBlock(root);
    root.querySelectorAll?.('.scratch-block').forEach(doBlock);
    if (!pack) return;
    if (root.nodeType === 1) ATTRS.forEach(a => root.hasAttribute(a) && doAttr(root, a));
    root.querySelectorAll?.('[title],[placeholder],[aria-label]').forEach(el => ATTRS.forEach(a => el.hasAttribute(a) && doAttr(el, a)));
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) doText(n);
  }
  const blockOf = n => (n && n.nodeType === 1 ? n : n && n.parentElement)?.closest?.('.scratch-block');
  let mo = null;
  const stats = { batches: 0, ms: 0, rests: 0 }; // how much work the watcher does (GW_I18N.stats)
  let burst = { t: 0, n: 0 };
  function onChange(list) {
    const t0 = performance.now(); stats.batches++; tick++;
    if (t0 - burst.t > 1000) burst = { t: t0, n: 0 };
    if (++burst.n > 400) { // something keeps undoing the words: rest 2 s instead of fighting (the page stays responsive)
      stats.rests++; mo.disconnect(); mo = null; setTimeout(() => { if (pack || hostSet.size) { watch(true); scan(document.body); } }, 2000); return;
    }
    const again = new Set();
    for (const m of list) {
      const b = blockOf(m.target); if (b) again.add(b);
      if (m.type === 'childList') m.addedNodes.forEach(n => { if (n.nodeType === 1 && !n.isConnected) return; scan(n); });
      else if (m.type === 'characterData') { if (pack) doText(m.target); }
      else if (m.type === 'attributes' && pack) doAttr(m.target, m.attributeName);
    }
    again.forEach(b => b.isConnected && doBlock(b));
    stats.ms += performance.now() - t0;
  }
  function watch(on) {
    if (on && !mo) { mo = new MutationObserver(onChange); mo.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS }); }
    else if (!on && mo) { mo.disconnect(); mo = null; }
  }

  /* ---------- turning a language on and off ---------- */
  const CSS = `
html.gwi-rtl .gw8-dlg,html.gwi-rtl .gw16-menu,html.gwi-rtl #extra-apps-dropdown,html.gwi-rtl [role="menu"],html.gwi-rtl #toast,html.gwi-rtl #gw7Snack{direction:rtl;text-align:right}
/* 15 Dec 2026 (bug hunt): sentences that are not translated yet stay English; in a right-to-left language their full stop showed at the start of the line. Each line now takes its direction from its own words. */
html.gwi-rtl :is(.gw8-dlg,.gw16-menu,#extra-apps-dropdown,[role="menu"],#toast,#gw7Snack) :is(p,small,li,label,b,strong,em,span,h1,h2,h3,h4,td,th,button,a){unicode-bidi:plaintext}
.gwi-pick input{width:100%;box-sizing:border-box;padding:9px 12px;border-radius:10px;border:1px solid #2b3253;background:#0d1223;color:#eef0fa;font:600 14px system-ui,sans-serif}
.gwi-pick input:focus{outline:2px solid #6366f1;outline-offset:1px}
.gwi-list{max-height:min(52vh,430px);overflow:auto;margin:10px 0 4px;display:flex;flex-direction:column;gap:4px;padding-right:2px}
.gwi-item{display:flex;align-items:center;gap:10px;width:100%;padding:8px 10px;border-radius:10px;border:1px solid transparent;background:#0f1324;color:#e8eaf6;text-align:start;cursor:pointer;font:600 13px system-ui,sans-serif}
.gwi-item:hover,.gwi-item:focus-visible{background:#1f2745;border-color:#3b2a77;outline:none}
.gwi-item[aria-selected="true"]{border-color:#a78bfa;background:#231d45}
.gwi-item b{font-size:14.5px;font-weight:800}
.gwi-item small{display:block;color:#94a3b8;font-weight:600;font-size:11.5px;margin-top:1px}
.gwi-item .gwi-pct{margin-inline-start:auto;flex:none;padding:2px 8px;border-radius:999px;background:#1a2038;border:1px solid #2b3253;color:#a5b4fc;font:700 11px system-ui}
.gwi-item .gwi-pct.full{color:#6ee7b7;border-color:#065f46}
.gwi-item .fa-check{color:#a78bfa;flex:none}
.gwi-sec{margin:6px 2px 2px;font:900 10px system-ui;letter-spacing:.08em;text-transform:uppercase;color:#8b93b8}
.gwi-none{padding:14px;color:#94a3b8;text-align:center}`;
  function addCss() {
    if (document.getElementById('gwI18nCss')) return;
    const s = document.createElement('style'); s.id = 'gwI18nCss'; s.textContent = CSS; document.head.appendChild(s);
  }
  function apply(p) {
    pack = p; prepare(p); addCss();
    try { rtlSheet = rtlSheet || new CSSStyleSheet(); rtlSheet.replaceSync(':host{direction:rtl}'); } catch { rtlSheet = null; }
    document.documentElement.lang = p.code;
    document.documentElement.classList.toggle('gwi-rtl', p.dir === 'rtl');
    tick++; scan(document.body); watch(true);
  }
  function unapply() {
    if (!pack) return;
    for (const r of refs) {
      const x = r.deref(); if (!x) continue;
      if (x.nodeType === 3) { const o = orig.get(x); if (o != null && mine.get(x) === x.nodeValue) x.nodeValue = o; orig.delete(x); mine.delete(x); }
      else { const o = aOrig.get(x) || {}, m = aMine.get(x) || {}; for (const a of Object.keys(o)) if (x.getAttribute(a) === m[a]) x.setAttribute(a, o[a]); aOrig.delete(x); aMine.delete(x); }
    }
    refs = new Set(); pack = null; ui = null; pats = null; fights = new WeakMap();
    undoBlocks();
    document.documentElement.lang = 'en'; document.documentElement.classList.remove('gwi-rtl');
    watch(false);
    if ([...hostSet].some(r => r.deref())) watch(true); // blocks drawn before keep showing their English, also when they change
  }
  const toast = m => { try { window.GW?.toast?.(t(m)); } catch {} };
  async function set(c) {
    c = String(c || 'en').toLowerCase(); const my = ++job;
    if (c === 'en') { unapply(); code = 'en'; store.set(KEY, null); refreshLabels(); return true; }
    if (pack && pack.code === c) return true;
    const p = await loadPack(c);
    if (my !== job) return false;
    if (!p) { toast('Could not load this language. Check your internet connection and try again.'); return false; }
    unapply(); apply(p); code = c; store.set(KEY, c); refreshLabels();
    return true;
  }
  function refreshLabels() { document.querySelectorAll('[data-gwi-name]').forEach(el => { el.textContent = name(); }); }
  const name = () => (pack ? pack.name : 'English');

  /* ---------- the language picker ---------- */
  const fold = s => String(s || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  async function openPicker() {
    addCss();
    const dialog = window.GW_DIALOG || window.GW_V1580_FEATURES?.dialog;
    const el = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) { if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (v != null) e.setAttribute(k, v); } kids.flat().forEach(x => x != null && e.append(x)); return e; };
    const search = el('input', { type: 'search', placeholder: 'Search for a language', 'aria-label': 'Search for a language', autocomplete: 'off', spellcheck: 'false' });
    const list = el('div', { class: 'gwi-list', role: 'listbox', 'aria-label': 'Language' });
    const body = el('div', { class: 'gwi-pick' }, search, list, el('p', { class: 'gw8-dlg-small', text: 'Words that are not translated yet stay in English.' }));
    let langs = [{ code: 'en', name: 'English', en: 'English', pct: 100 }];
    const close = () => document.querySelector('#gwI18nPicker .gw8-dlg-x')?.click();
    const pick = async (c, btn) => {
      if (c === code) { close(); return; }
      btn?.setAttribute('aria-busy', 'true'); list.querySelectorAll('.gwi-pct').forEach(x => x.classList.remove('busy'));
      const ok = await set(c); btn?.removeAttribute('aria-busy');
      if (ok) close();
    };
    const row = l => el('button', { type: 'button', class: 'gwi-item', role: 'option', 'aria-selected': String(l.code === code), 'data-code': l.code, lang: l.code, dir: l.dir || 'auto', onclick: e => pick(l.code, e.currentTarget) },
      l.code === code ? el('i', { class: 'fa-solid fa-check', 'aria-hidden': 'true' }) : null,
      el('span', { translate: 'no' }, el('b', { text: l.name }), l.en && l.en !== l.name ? el('small', { text: l.en }) : null),
      el('span', { class: 'gwi-pct' + (l.pct >= 95 ? ' full' : ''), translate: 'no', dir: 'ltr', title: l.code === 'en' ? null : (l.uiPct ?? l.pct) + '% menus · ' + (l.blocksPct ?? 0) + '% blocks' }, l.pct + '%'));
    const draw = () => {
      const q = fold(search.value.trim());
      const hit = langs.filter(l => !q || fold(l.name).includes(q) || fold(l.en).includes(q) || l.code.startsWith(q));
      list.replaceChildren();
      if (!q) {
        const nav = (navigator.languages || [navigator.language || '']).map(x => String(x).toLowerCase());
        const sug = langs.find(l => l.code !== 'en' && l.code !== code && nav.some(n => n === l.code || n.split('-')[0] === l.code));
        if (sug) list.append(el('div', { class: 'gwi-sec', text: 'Suggested languages' }), row(sug), el('div', { class: 'gwi-sec', text: 'All languages' }));
      }
      hit.forEach(l => list.append(row(l)));
      if (!hit.length) list.append(el('div', { class: 'gwi-none', text: 'No results found' }));
    };
    search.addEventListener('input', draw);
    search.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); list.querySelector('.gwi-item')?.click(); } });
    draw();
    const shown = dialog ? dialog({ id: 'gwI18nPicker', title: 'Language', body, buttons: [{ text: 'Close', value: false }] }) : null;
    if (!dialog) { document.body.append(body); }
    setTimeout(() => search.focus(), 30);
    const idx = await loadList();
    if (idx) { langs = [langs[0], ...idx.languages.filter(l => l && l.code && l.code !== 'en')]; draw(); }
    else list.append(el('div', { class: 'gwi-none', text: 'Could not load the list of languages. Check your internet connection and try again.' }));
    return shown;
  }

  /* ---------- start ---------- */
  const ready = code === 'en' ? Promise.resolve(true) : set(code);
  // 15 Dec 2026: the English a title / placeholder / aria-label had before it was translated, for code that looks a button up by it
  const englishOf = (el, a) => { const v = el?.getAttribute?.(a), m = aMine.get(el), o = aOrig.get(el); return m && o && m[a] === v && o[a] != null ? o[a] : v; };
  window.GW_I18N = { current: () => code, name, set, openPicker, t, ready, version: PACKS, pack: () => pack, stats, orig: englishOf };
})();
