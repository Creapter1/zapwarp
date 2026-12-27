/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner): Customization panel (More → Settings, the G logo menu and the Settings window → "Customization…").
   This file is loaded only when the panel is opened or something in it is switched on (the small loader in app.html,
   <script id="gw-customize-boot">), so with nothing switched on ZapWarp starts exactly as before.
   - Theme: Dark (ZapWarp's own colours, the default) or Light purple (customize/light.js).
   - Ways: ZapWarp way (default), Scratch way, TurboWarp way, PenguinMod way. A way only changes the look and which editor
     extras are on - never what a project does or how it runs.
   - Options: each one is its own small file, customize/<id>.js, listed in customize/list.json. It is fetched only when it is
     switched on (the app's own folder first, then ZapWarp's website) and fully taken away again when it is switched off.
   - Kept on / off: helpers ZapWarp already has (the Addons switches), shown here so they can be locked.
   - Lock = keep it this way always: Ways and "Reset to ZapWarp" never change a locked option.
   Choices are kept in localStorage 'zw-customize'. */
(() => {
  'use strict';
  if (window.GW_CUSTOMIZE) return;
  const KEY = 'zw-customize', HOME = 'https://playzapwarp.com/';
  const VER = () => (window.GW_BUILD && window.GW_BUILD.version) || '1';
  const by = id => document.getElementById(id);
  const h = (tag, props = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === 'class') el.className = v; else if (k === 'text') el.textContent = v; else if (k === 'html') el.innerHTML = v;
      else if (/^on[a-z]/.test(k) && typeof v === 'function') el.addEventListener(k.slice(2), v); else if (v != null) el.setAttribute(k, v);
    }
    kids.flat().forEach(c => c != null && el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
    return el;
  };
  const icon = (name, cls = '') => h('i', { class: 'fa-solid ' + name + (cls ? ' ' + cls : ''), 'aria-hidden': 'true' });
  const toast = m => { try { window.GW?.toast?.(m); } catch {} };

  /* ---------- the saved choices ---------- */
  const S = (() => { let s = null; try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch {}
    s = (s && typeof s === 'object') ? s : {};
    return { theme: s.theme === 'light' ? 'light' : 'dark', way: typeof s.way === 'string' ? s.way : 'zapwarp', wayLook: s.wayLook || null,
      on: (s.on && typeof s.on === 'object') ? s.on : {}, lock: (s.lock && typeof s.lock === 'object') ? s.lock : {}, pick: (s.pick && typeof s.pick === 'object') ? s.pick : {} }; })();
  const anyOn = () => S.theme !== 'dark' || S.way !== 'zapwarp' || Object.values(S.on).some(Boolean);
  function save() { for (const k of Object.keys(S.on)) if (!S.on[k]) delete S.on[k]; for (const k of Object.keys(S.lock)) if (!S.lock[k]) delete S.lock[k];
    try { localStorage.setItem(KEY, JSON.stringify(Object.assign({}, S, { active: anyOn() }))); } catch {} }

  /* ---------- option files: fetched when switched on, everything they add is taken away when switched off ---------- */
  const defs = {}, loading = {}, live = {};
  const okId = id => /^[a-z][a-z0-9-]{0,40}$/.test(id);
  function define(id, spec) { if (okId(id)) defs[id] = spec || {}; }
  function fetchDef(id) {
    if (defs[id]) return Promise.resolve(defs[id]);
    if (!okId(id)) return Promise.reject(new Error('bad id'));
    if (loading[id]) return loading[id];
    const urls = ['customize/' + id + '.js', HOME + 'customize/' + id + '.js'];
    return (loading[id] = new Promise((ok, no) => {
      const next = () => { const u = urls.shift(); if (!u) { delete loading[id]; no(new Error('Could not load ' + id)); return; }
        const s = h('script', { src: u + '?v=' + VER() }); s.async = true;
        s.onload = () => { s.remove(); if (defs[id]) { delete loading[id]; ok(defs[id]); } else next(); };
        s.onerror = () => { s.remove(); next(); };
        document.head.appendChild(s); };
      next();
    }));
  }
  /* 15 Dec 2026 (owner: Customization ideas A, B and C): helpers the Code helpers and Project tools share.
     jumpTo(script): picks the script's sprite, opens the Code tab, scrolls the script into view and flashes it.
     The Tools button: one button in the code area's toolbar with a small menu; each tool adds its own line and takes it away
     again when it is switched off (the button goes away with the last line). */
  function jumpTo(st) {
    const E = window.Engine; if (!E || !st || !st.isConnected) return;
    const i = Number(st.dataset.owner);
    if (Number.isInteger(i) && E.sprites[i] && i !== E.activeSpriteIndex) { E.activeSpriteIndex = i; try { window.renderSpritesGrid?.(); window.updatePropertyInputs?.(); window.GW?.showSpriteScripts?.(i); } catch {} }
    by('gwMainTabCode')?.click();
    requestAnimationFrame(() => { const ws = by('workspace'); if (!ws || !st.isConnected) return;
      const r = st.getBoundingClientRect(), w = ws.getBoundingClientRect();
      ws.scrollTo({ left: ws.scrollLeft + r.left - w.left - Math.max(24, (w.width - r.width) / 2), top: ws.scrollTop + r.top - w.top - Math.max(24, (w.height - r.height) / 3), behavior: 'smooth' });
      st.classList.remove('zwc-flash'); void st.offsetWidth; st.classList.add('zwc-flash'); setTimeout(() => st.classList.remove('zwc-flash'), 1800); });
  }
  let TOOLS = null;
  const TOOLS_CSS = `#zwcToolsMenu{position:fixed;z-index:9000;min-width:210px;padding:6px;border-radius:10px;background:#141a2e;border:1px solid #33406a;box-shadow:0 12px 30px rgba(0,0,0,.45);display:flex;flex-direction:column;gap:2px}
#zwcToolsMenu[hidden]{display:none}
#zwcToolsMenu button{display:flex;align-items:center;gap:9px;width:100%;padding:8px 10px;border:0;border-radius:7px;background:none;color:#e5e7eb;font:600 13px/1.2 system-ui,sans-serif;text-align:left;cursor:pointer}
#zwcToolsMenu button:hover,#zwcToolsMenu button:focus-visible{background:#26305a;outline:none}
#zwcToolsMenu i{width:16px;text-align:center;color:#a78bfa}
html.zwc-light #zwcToolsMenu{background:#fff;border-color:#d8d2ff;box-shadow:0 12px 30px rgba(44,35,96,.18)}
html.zwc-light #zwcToolsMenu button{color:#2c2360}
html.zwc-light #zwcToolsMenu button:hover,html.zwc-light #zwcToolsMenu button:focus-visible{background:#ece8ff}
html.zwc-light #zwcToolsMenu i{color:#6d4aff}
#workspaceCanvas > .block-stack.zwc-flash{animation:zwcFlash 1.7s ease-out}
@keyframes zwcFlash{0%,45%{filter:drop-shadow(0 0 3px #ffd400) drop-shadow(0 0 9px #ffd400)}100%{filter:none}}`;
  function toolMenu() {
    if (TOOLS && TOOLS.btn.isConnected) return TOOLS;
    const bar = by('gwCodeWorkspaceTools'); if (!bar) return null;
    const css = h('style', { id: 'zwcToolsCss' }); css.textContent = TOOLS_CSS; document.head.appendChild(css);
    const menu = h('div', { id: 'zwcToolsMenu', role: 'menu', 'aria-label': 'Tools', hidden: '' });
    const close = () => { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
    const btn = h('button', { type: 'button', id: 'zwcToolsBtn', class: 'gw-ui-tool-btn gw154-compact', title: 'Tools (from Customization)', 'aria-haspopup': 'menu', 'aria-expanded': 'false',
      onclick: e => { e.stopPropagation(); if (!menu.hidden) return close(); const r = btn.getBoundingClientRect();
        menu.hidden = false; menu.style.left = Math.max(8, Math.min(innerWidth - menu.offsetWidth - 8, r.left)) + 'px'; menu.style.top = (r.bottom + 6) + 'px';
        btn.setAttribute('aria-expanded', 'true'); menu.querySelector('button')?.focus(); } }, icon('fa-toolbox'), ' Tools');
    const out = e => { if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) close(); };
    const key = e => { if (e.key === 'Escape' && !menu.hidden) { e.stopPropagation(); close(); btn.focus(); } };
    document.addEventListener('pointerdown', out, true); document.addEventListener('keydown', key, true);
    bar.appendChild(btn); document.body.appendChild(menu);
    return (TOOLS = { btn, menu, close, gone() { document.removeEventListener('pointerdown', out, true); document.removeEventListener('keydown', key, true); btn.remove(); menu.remove(); css.remove(); if (TOOLS && TOOLS.btn === btn) TOOLS = null; } });
  }
  // the kit an option gets: whatever it adds through it is written down and undone, newest first, when it is switched off
  function kit(id) {
    const undo = [];
    return { id, h, icon, toast, state: () => JSON.parse(JSON.stringify(S)),
      css(text) { const st = h('style', { id: 'zwc-css-' + id }); st.textContent = text; document.head.appendChild(st); undo.push(() => st.remove()); return st; },
      cls(name, el = document.documentElement) { if (el.classList.contains(name)) return; el.classList.add(name); undo.push(() => el.classList.remove(name)); },
      on(t, type, fn, opt) { t.addEventListener(type, fn, opt); undo.push(() => t.removeEventListener(type, fn, opt)); },
      add(el, parent, before) { (parent || document.body).insertBefore(el, before || null); undo.push(() => el.remove()); return el; },
      every(fn, ms) { const t = setInterval(fn, ms); undo.push(() => clearInterval(t)); return t; },
      later(fn, ms) { const t = setTimeout(fn, ms); undo.push(() => clearTimeout(t)); return t; },
      watch(t, fn, opt) { const mo = new MutationObserver(fn); mo.observe(t, opt); undo.push(() => mo.disconnect()); return mo; },
      undo(fn) { undo.push(fn); },
      jump: jumpTo,
      pick: d => (typeof S.pick[id] === 'string' ? S.pick[id] : d),   // the choice made in the panel for this option (accent colour, wallpaper, ...)
      tool(text, ic, fn, n = 0) {   // a line in the shared Tools menu (tried again for a few seconds while the toolbar is not there yet)
        const T = toolMenu(); if (!T) { if (n < 40) this.later(() => this.tool(text, ic, fn, n + 1), 250); return null; }
        const b = h('button', { type: 'button', role: 'menuitem', onclick: () => { T.close(); fn(); } }, icon(ic), h('span', { text }));
        T.menu.appendChild(b); undo.push(() => { b.remove(); if (!T.menu.children.length) T.gone(); }); return b; },
      done() { while (undo.length) { try { undo.pop()(); } catch (e) { console.warn('[customize]', id, e); } } } };
  }
  const wanted = id => id === 'light' ? S.theme === 'light' : id === 'ways' ? S.way !== 'zapwarp' : !!S.on[id];
  async function start(id) {   // true = running; false = switched off again while it loaded; throws when the file could not be loaded
    if (live[id]) return true;
    const spec = await fetchDef(id);
    if (live[id]) return true; if (!wanted(id)) return false;
    const k = kit(id); live[id] = k; k.cls('zwc-' + id);
    try { if (spec.css) k.css(spec.css); if (spec.on) spec.on(k); } catch (e) { console.warn('[customize]', id, e); stop(id); throw e; }
    return true;
  }
  function stop(id) { const k = live[id]; if (!k) return; delete live[id]; try { defs[id]?.off?.(k); } catch (e) { console.warn('[customize]', id, e); } k.done(); }

  /* ---------- the choices themselves ---------- */
  const SCRATCH = () => window.GW_SCRATCH_LOOK, ADD = () => window.GW_ADDONS;
  const kind = o => o.kind || 'file';
  const lockKey = o => kind(o) === 'kept' ? 'kept:' + o.id : o.id;
  function isOn(o) {
    if (kind(o) === 'app') return !!SCRATCH()?.on;
    if (kind(o) === 'kept') { try { return !!ADD()?.on?.(o.id); } catch { return false; } }
    return !!S.on[o.id];
  }
  const busy = new Set();
  async function setOn(o, v, quiet) {   // switch one option; a file option that cannot be loaded goes back to off
    v = !!v;
    if (kind(o) === 'app') { if (SCRATCH() && SCRATCH().on !== v) SCRATCH().set(v); paint(); return; }
    if (kind(o) === 'kept') { try { if (!!ADD().on(o.id) !== v) ADD().setOn(o.id, v); } catch {} paint(); return; }
    S.on[o.id] = v; save();
    if (!v) { stop(o.id); paint(); return; }
    busy.add(o.id); paint();
    try { await start(o.id); } catch { delete S.on[o.id]; save(); if (!quiet) toast(`“${o.name}” could not load. Check the internet and try again.`); }
    busy.delete(o.id); paint();
  }
  /* 15 Dec 2026: an option with "choices" (list.json) shows a picker; the choice is kept in S.pick and the option is started again
     with it. A choice with "file": "image" asks for a picture first (a copy, at most 1920 px, is kept in localStorage 'zwc-file-<id>'). */
  const pickOf = o => { const c = Array.isArray(o.choices) ? o.choices : [], v = S.pick[o.id]; return c.some(x => x && x.id === v) ? v : (o.choice || c[0]?.id || ''); };
  function askImage(id) {
    return new Promise(ok => { const inp = h('input', { type: 'file', accept: 'image/*' }); let done = false; const end = v => { if (!done) { done = true; ok(v); } };
      inp.addEventListener('change', () => { const f = inp.files && inp.files[0]; if (!f) return end(false); const img = new Image(), url = URL.createObjectURL(f);
        img.onload = () => { try { const sc = Math.min(1, 1920 / Math.max(img.naturalWidth, img.naturalHeight)), c = h('canvas'); c.width = Math.max(1, Math.round(img.naturalWidth * sc)); c.height = Math.max(1, Math.round(img.naturalHeight * sc));
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); localStorage.setItem('zwc-file-' + id, c.toDataURL('image/jpeg', 0.85)); end(true); } catch { toast('That picture could not be kept (too big?). Try a smaller one.'); end(false); } finally { URL.revokeObjectURL(url); } };
        img.onerror = () => { URL.revokeObjectURL(url); toast('That file is not a picture ZapWarp can open.'); end(false); }; img.src = url; });
      addEventListener('focus', () => setTimeout(() => { if (!inp.files || !inp.files.length) end(false); }, 1500), { once: true });
      inp.click(); });
  }
  async function setPick(o, v, sel) {
    const c = (o.choices || []).find(x => x && x.id === v); if (!c) return;
    if (c.file === 'image' && !(await askImage(o.id))) { if (sel) sel.value = pickOf(o); return; }
    S.pick[o.id] = v; save();
    if (isOn(o)) { stop(o.id); busy.add(o.id); paint(); try { await start(o.id); } catch { toast(`“${o.name}” could not load. Check the internet and try again.`); } busy.delete(o.id); paint(); }
    else await setOn(o, true);
  }
  async function setTheme(t) {
    S.theme = t === 'light' ? 'light' : 'dark'; save();
    if (S.theme === 'dark') { stop('light'); paint(); return; }
    busy.add('theme'); paint();
    try { await start('light'); } catch { S.theme = 'dark'; save(); toast('The light theme could not load. Check the internet and try again.'); }
    busy.delete('theme'); paint();
  }
  const options = () => (LIST?.options || []).filter(o => o && okId(o.id));
  const kept = () => { try { return (ADD()?.list || []).filter(a => a && a.id).map(a => ({ id: a.id, name: a.name, text: a.text, def: !!a.def, kind: 'kept', category: 'kept', icon: 'fa-toggle-on', preview: 'k-' + a.id })); } catch { return []; } };
  async function useWay(id) {   // a way changes the look and the editor extras (never locked ones, never the Kept ones)
    if (!LIST) LIST = await getList();
    const w = (LIST?.ways || []).find(x => x.id === id) || { id: 'zapwarp' };
    S.way = w.id; S.wayLook = w.color ? { bg: w.color, fg: w.textColor || '#ffffff' } : null; save();
    stop('ways'); const jobs = [];
    if (S.way !== 'zapwarp') jobs.push(start('ways').catch(() => { S.way = 'zapwarp'; S.wayLook = null; save(); toast('This way could not load. Check the internet and try again.'); }));
    for (const o of options()) if (!S.lock[lockKey(o)]) jobs.push(setOn(o, kind(o) === 'app' ? !!w[o.id] : (w.extras || []).includes(o.id), true));
    paint(); await Promise.all(jobs); paint();
  }
  async function reset() {   // back to ZapWarp's own look; locked options stay as they are
    if (!LIST) LIST = await getList();
    S.way = 'zapwarp'; S.wayLook = null; save(); stop('ways'); const jobs = [];
    if (!S.lock.theme) jobs.push(setTheme('dark'));
    for (const o of options()) if (!S.lock[lockKey(o)]) jobs.push(setOn(o, false, true));
    for (const id of Object.keys(S.on)) if (!S.lock[id] && !options().some(o => o.id === id)) jobs.push(setOn({ id }, false, true));
    for (const o of kept()) if (!S.lock[lockKey(o)]) jobs.push(setOn(o, o.def, true));
    paint(); await Promise.all(jobs); paint();
  }
  function setLock(o, v) { if (v) S.lock[lockKey(o)] = true; else delete S.lock[lockKey(o)]; save(); paint(); }

  // what is saved is put back when ZapWarp starts (only the switched-on options are fetched). Right away, so the light theme
  // is there as early as possible; an option that needs a part of the editor waits for it itself.
  function boot() {
    const fail = id => e => console.warn('[customize] could not load', id, e && e.message);
    if (S.theme === 'light') start('light').catch(fail('light'));
    if (S.way !== 'zapwarp') start('ways').catch(fail('ways'));
    for (const id of Object.keys(S.on)) if (S.on[id] && okId(id)) start(id).catch(fail(id));
  }

  /* ---------- the list of options: customize/list.json (the app's own folder, then ZapWarp's website, then the copy kept here) ---------- */
  let LIST = null;
  async function getList() {
    if (LIST && !LIST.offline) return LIST;
    for (const u of ['customize/list.json', HOME + 'customize/list.json']) {
      try { const r = await fetch(u + '?v=' + VER(), { cache: 'no-cache' }); if (!r.ok) continue; const j = await r.json();
        if (j && Array.isArray(j.options)) { try { localStorage.setItem(KEY + '-list', JSON.stringify(j)); } catch {} return (LIST = j); } } catch {}
    }
    try { const c = JSON.parse(localStorage.getItem(KEY + '-list') || 'null'); if (c && Array.isArray(c.options)) return (LIST = c); } catch {}
    return { offline: true, options: [], ways: [{ id: 'zapwarp', name: 'ZapWarp way', text: 'ZapWarp’s own electric look.' }] };   // not kept, so the next open tries again
  }
  // 15 Dec 2026 (owner picked all three ideas A, B and C): two new groups, Code helpers and Project tools
  const CATS = [['look', 'Look', 'fa-palette'], ['ways', 'Ways', 'fa-shuffle'], ['extras', 'Editor extras', 'fa-puzzle-piece'], ['helpers', 'Code helpers', 'fa-code'], ['project', 'Project tools', 'fa-toolbox'], ['advanced', 'Advanced', 'fa-sliders'], ['kept', 'Kept on / off', 'fa-toggle-on']];

  /* ---------- the panel ---------- */
  const PANEL_CSS = `
/* 15 Dec 2026 (bug hunt): in right-to-left languages (Arabic, Hebrew, Persian, Urdu) this panel's English sentences showed their full stop at the
   start of the line (".them fit on small screens"). Each line of text now takes its direction from its own words. */
#zwCustomize :is(.zwc-txt,.zwc-info,.zwc-note,.zwc-cap,.zwc-h,.zwc-legend,.zwc-way,.zwc-side,.zwc-nav button),#zwCustomize :is(.zwc-txt,.zwc-info,.zwc-note,.zwc-cap,.zwc-legend,.zwc-way,.zwc-side) :is(b,small,span,div,p,strong,em){unicode-bidi:plaintext}
#zwCustomize .gw8-dlg{width:min(980px,100%);max-width:min(980px,100%);background:#1f1b33;border-color:#3a3360}
#zwCustomize .gw8-dlg-head{background:#2a2446;border-bottom-color:#3a3360}
#zwCustomize .gw8-dlg-body{padding:0;overflow:hidden;display:flex;min-height:0}
#zwCustomize .gw8-dlg-foot{border-top-color:#3a3360;align-items:center}
.zwc{display:grid;grid-template-columns:160px minmax(0,1fr) 290px;gap:16px;padding:16px;width:100%;box-sizing:border-box;min-height:0;height:min(540px,calc(90vh - 128px));color:#f1eeff;font:13px/1.4 system-ui,sans-serif}
.zwc button{font-family:inherit}
.zwc-nav{display:flex;flex-direction:column;gap:6px;min-width:0}
.zwc-nav button{display:flex;align-items:center;gap:9px;height:32px;padding:0 10px;border:0;border-radius:7px;background:#262140;color:#b9b1e8;font-size:13px;font-weight:600;text-align:left;cursor:pointer}
.zwc-nav button i{width:15px;text-align:center;font-size:12px}
.zwc-nav button:hover{background:#2f2950;color:#f1eeff}
.zwc-nav button[aria-current="true"]{background:#3a3070;color:#f1eeff}
.zwc-note{margin:8px 2px 0;font-size:12px;color:#b9b1e8;line-height:1.45}
.zwc-mid{min-width:0;min-height:0;overflow:auto;padding-right:4px;scrollbar-width:thin}
.zwc-h{margin:0 0 8px;font-size:13px;font-weight:600;color:#b9b1e8}
.zwc-themes{display:flex;align-items:center;gap:8px;margin-bottom:16px}
.zwc-theme{flex:1;height:36px;border-radius:7px;border:2px solid transparent;font-size:12.5px;font-weight:600;cursor:pointer}
.zwc-theme.dark{background:#3a3070;color:#f1eeff}
.zwc-theme.light{background:#f3f0ff;color:#3c3489}
.zwc-theme[aria-pressed="true"]{border-color:#7c5cff;box-shadow:0 0 0 2px rgba(124,92,255,.35)}
.zwc-row{display:flex;align-items:center;gap:10px;margin-bottom:6px;padding:8px 10px;border-radius:7px;background:#262140}
.zwc-row > i{width:16px;text-align:center;color:#a99bff}
.zwc-txt{flex:1;min-width:0}
.zwc-txt b{display:block;font-size:13px;font-weight:600;color:#f1eeff}
.zwc-txt small{display:block;margin-top:1px;font-size:11.5px;line-height:1.35;color:#b9b1e8}
.zwc-pick{display:block;margin-top:6px;max-width:100%;padding:4px 8px;border-radius:7px;border:1px solid #4a4466;background:#1d1838;color:#f1eeff;font:600 12px/1.3 system-ui,sans-serif;cursor:pointer}
html.zwc-light .zwc-pick{background:#fff;border-color:#d8d2ff;color:#2c2360}
.zwc-sw{position:relative;flex:none;width:36px;height:20px;padding:0;border:0;border-radius:999px;background:#4a4466;cursor:pointer}
.zwc-sw::after{content:"";position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:#fff;transition:left .15s}
.zwc-sw[aria-checked="true"]{background:#7c5cff}
.zwc-sw[aria-checked="true"]::after{left:19px}
.zwc-sw[aria-busy="true"]{opacity:.55;cursor:progress}
.zwc-lock{flex:none;width:26px;height:26px;padding:0;border:0;border-radius:6px;background:transparent;color:#6f6798;cursor:pointer}
.zwc-lock:hover{background:#2f2950;color:#b9b1e8}
.zwc-lock[aria-pressed="true"]{color:#ffbf00}
.zwc-legend{margin:10px 2px 0;font-size:12px;color:#ffbf00}
.zwc button:focus-visible{outline:2px solid #4ade80;outline-offset:2px}
.zwc-info{margin:0 0 10px;font-size:12px;color:#b9b1e8;line-height:1.45}
.zwc-way{display:flex;gap:10px;width:100%;margin-bottom:8px;padding:10px;border:2px solid transparent;border-radius:9px;background:#262140;color:#f1eeff;text-align:left;cursor:pointer}
.zwc-way:hover{background:#2f2950}
.zwc-way[aria-pressed="true"]{border-color:#7c5cff;background:#2d2650}
.zwc-way-sw{flex:none;width:44px;height:30px;border-radius:6px;border:1px solid rgba(255,255,255,.18);background:#1e1e1e;display:grid;place-items:center;color:#fff;font-weight:800;font-size:12px}
.zwc-way b{display:block;font-size:13px}
.zwc-way small{display:block;margin-top:2px;font-size:11.5px;color:#b9b1e8;line-height:1.35}
.zwc-way em{display:block;margin-top:4px;font-style:normal;font-size:11px;color:#a99bff}
.zwc-side{min-width:0;display:flex;flex-direction:column;gap:6px}
.zwc-cap{font-size:11.5px;color:#b9b1e8}
.zwc-reset{margin-right:0}
.zwc-file + .zwc-file{margin-right:auto}
#zwCustomize .gw8-dlg-foot{flex-wrap:wrap;gap:8px}
#zwCustomize .zwc-spin{display:none;margin-left:6px;font-size:11px;color:#b9b1e8}
#zwCustomize [aria-busy="true"] + .zwc-spin{display:inline-block}
@media (max-width:820px){.zwc{grid-template-columns:1fr;overflow:auto}.zwc-nav{flex-direction:row;flex-wrap:wrap}.zwc-note{display:none}}
@media (prefers-reduced-motion:reduce){.zwc-sw::after{transition:none}}
/* light theme for the panel itself */
html.zwc-light #zwCustomize .gw8-dlg{background:#ffffff;border-color:#d8d2ff;color:#2c2360}
html.zwc-light #zwCustomize .gw8-dlg-head{background:#ece8ff;border-bottom-color:#d8d2ff;color:#2c2360}
html.zwc-light #zwCustomize .gw8-dlg-foot{border-top-color:#e4dfff}
html.zwc-light .zwc{color:#2c2360}
html.zwc-light .zwc-nav button,html.zwc-light .zwc-row,html.zwc-light .zwc-way{background:#f6f4ff;color:#4a4180}
html.zwc-light .zwc-nav button:hover,html.zwc-light .zwc-way:hover,html.zwc-light .zwc-lock:hover{background:#ece8ff;color:#2c2360}
html.zwc-light .zwc-nav button[aria-current="true"]{background:#ddd5ff;color:#2c2360}
html.zwc-light .zwc-way[aria-pressed="true"]{background:#efeaff}
html.zwc-light .zwc-txt b,html.zwc-light .zwc-way b{color:#2c2360}
html.zwc-light .zwc-h,html.zwc-light .zwc-note,html.zwc-light .zwc-txt small,html.zwc-light .zwc-way small,html.zwc-light .zwc-info,html.zwc-light .zwc-cap{color:#6b6394}
html.zwc-light .zwc-row > i{color:#7c5cff}
html.zwc-light .zwc-sw{background:#cfc8ea}
html.zwc-light .zwc-sw[aria-checked="true"]{background:#7c5cff}
html.zwc-light .zwc-lock{color:#a69fc6}
html.zwc-light .zwc-lock[aria-pressed="true"]{color:#d99a00}
html.zwc-light .zwc-legend{color:#a36d00}
/* the live preview: a small ZapWarp that follows the switches */
.zwc-pv{--pv-bg:#05070f;--pv-top:#1e1e1e;--pv-top-text:#ffffff;--pv-rail:#020617;--pv-code:#11111b;--pv-dock:#0f172a;--pv-line:#2b3253;--pv-chip:#252526;
  position:relative;height:250px;display:flex;flex-direction:column;overflow:hidden;border:1.5px solid #7c5cff;border-radius:10px;background:var(--pv-bg);font:700 9px system-ui,sans-serif;color:var(--pv-top-text)}
.zwc-pv.light{--pv-bg:#ffffff;--pv-top:#ece8ff;--pv-top-text:#2c2360;--pv-rail:#f6f4ff;--pv-code:#fbfaff;--pv-dock:#f6f4ff;--pv-line:#d8d2ff;--pv-chip:#ffffff;border-color:#c9bfff}
.zwc-pv .pv-top{flex:none;height:24px;display:flex;align-items:center;gap:6px;padding:0 8px;background:var(--pv-way,var(--pv-top));color:var(--pv-way-text,var(--pv-top-text))}
.zwc-pv .pv-logo{width:15px;height:15px;border-radius:5px;background:#7c5cff;color:#fff;display:grid;place-items:center;font-size:9px;font-weight:900}
.zwc-pv .pv-chip{margin-left:auto;height:12px;width:30px;border-radius:3px;background:rgba(0,0,0,.18);border:1px solid rgba(127,127,127,.35)}
.zwc-pv .pv-chip + .pv-chip{margin-left:0;width:22px}
.zwc-pv .pv-main{flex:1;min-height:0;display:flex;gap:4px;padding:4px}
.zwc-pv.stage-left .pv-main{flex-direction:row-reverse}
.zwc-pv .pv-code{flex:1;min-width:0;display:flex;gap:4px;position:relative}
.zwc-pv .pv-rail{flex:none;width:24px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px 0;border-radius:4px;background:var(--pv-rail)}
.zwc-pv.two-columns .pv-rail{width:40px;display:grid;grid-template-columns:1fr 1fr;justify-items:center;align-content:start;gap:5px 0}
.zwc-pv .pv-dot{width:9px;height:9px;border-radius:50%}
.zwc-pv .pv-ws{flex:1;min-width:0;position:relative;padding:8px 6px;border-radius:4px;background:var(--pv-code)}
.zwc-pv .pv-b{position:relative;width:fit-content;min-width:58%;height:14px;margin-bottom:2px;padding:0 6px;display:flex;align-items:center;gap:3px;border-radius:4px;color:#fff;font-size:7.5px;box-shadow:0 0 6px rgba(124,92,255,.45)}
.zwc-pv .pv-b.hat{border-radius:9px 9px 4px 4px}
.zwc-pv .pv-c{margin-bottom:2px}
.zwc-pv .pv-c .pv-b{margin:0}
.zwc-pv .pv-mouth{margin-left:0;padding:2px 0 2px 8px;border-left:3px dashed var(--gw8-el,#4ade80)}
.zwc-pv .pv-foot{width:46px;height:6px;border-radius:0 0 4px 4px}
.zwc-pv.scratch-blocks .pv-b{box-shadow:none;border-radius:3px}
.zwc-pv.scratch-blocks .pv-b.hat{border-radius:10px 10px 3px 3px}
.zwc-pv.scratch-blocks .pv-mouth{border-left:8px solid #ffab19;padding-left:3px}
.zwc-pv .pv-in{display:inline-block;width:14px;height:8px;border-radius:999px;background:#fff}
.zwc-pv.square-inputs .pv-in{border-radius:1px}
.zwc-pv .pv-loose{position:absolute;left:12px;bottom:14px}
.zwc-pv.fade-loose .pv-loose{opacity:.4}
.zwc-pv .pv-side{flex:none;width:45%;display:flex;flex-direction:column;gap:4px}
.zwc-pv.hide-stage .pv-side{display:none}
.zwc-pv .pv-tools{display:flex;gap:3px;height:9px}
.zwc-pv .pv-tools span{width:16px;border-radius:2px;background:var(--pv-line)}
.zwc-pv .pv-tools .pv-hide{display:none;width:9px;background:#7c5cff}
.zwc-pv.hide-stage-on .pv-tools .pv-hide{display:block}
.zwc-pv .pv-show{display:none;position:absolute;top:4px;right:4px;padding:2px 5px;border-radius:4px;background:#7c5cff;color:#fff;font-size:7px}
.zwc-pv.hide-stage .pv-show{display:block}
.zwc-pv .pv-stage{position:relative;height:56%;display:grid;place-items:center;border:1px solid var(--pv-line);border-radius:6px;background:#fff}
.zwc-pv.square-stage .pv-stage{border-radius:0}
.zwc-pv .pv-stage svg{width:58px;height:44px}
.zwc-pv .pv-mouse{display:none;position:absolute;right:3px;bottom:2px;color:#3a2f7a;font:700 7px ui-monospace,monospace}
.zwc-pv.k-mousepos .pv-mouse{display:block}
.zwc-pv .pv-count{display:none;position:absolute;right:4px;top:4px;padding:1px 4px;border-radius:6px;background:rgba(15,23,42,.82);color:#a7f3d0;font:700 7px ui-monospace,monospace}
.zwc-pv.k-blockcount .pv-count{display:block}
.zwc-pv .pv-sprites{flex:1;display:flex;gap:5px;padding:6px;border-radius:4px;background:var(--pv-dock)}
.zwc-pv .pv-sprite{position:relative;width:26px;height:26px;border:1.5px solid #7c5cff;border-radius:5px;background:var(--pv-chip);display:grid;place-items:center}
.zwc-pv .pv-sprite + .pv-sprite{border-color:var(--pv-line)}
.zwc-pv .pv-sprite i{font-style:normal;width:12px;height:12px;border-radius:3px;background:#6b55e0}
.zwc-pv .pv-x{position:absolute;top:-5px;right:-5px;width:11px;height:11px;border-radius:50%;background:#7c5cff;color:#fff;display:grid;place-items:center;font-size:7px}
.zwc-pv.hide-delete .pv-x{display:none}
.zwc-pv.compact .pv-top{height:18px}
.zwc-pv.hide-menubar .pv-top{height:4px;overflow:hidden}
.zwc-pv.run-glow .pv-ws > .pv-b.hat,.zwc-pv.run-glow .pv-c{filter:drop-shadow(0 0 2px #ffd400) drop-shadow(0 0 4px rgba(255,212,0,.6))}
.zwc-pv.flag-order .pv-ws > .pv-b.hat::before{content:'1';position:absolute;left:-5px;top:-5px;width:10px;height:10px;border-radius:50%;background:#16a34a;color:#fff;border:1px solid #fff;font:800 6px/10px system-ui,sans-serif;text-align:center}
.zwc-pv.compact .pv-main{padding:2px;gap:2px}
.zwc-pv.compact .pv-rail{gap:3px;padding:3px 0}
.zwc-pv.compact .pv-sprites{padding:3px;gap:3px}
`;
  const MASCOT = '<svg viewBox="0 0 60 46" aria-hidden="true"><g stroke="#3a2f7a"><line x1="19" y1="23" x2="8" y2="19" stroke-width="2"/><circle cx="6" cy="18" r="3.3" fill="#fff" stroke-width="1.4"/><line x1="41" y1="23" x2="52" y2="19" stroke-width="2"/><circle cx="54" cy="18" r="3.3" fill="#fff" stroke-width="1.4"/></g><rect x="23" y="34" width="4" height="9" fill="#2c2360"/><rect x="33" y="34" width="4" height="9" fill="#2c2360"/><rect x="17" y="7" width="26" height="29" rx="7.5" fill="#6b55e0" stroke="#3a2f7a" stroke-width="1.5"/><text x="30" y="29" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="19" font-weight="700" fill="#fff">G</text></svg>';

  let UI = null;   // the open panel
  function preview() {
    const dot = c => h('span', { class: 'pv-dot', style: 'background:' + c });
    const blk = (cls, col, ...kids) => h('div', { class: 'pv-b' + (cls ? ' ' + cls : ''), style: 'background:' + col }, ...kids);
    const inp = () => h('span', { class: 'pv-in' });
    return h('div', { class: 'zwc-pv', role: 'img', 'aria-label': 'Live preview of the editor' },
      h('div', { class: 'pv-top' }, h('span', { class: 'pv-logo', text: 'G' }), h('span', { text: 'ZapWarp' }), h('span', { class: 'pv-chip' }), h('span', { class: 'pv-chip' })),
      h('div', { class: 'pv-main' },
        h('div', { class: 'pv-code' },
          h('div', { class: 'pv-rail' }, ['#4c97ff', '#9966ff', '#cf63cf', '#ffbf00', '#ffab19', '#5cb1d6', '#59c059', '#ff8c1a'].map(dot)),
          h('div', { class: 'pv-ws' },
            blk('hat', '#ffbf00', 'when flag clicked'),
            h('div', { class: 'pv-c' }, blk('', '#ffab19', 'forever'), h('div', { class: 'pv-mouth' }, blk('', '#4c97ff', 'move ', inp(), ' steps'), blk('', '#9966ff', 'next costume')), h('div', { class: 'pv-foot', style: 'background:#ffab19' })),
            h('div', { class: 'pv-loose' }, blk('', '#4c97ff', 'turn ', inp())),
            h('span', { class: 'pv-count', text: '6 blocks' }),
            h('span', { class: 'pv-show', text: 'Show stage' }))),
        h('div', { class: 'pv-side' },
          h('div', { class: 'pv-tools' }, h('span'), h('span'), h('span', { class: 'pv-hide' })),
          h('div', { class: 'pv-stage', html: MASCOT }, h('span', { class: 'pv-mouse', text: 'x: 12 y: -40' })),
          h('div', { class: 'pv-sprites' }, h('div', { class: 'pv-sprite' }, h('i'), h('span', { class: 'pv-x', text: '×' })), h('div', { class: 'pv-sprite' }, h('i'))))));
  }
  function paintPreview(pv) {
    const all = [...options(), ...kept()], on = new Set(all.filter(isOn).map(o => o.preview || o.id));
    pv.className = 'zwc-pv' + (S.theme === 'light' ? ' light' : '');
    on.forEach(c => pv.classList.add(c));
    if (on.has('hide-stage')) { pv.classList.remove('hide-stage'); pv.classList.add('hide-stage-on'); }   // the button shows; the stage stays until it is pressed
    const w = (LIST?.ways || []).find(x => x.id === S.way);
    if (w && w.color) { pv.style.setProperty('--pv-way', w.color); pv.style.setProperty('--pv-way-text', w.textColor || '#fff'); } else { pv.style.removeProperty('--pv-way'); pv.style.removeProperty('--pv-way-text'); }
  }

  function row(o) {
    const sw = h('button', { type: 'button', class: 'zwc-sw', role: 'switch', 'aria-label': o.name, onclick: () => { if (!busy.has(o.id)) setOn(o, !isOn(o)); } });
    const lk = h('button', { type: 'button', class: 'zwc-lock', title: 'Lock: keep it this way always', 'aria-label': 'Lock ' + o.name, onclick: () => setLock(o, !S.lock[lockKey(o)]) }, icon('fa-lock-open'));
    const choices = Array.isArray(o.choices) ? o.choices.filter(c => c && okId(c.id)) : [];
    const pk = choices.length ? h('select', { class: 'zwc-pick', 'aria-label': o.name + ': pick one', onchange: e => setPick(o, e.target.value, e.target) }, choices.map(c => h('option', { value: c.id, text: c.name }))) : null;
    const r = h('div', { class: 'zwc-row', 'data-id': lockKey(o) }, icon(o.icon || 'fa-toggle-on'), h('div', { class: 'zwc-txt' }, h('b', { text: o.name }), o.text ? h('small', { text: o.text }) : null, pk), sw, h('span', { class: 'zwc-spin' }, icon('fa-spinner', 'fa-spin')), lk);
    r.__paint = () => { if (pk) pk.value = pickOf(o); sw.setAttribute('aria-checked', String(isOn(o))); sw.setAttribute('aria-busy', String(busy.has(o.id))); const L = !!S.lock[lockKey(o)];
      lk.setAttribute('aria-pressed', String(L)); lk.firstChild.className = 'fa-solid ' + (L ? 'fa-lock' : 'fa-lock-open'); lk.title = L ? 'Locked: Ways and Reset leave it as it is. Click to unlock.' : 'Lock: keep it this way always'; };
    return r;
  }
  function showCat(cat) {
    if (!UI) return; UI.cat = cat; const mid = UI.mid; mid.textContent = ''; UI.rows = [];
    UI.nav.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', String(b.dataset.cat === cat)));
    const addRows = list => list.forEach(o => { const r = row(o); UI.rows.push(r); mid.appendChild(r); });
    if (LIST?.offline && cat !== 'kept') mid.appendChild(h('p', { class: 'zwc-info', text: 'The list of options needs the internet the first time. The Kept on / off helpers work without it.' }));
    if (cat === 'look') {
      const t = (id, label) => h('button', { type: 'button', class: 'zwc-theme ' + id, 'data-theme': id, onclick: () => { if (!busy.has('theme')) setTheme(id); } }, label);
      const lk = h('button', { type: 'button', class: 'zwc-lock', 'aria-label': 'Lock the theme', onclick: () => setLock({ id: 'theme' }, !S.lock.theme) }, icon('fa-lock-open'));
      const box = h('div', { class: 'zwc-themes', role: 'group', 'aria-label': 'Theme' }, t('dark', 'Dark (default)'), t('light', 'Light purple'), lk);
      box.__paint = () => { box.querySelectorAll('.zwc-theme').forEach(b => { b.setAttribute('aria-pressed', String(b.dataset.theme === S.theme)); b.setAttribute('aria-busy', String(busy.has('theme'))); });
        lk.setAttribute('aria-pressed', String(!!S.lock.theme)); lk.firstChild.className = 'fa-solid ' + (S.lock.theme ? 'fa-lock' : 'fa-lock-open'); lk.title = S.lock.theme ? 'Locked: Reset leaves the theme as it is. Click to unlock.' : 'Lock: keep this theme always'; };
      mid.append(h('p', { class: 'zwc-h', text: 'Theme' }), box); UI.rows.push(box);
    }
    if (cat === 'ways') {
      mid.appendChild(h('p', { class: 'zwc-info', text: 'A way changes how ZapWarp looks and which helpers are on. Your projects work exactly the same. Locked options stay as they are.' }));
      for (const w of (LIST?.ways || [])) {
        const names = [w['scratch-blocks'] ? 'Scratch-style blocks' : null, ...(w.extras || []).map(id => options().find(o => o.id === id)?.name)].filter(Boolean);
        const b = h('button', { type: 'button', class: 'zwc-way', 'data-way': w.id, onclick: () => useWay(w.id) },
          h('span', { class: 'zwc-way-sw', style: w.color ? `background:${w.color};color:${w.textColor || '#fff'}` : '' }, 'G'),
          h('span', {}, h('b', { text: w.name }), h('small', { text: w.text || '' }), h('em', { text: names.length ? 'Turns on: ' + names.join(', ') : 'Turns the extras off.' })));
        b.__paint = () => b.setAttribute('aria-pressed', String(S.way === w.id)); UI.rows.push(b); mid.appendChild(b);
      }
    } else if (cat === 'kept') {
      mid.appendChild(h('p', { class: 'zwc-info', text: 'These helpers are already part of ZapWarp (also in More → Settings → Addons). Lock one to keep it on or off when you press Reset.' }));
      addRows(kept());
    } else addRows(options().filter(o => (o.category || 'advanced') === cat));
    mid.appendChild(h('p', { class: 'zwc-legend', text: 'Lock = keep it this way always' }));
    paint();
  }
  function paint() {
    if (!UI) return;
    UI.rows.forEach(r => r.__paint && r.__paint());
    paintPreview(UI.pv);
    const w = (LIST?.ways || []).find(x => x.id === S.way);
    UI.cap.textContent = (S.theme === 'light' ? 'Light purple' : 'Dark') + ' · ' + (w ? w.name : 'ZapWarp way');
  }
  async function open(cat) {
    if (by('zwCustomize')) { showCat(cat || UI?.cat || 'look'); return; }
    LIST = await getList();
    if (!by('zwcPanelCss')) { const st = h('style', { id: 'zwcPanelCss' }); st.textContent = PANEL_CSS; document.head.appendChild(st); }
    const nav = h('nav', { class: 'zwc-nav', 'aria-label': 'Customization groups' }, CATS.map(([id, label, ic]) => h('button', { type: 'button', 'data-cat': id, onclick: () => showCat(id) }, icon(ic), label)),
      h('p', { class: 'zwc-note', text: 'Off by default. Each option loads from GitHub only when you switch it on.' }));
    const mid = h('div', { class: 'zwc-mid' }), pv = preview(), cap = h('span', { class: 'zwc-cap' });
    const body = h('div', { class: 'zwc' }, nav, mid, h('div', { class: 'zwc-side' }, h('p', { class: 'zwc-h', text: 'Live preview' }), pv, cap));
    UI = { nav, mid, pv, cap, rows: [], cat: 'look' };
    const done = window.GW_DIALOG?.({ id: 'zwCustomize', title: 'Customization', body, wide: true, buttons: [{ text: 'Done', value: true, cls: 'ai primary' }] });
    if (!done) { UI = null; return; }
    const foot = by('zwCustomize')?.querySelector('.gw8-dlg-foot');
    foot?.prepend(h('button', { type: 'button', class: 'gw7-btn zwc-reset', onclick: async () => { await reset(); toast('Back to ZapWarp’s own look. Locked options stayed as they were.'); } }, icon('fa-rotate-left'), ' Reset to ZapWarp'));
    showCat(CATS.some(c => c[0] === cat) ? cat : 'look');
    foot?.querySelector('.zwc-reset')?.after(h('button', { type: 'button', class: 'gw7-btn zwc-file', title: 'Save this customization as a file (ZapWarp custom.cb3)', onclick: exportFile }, icon('fa-download'), ' Save as file'),
      h('button', { type: 'button', class: 'gw7-btn zwc-file', title: 'Open a customization file (.cb3)', onclick: pickFile }, icon('fa-folder-open'), ' Open a file'));
    done.then(v => { UI = null; if (!by('zwCustomize')) by('zwcPanelCss')?.remove(); if (v === true) keepOnDesktop(); });
  }
  /* 15 Dec 2026 (owner): a customization can be saved as a file ("ZapWarp custom.cb3") and opened again: in this panel or with
     the G menu's Open (it is not a project, so the project stays as it is). It holds the theme, the way, every option, the locks,
     the picks, the Kept switches and your own wallpaper picture. In the desktop app, Done also keeps it in the app's own
     settings, so it comes back even if the app's browser data is cleared. */
  const FORMAT = 'zapwarp-customization';
  function snapshot(withFiles = true) {
    const keptOn = {}; for (const o of kept()) keptOn[o.id] = isOn(o);
    const files = {}; if (withFiles) for (const o of options()) { try { const f = localStorage.getItem('zwc-file-' + o.id); if (f) files[o.id] = f; } catch {} }
    return { format: FORMAT, version: 1, made: new Date().toISOString(), app: VER(), theme: S.theme, way: S.way, on: { ...S.on }, lock: { ...S.lock }, pick: { ...S.pick }, kept: keptOn, files };
  }
  function exportFile() {
    const blob = new Blob([JSON.stringify(snapshot(), null, 1)], { type: 'application/json' }), a = h('a', { href: URL.createObjectURL(blob), download: 'ZapWarp custom.cb3' });
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    toast('Saved “ZapWarp custom.cb3”. Open it here or with the G menu → Open to get this look back.');
  }
  async function importData(d, quiet) {
    if (!d || d.format !== FORMAT) throw new Error('not a ZapWarp customization');
    if (!LIST) LIST = await getList();
    const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, idOk = k => okId(k) || /^kept:[a-z][a-z0-9-]{0,40}$/.test(k) || k === 'theme';
    for (const [k, v] of Object.entries(obj(d.files))) if (okId(k) && typeof v === 'string' && v.length < 6e6 && /^data:image\/(jpeg|png|webp);base64,/.test(v)) { try { localStorage.setItem('zwc-file-' + k, v); } catch { toast('The picture in that file is too big to keep here.'); } }
    S.lock = Object.fromEntries(Object.entries(obj(d.lock)).filter(([k, v]) => v === true && idOk(k)));
    S.pick = Object.fromEntries(Object.entries(obj(d.pick)).filter(([k, v]) => okId(k) && typeof v === 'string' && v.length <= 40));
    const w = (LIST?.ways || []).find(x => x.id === d.way);
    S.way = w ? w.id : 'zapwarp'; S.wayLook = w && w.color ? { bg: w.color, fg: w.textColor || '#ffffff' } : null; save();
    stop('ways'); const jobs = [setTheme(d.theme === 'light' ? 'light' : 'dark')];
    if (S.way !== 'zapwarp') jobs.push(start('ways').catch(() => {}));
    const on = obj(d.on), kOn = obj(d.kept);
    for (const o of options()) { if (kind(o) === 'file') stop(o.id); jobs.push(setOn(o, !!on[o.id], true)); }   // stopped first: a pick may be new
    for (const o of kept()) if (typeof kOn[o.id] === 'boolean') jobs.push(setOn(o, kOn[o.id], true));
    paint(); await Promise.all(jobs); paint();
    if (!quiet) { toast('Customization has been added.'); await open(); }
  }
  async function importFile(file) {
    try { if (!file || file.size > 8e6) throw new Error('too big'); await importData(JSON.parse(await file.text())); }
    catch (e) { console.warn('[customize] file', e); toast('That file is not a ZapWarp customization (.cb3).'); }
  }
  function pickFile() { const inp = h('input', { type: 'file', accept: '.cb3,application/json' }); inp.addEventListener('change', () => { const f = inp.files && inp.files[0]; if (f) importFile(f); }); inp.click(); }
  function keepOnDesktop() {
    const app = window.gwApp; if (!app || typeof app.setDesktop !== 'function') return;
    try { Promise.resolve(app.setDesktop({ zwCustomize: snapshot(false) })).catch(() => {}); } catch {}
  }
  function close() { by('zwCustomize')?.querySelector('.gw8-dlg-x')?.click(); }

  window.GW_CUSTOMIZE = { open, close, define, state: () => JSON.parse(JSON.stringify(S)), live: () => Object.keys(live), list: () => LIST,
    setTheme, useWay, reset, importFile, exportFile, importData, option: async (id, v) => { const o = [...options(), ...kept()].find(x => x.id === id) || { id }; await setOn(o, v); },
    lock: (id, v) => { const o = [...options(), ...kept()].find(x => x.id === id || 'kept:' + x.id === id) || { id }; setLock(o, v); } };
  if (anyOn()) boot();
  if (window.GW_CUSTOMIZE_PENDING) { const d = window.GW_CUSTOMIZE_PENDING; window.GW_CUSTOMIZE_PENDING = null; importData(d, true).catch(e => console.warn('[customize] desktop copy', e)); }
})();
