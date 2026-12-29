/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* G Packager for the website (27 Dec 2026, owner: "people can finish a project, export it and download it, in a separate tab").
   packager.html is the same page as in ZapWarp for PC. There, making a game is done by the app; here this file does it, inside the
   browser: nothing is uploaded. It makes ONE .html file with the ZapWarp player, the project, the icon and the loading screen in it
   (or a .zip with that file as index.html, for sites like itch.io). The file plays in any browser, also without internet.
   Extensions from the gallery are the exception: like in ZapWarp they are loaded from their own web address when the game starts. */
(() => {
  'use strict';
  if (window.gwPack) return;   // ZapWarp for PC has its own
  const by = id => document.getElementById(id), listeners = { progress: new Set(), project: new Set() };
  const say = (pct, text) => listeners.progress.forEach(f => f({ pct, text })), tick = () => new Promise(r => setTimeout(r, 0));
  // not part of a game: the phone page's door, the "this is a copy" bar and the editor's own search / share tags
  const DROP = /<script id="gw-phone-door">[\s\S]*?<\/script>|<script src="gw-origin\.js[^>]*><\/script>|<link rel="(?:canonical|manifest)"[^>]*>|<meta (?:name="(?:description|robots|keywords|twitter:[^"]*)"|property="og:[^"]*")[^>]*>/g;
  const LAZY = ['lib/scratch-fonts.js'];   // a file the player asks for only when a costume has text

  // the 21 Music instruments (scratch-vm 4.8.115, BSD 3-Clause, by the Scratch team): put inside a game that uses them, with their licence
  const VM = 'https://unpkg.com/scratch-vm@4.8.115/', NOTES = 'piano,electric-piano,organ,guitar,electric-guitar,bass,pizzicato,cello,trombone,clarinet,saxophone,flute,wooden-flute,bassoon,choir,vibraphone,music-box,steel-drum,marimba,synth-lead,synth-pad'.split(',');
  let music = null;
  const sounds = () => music || (music = (async () => { const out = {}; await Promise.all(NOTES.map(async (n, i) => { const k = `${i + 1}-${n}`; out[k] = await b64(await get(`${VM}src/extensions/scratch3_music/assets/instruments/${k}/${n === 'bass' ? 48 : 60}.mp3`, 'bytes')); }));
    return { code: 'window.GW_MUSIC_SAMPLES=' + json(out), licence: await get(VM + 'LICENSE') }; })().catch(() => (music = null)));   // no internet: the game loads them itself, like the website

  const get = async (u, as) => { const r = await fetch(u); if (!r.ok) throw new Error(`${u} could not be loaded (${r.status}). Check your internet and try again.`); return as === 'bytes' ? new Uint8Array(await r.arrayBuffer()) : r.text(); };
  const b64 = async (bytes, type) => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(String(f.result).replace(/^data:[^,]*,/, type ? `data:${type};base64,` : '')); f.onerror = () => no(new Error('A file in the project could not be read.')); f.readAsDataURL(new Blob([bytes])); });
  const js = s => s.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');   // code can't end its own <script>
  const json = v => JSON.stringify(v).replace(/</g, '\\u003c').replace(/[\u2028\u2029]/g, c => '\\u' + c.charCodeAt(0).toString(16));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clean = s => { let n = String(s || '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/[. ]+$/, '').slice(0, 60).trim(); return !n || /^(con|prn|aux|nul|com\d|lpt\d)$/i.test(n) ? 'My ZapWarp Game' : n; };

  /* what runs inside the game before the player: it gives the player the project, a start screen (browsers only allow sound after a
     click) and the files the player would ask the website for. Written as a function so it is checked like all other code. */
  function inside(I, FILES) {
    var blobs = {}, norm = function (u) { return String(u).replace(/^\.\//, '').split(/[?#]/)[0]; };
    var d = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, 'src');
    Object.defineProperty(HTMLScriptElement.prototype, 'src', { configurable: true, enumerable: true, get: d.get, set: function (u) { var k = norm(u); if (Object.prototype.hasOwnProperty.call(FILES, k)) u = blobs[k] || (blobs[k] = URL.createObjectURL(new Blob([FILES[k]], { type: 'text/javascript' }))); d.set.call(this, u); } });
    var mem = function () { var m = {}; return { getItem: function (k) { return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; }, setItem: function (k, v) { m[k] = String(v); }, removeItem: function (k) { delete m[k]; }, clear: function () { m = {}; }, key: function (i) { return Object.keys(m)[i] || null; }, get length() { return Object.keys(m).length; } }; };
    var need = I.test; try { localStorage.getItem('x'); } catch (e) { need = true; }   // a test play must not change the settings of ZapWarp; some sites block storage in a frame
    if (need) ['localStorage', 'sessionStorage'].forEach(function (k) { try { Object.defineProperty(window, k, { configurable: true, value: mem() }); } catch (e) {} });
    var st = document.createElement('style');
    st.textContent = 'html.gw-player body #gwpkGo:is(#gwP,*),html.gw-player body #gwpkGo *:is(#gwP,*),html.gw-player body #gwpkFull:is(#gwP,*),html.gw-player body #gwpkFull *:is(#gwP,*){visibility:visible!important}' +
      '#gwpkGo{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:20px;text-align:center;color:#fff;font-family:system-ui,"Segoe UI",sans-serif;cursor:pointer}' +
      '#gwpkGo.over{justify-content:flex-end;padding-bottom:7vh;pointer-events:none;cursor:default}#gwpkGo.over button{pointer-events:auto}' +
      '#gwpkGo img{width:min(26vmin,150px);height:min(26vmin,150px);object-fit:contain}#gwpkGo b{font-size:clamp(22px,5.4vmin,44px);line-height:1.15;max-width:90vw;overflow-wrap:anywhere}' +
      '#gwpkGo button{font:800 clamp(18px,3.6vmin,26px)/1 system-ui,"Segoe UI",sans-serif;padding:.8em 1.7em;border:0;border-radius:.5em;background:#ffbf00;color:#241a00;cursor:pointer;box-shadow:0 .22em 0 #a87c00;transition:transform .08s}#gwpkGo button:hover{filter:brightness(1.07)}#gwpkGo button:active{transform:translateY(.12em)}#gwpkGo button:focus-visible{outline:3px solid #fff;outline-offset:4px}' +
      '#gwpkFull{position:fixed;right:10px;bottom:10px;z-index:99997;width:44px;height:44px;border:0;border-radius:10px;background:#0009;color:#fff;font-size:18px;cursor:pointer;opacity:.35}#gwpkFull:hover,#gwpkFull:focus-visible{opacity:1}@media (prefers-reduced-motion:reduce){#gwpkGo button{transition:none}}';
    document.head.appendChild(st);
    var full = function () { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch (e) {} };
    var go = function (word, over) { return new Promise(function (ok) {
      var el = document.createElement('div'), b = document.createElement('b'), bt = document.createElement('button'); el.id = 'gwpkGo'; if (over) el.className = 'over'; else el.style.background = I.loading.bg;
      if (I.icon && !over) { var im = document.createElement('img'); im.src = I.icon; im.alt = ''; el.appendChild(im); }
      b.textContent = I.title; bt.type = 'button'; bt.textContent = word; if (!over) el.appendChild(b); el.appendChild(bt); document.body.appendChild(el); try { bt.focus({ preventScroll: true }); } catch (e) {}
      (over ? bt : el).addEventListener('click', function () { if (I.fullscreen && !document.fullscreenElement) full(); el.remove(); try { window.focus(); } catch (e) {} ok(); }, { once: true }); }); };
    try { Object.defineProperty(document, 'title', { configurable: true, get: function () { return I.title; }, set: function () {} }); } catch (e) {}   // the tab keeps the game's name
    window.gwPlayer = { html: true,
      info: function () { return Promise.resolve(I); },
      project: function () { return new Promise(function (ok, no) { setTimeout(function () { try { var el = document.getElementById('gwpkProject'), s = atob(el.textContent.trim()), n = s.length, a = new Uint8Array(n); for (var i = 0; i < n; i++) a[i] = s.charCodeAt(i); el.remove(); ok({ name: I.file, bytes: a }); } catch (e) { no(new Error('the project inside this file is damaged.')); } }, 30); }); },
      start: function () { if (I.fullButton && document.fullscreenEnabled) { var f = document.createElement('button'); f.id = 'gwpkFull'; f.type = 'button'; f.title = 'Full screen'; f.setAttribute('aria-label', 'Full screen'); f.innerHTML = '<i class="fa-solid fa-expand" aria-hidden="true"></i>'; f.onclick = function () { full(); f.blur(); }; document.body.appendChild(f); } return go('Play'); },
      again: function () { return go('Play again', true); } };   // 28 Dec 2026: only a button over the last picture, so "Game over" and the score stay visible
  }

  let shell = null;   // app.html with every script, style and font inside; the same for every game, so it is made once
  function player() { return shell || (shell = build().catch(e => { shell = null; throw e; })); }
  async function build() {
    say(4, 'Getting the ZapWarp player…'); let html = (await get('app.html')).replace(DROP, '');
    if (!/<script id="gw-player-early">/.test(html)) throw new Error('The player could not be read. Reload this page and try again.');
    const code = new Map(), css = new Map();
    const srcs = [...html.matchAll(/<script\b[^>]*?\bsrc="([^"]+)"[^>]*><\/script>/g)].map(m => m[1]).concat('gw-tower.js', LAZY).filter(u => !/^(https?:)?\/\//.test(u));
    const links = [...html.matchAll(/<link\b[^>]*?>/g)].map(m => m[0]).filter(t => /rel="stylesheet"/.test(t)).map(t => (t.match(/href="([^"]+)"/) || [])[1]).filter(u => u && !/^(https?:)?\/\//.test(u));
    let done = 0; const all = new Set(srcs).size + links.length, step = () => say(5 + 45 * ++done / all, 'Getting the ZapWarp player…');
    await Promise.all([...new Set(srcs)].map(async u => { try { code.set(u, await get(u)); } catch (e) { if (!/\(404\)/.test(e.message)) throw e; code.set(u, ''); } step(); }));
    await Promise.all(links.map(async u => { let t = await get(u); const dir = u.replace(/[^/]*$/, '');
      for (const ref of new Set([...t.matchAll(/url\(\s*["']?([^"')]+?)["']?\s*\)/g)].map(m => m[1]))) { if (/^(data:|https?:|#)/.test(ref)) continue;
        const real = new URL(dir + ref, location.href).href, ext = (ref.match(/\.(\w+)(?:[?#]|$)/) || [])[1];
        if (ext !== 'woff2') continue; try { t = t.split(ref).join(await b64(await get(real, 'bytes'), 'font/woff2')); } catch (e) { if (!/\(404\)/.test(e.message)) throw e; } }   // a font the site does not have is not used
      css.set(u, t); step(); }));
    html = html.replace(/document\.write\('<script src="gw-tower\.js"><\\\/script>'\);/, () => js(code.get('gw-tower.js')) + '\n');
    html = html.replace(/<script\b([^>]*?)\bsrc="([^"]+)"([^>]*)><\/script>/g, (m, a, u, b) => { if (!code.has(u)) return m; const id = (a + b).match(/\bid="[^"]*"/); return code.get(u) ? `<script${id ? ' ' + id[0] : ''}>${js(code.get(u))}\n</script>` : ''; });
    html = html.replace(/<link\b[^>]*?>/g, m => { const u = /rel="stylesheet"/.test(m) && (m.match(/href="([^"]+)"/) || [])[1]; return u && css.has(u) ? `<style>${css.get(u).replace(/<\/style/gi, '<\\/style')}</style>` : m; });
    const head = html.indexOf('<head>') + 6, files = {}; LAZY.forEach(f => { files[f] = code.get(f); }); const fonts = await get('lib/fonts-LICENSES.txt');
    // the game's text goes in last and by position, so nothing inside the player can be mistaken for it
    return { before: html.slice(0, head), after: html.slice(head), files: json(files), fonts };
  }
  async function game(o, test) {
    const S = await player(); say(55, 'Putting your project in…'); await tick();
    const ld = o.loading || {}, st = o.stage || {}, loading = { kind: ['image', 'text'].includes(ld.kind) ? ld.kind : 'tower', text: String(ld.text || '').slice(0, 200), bg: /^#[0-9a-f]{6}$/i.test(ld.bg || '') ? ld.bg : '#05070f' };
    if (loading.kind === 'image') { const m = { '.png': 'image/png', '.gif': 'image/gif', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.bmp': 'image/bmp' }[String(ld.ext || '').toLowerCase()]; if (ld.bytes && m) loading.src = await b64(ld.bytes, m); else loading.kind = 'tower'; }
    const title = String(o.name || 'My ZapWarp Game').slice(0, 60), icon = o.iconPng ? await b64(await get(o.iconPng, 'bytes'), 'image/png') : await b64(await get('site/mascots/G-Spark.svg', 'bytes'), 'image/svg+xml');
    const info = { title, file: 'project' + (o.ext === '.gb3' ? '.gb3' : '.sb3'), icon, fullscreen: !!st.fullscreen, fullButton: st.fullButton !== false, test: !!test, options: { ...o.options, warpTimer: o.options.warpTimer !== false }, loading };
    const project = await b64(o.project), tune = o.music ? await sounds() : null, licence = (id, t) => `<script id="${id}" type="text/plain">${t.replace(/<\/script/gi, '<\\/script')}</script>\n`; say(80, 'Putting your project in…'); await tick();
    let after = S.after.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(title)}</title>` + (icon ? `<link rel="icon" href="${icon}">` : ''));
    const end = after.lastIndexOf('</body>'); if (end < 0) throw new Error('The player could not be read.');
    return new Blob([S.before, '\n<!-- A game made with ZapWarp: https://playzapwarp.com/ -->\n<script id="gwpk-inside">(', js(inside.toString()), ')(', json(info), ',', S.files, ');</script>', tune ? `<script>${tune.code}</script>` : '', after.slice(0, end), '<script id="gwpkProject" type="text/plain">', project, '</script>\n', licence('gwpkFonts', S.fonts), tune ? licence('gwpkMusic', tune.licence) : '', after.slice(end)], { type: 'text/html' });
  }
  function save(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
  const pick = accept => new Promise(ok => { const i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.hidden = true; document.body.append(i);
    i.addEventListener('cancel', () => { i.remove(); ok(null); }); i.addEventListener('change', async () => { const f = i.files[0]; i.remove(); ok(f ? { name: f.name, bytes: new Uint8Array(await f.arrayBuffer()) } : null); }); i.click(); });

  // the editor that opened this tab hands its project over with a message from the same website, never from another one
  let pending = null; const token = (location.hash.match(/^#p=([\w-]+)$/) || [])[1];
  if (token && window.opener) { pending = { pending: true, name: 'your project', title: '', from: 'ZapWarp' };
    addEventListener('message', e => { if (e.origin !== location.origin || e.source !== window.opener || e.data?.gwpk !== token) return; pending = null; listeners.project.forEach(f => f(e.data.project)); });
    history.replaceState(null, '', location.pathname); }
  let last = null;
  window.gwPack = {
    web: true, fileName: clean,
    init: async () => { if (token && window.opener) window.opener.postMessage({ gwpkReady: token }, location.origin); return { project: pending, gwarp: '', platform: 'web', limitGB: 1, base: 0 }; },
    openProject: () => pick('.sb3,.gb3'), pickImage: w => pick(w === 'icon' ? '.png,.svg,.ico,.jpg,.jpeg,.webp,.bmp,.gif' : '.png,.gif,.jpg,.jpeg,.webp,.svg,.bmp'),
    make: async o => { const name = clean(o.name); let blob = await game(o), kind = 'html';
      if (o.format === 'zip') { say(88, 'Squeezing the .zip…'); const z = new JSZip(); z.file('index.html', blob); blob = await z.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } }, m => say(88 + m.percent * .11, 'Squeezing the .zip…')); kind = 'zip'; }
      last = { blob, name: name + '.' + kind }; save(blob, last.name); return { ok: true, kind, path: last.name, size: blob.size }; },
    preview: async o => { const w = window.open('', '_blank'); if (!w) return { ok: false, error: 'Your browser blocked the new tab. Allow pop-ups for this page and try again.' };
      w.document.title = 'Test play'; w.document.body.style.cssText = 'margin:0;background:#05070f;color:#eef0fa;font:18px system-ui;display:grid;place-items:center;height:100vh'; w.document.body.textContent = 'Getting your game ready…';
      try { w.location.replace(URL.createObjectURL(await game(await o, true))); return { ok: true }; } catch (e) { w.close(); return { ok: false, error: String(e.message || e) }; } },
    again: () => { if (last) save(last.blob, last.name); },
    onProgress: f => { listeners.progress.add(f); return () => listeners.progress.delete(f); }, onProject: f => { listeners.project.add(f); return () => listeners.project.delete(f); }
  };
})();
