/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 27 Dec 2026 (owner: "smaller details we left out - yes, add them in"). Things Scratch and TurboWarp do that ZapWarp didn't:
   1. "go to x y", "glide", "set x", "set y" in the block list show where the sprite is now.
   2. A dial opens when you click the number in "point in direction", piano keys when you click the note in "play note".
   3. Drag a costume or a sound onto another sprite to copy it there.
   4. See-through colours in the vector painter (Fill and Outline).
   5. Your own fonts for text in costumes (.ttf, .otf, .woff, .woff2). The font is kept inside the costume, so it shows everywhere.
   6. Save one sprite as a .sprite3 file, and add .sprite3 files (also from Scratch and TurboWarp). */
(() => {
  'use strict';
  if (window.GW_DETAILS || window.gwPlayer) return;
  const by = id => document.getElementById(id), E = () => window.Engine, NS = 'http://www.w3.org/2000/svg';
  const toast = m => { try { window.GW?.toast?.(m); } catch {} };
  const spr = () => E()?.sprites?.[E().activeSpriteIndex || 0];
  const h = (tag, props = {}, ...kids) => { const el = document.createElement(tag); for (const [k, v] of Object.entries(props)) { if (k === 'text') el.textContent = v; else if (k === 'html') el.innerHTML = v; else if (/^on[a-z]/.test(k)) el.addEventListener(k.slice(2), v); else if (v != null) el.setAttribute(k, v); } el.append(...kids.flat().filter(Boolean)); return el; };
  document.head.appendChild(h('style', { id: 'gw-details-css', text: `
#gwdPop{position:fixed;z-index:9500;background:#141a2e;border:1px solid #4a3f8a;border-radius:14px;padding:10px;box-shadow:0 12px 30px rgba(0,0,0,.5);color:#e5e7eb;font:600 13px system-ui,sans-serif;touch-action:none;user-select:none}
#gwdPop svg{display:block;cursor:pointer}
#gwdPop .oct{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
#gwdPop .oct button{width:30px;height:28px;border:0;border-radius:8px;background:#26305a;color:#fff;cursor:pointer;font-size:13px}
#gwdPop .keys{position:relative;width:266px;height:100px}
#gwdPop .keys button{position:absolute;top:0;border:1px solid #64748b;border-radius:0 0 6px 6px;cursor:pointer;padding:0;display:flex;align-items:flex-end;justify-content:center;font:700 11px system-ui}
#gwdPop .keys .w{width:33px;height:100px;background:#fff;color:#334155;padding-bottom:6px}
#gwdPop .keys .b{width:22px;height:62px;background:#1e293b;z-index:1}
#gwdPop .keys .on{background:#cf63cf;color:#fff}
.gwd-ghost{position:fixed;z-index:9999;pointer-events:none;opacity:.88;width:64px;height:64px;object-fit:contain;filter:drop-shadow(0 6px 10px #000a)}
.gwd-ghost.snd{width:auto;height:auto;padding:8px 12px;border-radius:9px;background:#be185d;color:#fff;font:700 12px system-ui}
#spritesGrid > .gwd-over{outline:3px solid #4ade80!important;outline-offset:1px}
#gwpePop .gwd-op{margin-top:10px}` }));

  /* ---------- 1. the block list knows where the sprite is ---------- */
  let sig = '';
  function places() {
    const e = E(), s = spr(), pal = by('paletteBlocks'); if (!e || !s || s.stageProxy || !pal || document.hidden || !pal.offsetParent || (e.isRunning && !e.isPaused)) return;
    const x = String(Math.round(s.x)), y = String(Math.round(s.y)), now = e.activeSpriteIndex + '|' + x + '|' + y; if (now === sig) return; sig = now;
    const put = (type, vals) => pal.querySelectorAll(`.scratch-block[data-type="${type}"]`).forEach(b => { const ins = [...b.querySelectorAll('.block-input')].filter(i => i.closest('.scratch-block') === b); vals.forEach(([i, v]) => { const q = ins[i]; if (q && q !== document.activeElement && q.value !== v) { q.value = v; q.setAttribute('value', v); } }); });
    put('goto_xy', [[0, x], [1, y]]); put('glide_xy', [[1, x], [2, y]]); put('set_x', [[0, x]]); put('set_y', [[0, y]]);
  }
  setInterval(places, 400);

  /* ---------- 2. dial and piano ---------- */
  let pop = null, forInput = null;
  const close = () => { pop?.remove(); pop = null; forInput = null; };
  const setVal = v => { const i = forInput; if (!i || !i.isConnected) return; i.value = String(v); i.setAttribute('value', String(v)); i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); };
  function show(input, label) {
    close(); forInput = input; pop = h('div', { id: 'gwdPop', role: 'dialog', 'aria-label': label }); pop.addEventListener('pointerdown', e => { if (!e.target.closest('svg')) e.preventDefault(); }); document.body.appendChild(pop); return pop;
  }
  function placePop() { const r = forInput.getBoundingClientRect(), w = pop.offsetWidth, hh = pop.offsetHeight; pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; pop.style.top = (r.bottom + 10 + hh < innerHeight ? r.bottom + 10 : Math.max(8, r.top - hh - 10)) + 'px'; }
  function dial(input) {
    show(input, 'Direction').innerHTML = `<svg width="140" height="140" viewBox="-70 -70 140 140"><circle r="62" fill="#4c97ff"/><circle r="62" fill="none" stroke="#fff" stroke-opacity=".35"/>${Array.from({ length: 24 }, (_, i) => `<line y1="-61" y2="${i % 6 ? -55 : -50}" stroke="#fff" stroke-opacity="${i % 6 ? .45 : .9}" stroke-width="2" transform="rotate(${i * 15})"/>`).join('')}<path class="arc" fill="#fff" fill-opacity=".22"/><g class="hand"><line y1="0" y2="-46" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cy="-46" r="11" fill="#fff"/><path d="M-4 -43L0 -51L4 -43Z" fill="#4c97ff"/></g><circle r="4" fill="#fff"/></svg>`;
    const svg = pop.querySelector('svg'), paint = () => { const a = Number(input.value) || 0; pop.querySelector('.hand').setAttribute('transform', `rotate(${a})`); const w = ((a % 360) + 540) % 360 - 180, t = w * Math.PI / 180; pop.querySelector('.arc').setAttribute('d', `M0 0L0 -46A46 46 0 ${Math.abs(w) > 180 ? 1 : 0} ${w < 0 ? 0 : 1} ${46 * Math.sin(t)} ${-46 * Math.cos(t)}Z`); };
    const at = e => { const r = svg.getBoundingClientRect(); let a = Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) * 180 / Math.PI; a = e.shiftKey ? Math.round(a) : Math.round(a / 15) * 15; if (a <= -180) a += 360; setVal(a); paint(); };
    let on = false; svg.addEventListener('pointerdown', e => { e.preventDefault(); on = true; svg.setPointerCapture(e.pointerId); at(e); }); svg.addEventListener('pointermove', e => { if (on) at(e); }); svg.addEventListener('pointerup', () => { on = false; }); svg.addEventListener('pointercancel', () => { on = false; });
    input.addEventListener('input', paint); paint(); placePop();
  }
  let ac = null;
  function beep(n) { try { ac = ac || new AudioContext(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = 'triangle'; o.frequency.value = 440 * Math.pow(2, (n - 69) / 12); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.25, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .45); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .5); } catch {} }
  const NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'], WHITE = [0, 2, 4, 5, 7, 9, 11];
  function piano(input) {
    show(input, 'Pick a note'); let oct = Math.max(0, Math.min(10, Math.floor((Number(input.value) || 60) / 12)));
    const name = h('span'), keys = h('div', { class: 'keys' }), go = d => { oct = Math.max(0, Math.min(10, oct + d)); draw(); };
    const draw = () => { const v = Math.round(Number(input.value)); name.textContent = Number.isFinite(v) ? `${NAMES[((v % 12) + 12) % 12]} (${v})` : ''; keys.replaceChildren(); let w = 0;
      for (let k = 0; k <= 12; k++) { const n = oct * 12 + k, white = WHITE.includes(k % 12); if (n > 130) break; keys.appendChild(h('button', { type: 'button', class: (white ? 'w' : 'b') + (n === v ? ' on' : ''), style: `left:${white ? w * 33 : w * 33 - 11}px`, 'aria-label': NAMES[k % 12] + ', note ' + n, text: k % 12 === 0 ? 'C' : '', onclick: () => { setVal(n); beep(n); draw(); } })); if (white) w++; } };
    pop.append(h('div', { class: 'oct' }, h('button', { type: 'button', 'aria-label': 'Lower notes', html: '<i class="fa-solid fa-chevron-left" aria-hidden="true"></i>', onclick: () => go(-1) }), name, h('button', { type: 'button', 'aria-label': 'Higher notes', html: '<i class="fa-solid fa-chevron-right" aria-hidden="true"></i>', onclick: () => go(1) })), keys);
    input.addEventListener('input', () => { if (forInput === input) draw(); }); draw(); placePop();
  }
  const isNote = i => i.dataset.extArg === 'NOTE';
  document.addEventListener('focusin', e => {
    const i = e.target; if (pop && pop.contains(i)) return; if (!i.matches?.('#workspaceCanvas .block-input')) return close();
    const b = i.closest('.scratch-block'); if (isNote(i)) piano(i); else if (['point_direction', 'cam_set_dir'].includes(b?.dataset.type)) dial(i); else close();
  });
  document.addEventListener('pointerdown', e => { if (pop && !pop.contains(e.target) && e.target !== forInput) close(); }, true);
  document.addEventListener('keydown', e => { if (pop && (e.key === 'Escape' || e.key === 'Enter')) close(); }, true);
  addEventListener('wheel', e => { if (pop && !pop.contains(e.target)) close(); }, { passive: true, capture: true });

  /* ---------- 3. a costume or a sound dragged onto a sprite ---------- */
  document.addEventListener('dragstart', e => { if (e.target.closest?.('.gw7-cos-item,.gw7-snd-item')) e.preventDefault(); }, true);
  document.addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.pointerType === 'touch' || e.target.closest?.('button,input')) return;
    const c = e.target.closest?.('#costumesSidebar .gw7-cos-item[data-index]'), n = c ? null : e.target.closest?.('#gwSndItems .gw7-snd-item'); if (!c && !n) return;
    const s = spr(), item = c ? s?.costumes?.[+c.dataset.index] : s?.sounds?.[[...n.parentElement.querySelectorAll('.gw7-snd-item')].indexOf(n)]; if (!item) return;
    const x0 = e.clientX, y0 = e.clientY; let g = null, over = null;
    const tile = q => { const t = document.elementsFromPoint(q.clientX, q.clientY).map(x => x.closest?.('#spritesGrid > *')).find(Boolean); return t && !t.classList.contains('gwc-folder') && t.dataset.gwIdx != null ? t : null; };
    const mv = q => { if (!g) { if (Math.hypot(q.clientX - x0, q.clientY - y0) < 8) return; if (c) { g = h('img', { class: 'gwd-ghost', alt: '' }); try { g.src = window.GW_THUMB ? window.GW_THUMB(item.canvas, 128) : item.canvas.toDataURL(); } catch {} } else g = h('div', { class: 'gwd-ghost snd', text: item.name }); document.body.appendChild(g); }
      g.style.left = q.clientX - 32 + 'px'; g.style.top = q.clientY - 32 + 'px'; const t = tile(q); if (t !== over) { over?.classList.remove('gwd-over'); over = t; over?.classList.add('gwd-over'); } };
    const end = async q => { removeEventListener('pointermove', mv, true); removeEventListener('pointerup', end, true); removeEventListener('pointercancel', end, true); if (!g) return; g.remove(); over?.classList.remove('gwd-over'); { const eat = z => { z.stopPropagation(); z.preventDefault(); }; addEventListener('click', eat, true); setTimeout(() => removeEventListener('click', eat, true), 0); } // the click that ends the drag
      if (q.type !== 'pointerup' || !over) return; const to = E().sprites[+over.dataset.gwIdx]; if (!to || to === s || to.stageProxy || to.isClone) return; const C = window.GW_SPRITE_COPY; if (!C) return;
      const list = c ? to.costumes : (to.sounds = to.sounds || []), nn = await (c ? C.costume(item) : C.sound(item)), has = v => list.some(a => a.name === v); let name = item.name, k = 2; while (has(name)) name = item.name.replace(/\d+$/, '') + k++; nn.name = name; if (c) delete nn.gwAnimFrame; else nn.assetId = 'gwarp-sound-' + Date.now() + '-' + Math.floor(Math.random() * 1e4); list.push(nn);
      try { window.GW?.refreshBlockMenus?.(); window.GW_DATAURL_RESET?.(); window.GW8?.pushHistory?.('copy to sprite'); } catch {} toast(`Copied “${name}” to ${to.name}.`); };
    addEventListener('pointermove', mv, true); addEventListener('pointerup', end, true); addEventListener('pointercancel', end, true);
  }, true);

  /* ---------- 4. see-through colours ---------- */
  const alpha = { fill: 1, stroke: 1 }, cv = () => by('gwVectorCanvasV15');
  const picked = () => { const T = window.GW_TRANSFORM, a = T?.sel?.length ? T.sel : [window.GW_V15_COSTUME_EDITOR?.state?.selectedSvg].filter(Boolean), out = []; a.forEach(n => { if (!n?.isConnected) return; if (n.localName === 'g' || n.localName === 'svg') out.push(...n.querySelectorAll('path,rect,circle,ellipse,polygon,polyline,line,text')); else if (n.localName !== 'image') out.push(n); }); return out; };
  const save = () => { try { window.GW_V15_COSTUME_EDITOR?.save?.(true); } catch {} };
  let saveT = 0;
  function opacityRow(p) {
    if (p.querySelector('.gwd-op') || window.GW_V15_COSTUME_EDITOR?.state?.costumeMode === 'bitmap') return; const key = /^Fill/.test(p.getAttribute('aria-label') || '') ? 'fill' : 'stroke', sel = picked()[0];
    if (sel) { const v = parseFloat(sel.getAttribute(key + '-opacity')); alpha[key] = Number.isFinite(v) ? v : 1; }
    const out = h('output', { text: Math.round(alpha[key] * 100) }), r = h('input', { type: 'range', min: '0', max: '100', value: String(Math.round(alpha[key] * 100)), 'aria-label': 'Opacity' }), row = h('div', { class: 'row gwd-op', title: '100 = solid, 0 = see-through' }, h('span', { text: 'Opacity' }), out, r); let first = true;
    r.addEventListener('input', () => { alpha[key] = r.value / 100; out.textContent = r.value; const els = picked(); if (!els.length) return; if (first) { first = false; try { window.GW_COSTUME_UNDO?.push?.(); } catch {} } els.forEach(n => { if (alpha[key] >= 1) n.removeAttribute(key + '-opacity'); else n.setAttribute(key + '-opacity', String(alpha[key])); }); clearTimeout(saveT); saveT = setTimeout(save, 180); });
    const foot = p.querySelector('.foot'); if (foot) p.insertBefore(row, foot); else p.appendChild(row);
  }
  new MutationObserver(() => { const p = by('gwpePop'); if (p) opacityRow(p); }).observe(document.body, { childList: true });
  // a shape you draw now takes the same see-through value
  let before = null;
  document.addEventListener('pointerdown', e => { const s = cv(); before = s && (alpha.fill < 1 || alpha.stroke < 1) && s.contains(e.target) && !['select', 'gw-sel', 'reshape', 'eraser', 'fill'].includes(window.GW_V15_COSTUME_EDITOR?.state?.svgTool) ? new Set(s.querySelectorAll('*')) : null; }, true);
  document.addEventListener('pointerup', () => { const b = before, s = cv(); before = null; if (!b || !s) return; setTimeout(() => { let n = 0; s.querySelectorAll('path,rect,circle,ellipse,polygon,polyline,line,text').forEach(x => { if (b.has(x) || x.closest('[id^="gwV153"],[id^="gwTx"],[id^="gwpe"],defs')) return; n++; if (alpha.fill < 1) x.setAttribute('fill-opacity', String(alpha.fill)); if (alpha.stroke < 1) x.setAttribute('stroke-opacity', String(alpha.stroke)); }); if (n) save(); }, 0); }, true);

  /* ---------- 5. your own fonts ---------- */
  const FONTS = new Map(); let dbp = null; // name → data: URL
  const db = () => dbp || (dbp = new Promise((ok, no) => { const r = indexedDB.open('zw-fonts', 1); r.onupgradeneeded = () => r.result.createObjectStore('fonts'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
  async function register(name, url) { FONTS.set(name, url); try { const f = new FontFace(name, `url(${url})`); await f.load(); document.fonts.add(f); return true; } catch { FONTS.delete(name); return false; } }
  function fillFonts() {
    const s = by('gwpeFont'); if (!s) return false; if (!s.dataset.gwd) { s.dataset.gwd = '1'; s.addEventListener('change', () => { if (s.value === '+') { s.value = s.dataset.last || 'Sans Serif'; pickFont(); } else s.dataset.last = s.value; }); }
    s.querySelectorAll('[data-own]').forEach(o => o.remove()); for (const n of FONTS.keys()) s.append(h('option', { value: n, 'data-own': '1', text: n })); s.append(h('option', { value: '+', 'data-own': '1', text: 'Add a font…' })); return true;
  }
  function pickFont() {
    const inp = h('input', { type: 'file', accept: '.ttf,.otf,.woff,.woff2' });
    inp.addEventListener('change', async () => { const f = inp.files?.[0]; if (!f) return; if (f.size > 3e6) return toast('That font is too big (3 MB at most).');
      const url = await new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => ok(''); r.readAsDataURL(f); }), name = f.name.replace(/\.[^.]+$/, '').replace(/[^\p{L}\p{N} _-]/gu, ' ').trim().slice(0, 40) || 'My font', data = 'data:font/' + f.name.split('.').pop().toLowerCase() + ';base64,' + String(url).split(',')[1];
      if (!await register(name, data)) return toast('That file is not a font ZapWarp can use.'); try { const d = await db(); d.transaction('fonts', 'readwrite').objectStore('fonts').put(data, name); } catch {}
      fillFonts(); const s = by('gwpeFont'); s.value = s.dataset.last = name; toast(`“${name}” is ready. Click on the drawing to write with it.`); });
    inp.click();
  }
  // the text tool asks here: a font family for your own font, and the font goes into the drawing
  const fontFamily = n => { const url = FONTS.get(n), s = cv(); if (!url || !s) return null; if (![...s.querySelectorAll('style[data-gwfont]')].some(x => x.dataset.gwfont === n)) { const d = document.createElementNS(NS, 'defs'), st = document.createElementNS(NS, 'style'); st.setAttribute('data-gwfont', n); st.textContent = `@font-face{font-family:"${n}";src:url(${url})}`; d.appendChild(st); s.insertBefore(d, s.firstChild); } return `"${n}"`; };
  (async () => { try { const d = await db(), st = d.transaction('fonts').objectStore('fonts'), a = st.getAllKeys(), b = st.getAll(); await new Promise(ok => { b.onsuccess = b.onerror = ok; }); for (let i = 0; i < (a.result || []).length; i++) await register(a.result[i], b.result[i]); } catch {} let n = 0; const t = setInterval(() => { if (fillFonts() || ++n > 400) clearInterval(t); }, 500); })();

  /* ---------- 6. one sprite as a file (.sprite3) ---------- */
  const MIME = 'application/x.scratch.sprite3';
  async function saveSprite(i = E().activeSpriteIndex) {
    const s = E().sprites[i]; if (!s || s.stageProxy || s.isClone || !window.JSZip) return null;
    try {
      const { blob } = await window.GW_FILES.buildSb3({ scratchOnly: true }), zip = await window.JSZip.loadAsync(blob), pj = JSON.parse(await zip.file('project.json').async('text')), t = pj.targets.find(x => !x.isStage && x.name === s.name); if (!t) throw new Error('sprite not found');
      const out = new window.JSZip(); out.file('sprite.json', JSON.stringify(t));
      for (const a of [...(t.costumes || []), ...(t.sounds || [])]) { const n = a.md5ext || a.assetId + '.' + a.dataFormat, f = zip.file(n); if (f && !out.file(n)) out.file(n, await f.async('uint8array')); }
      if (s.gwAnimations?.length) out.file('gwarp-sprite.json', JSON.stringify({ animations: s.gwAnimations, frames: s.costumes.map(c => c.gwAnimFrame || null) }));
      const b = await out.generateAsync({ type: 'blob', compression: 'DEFLATE', mimeType: MIME }); window.GW_DOWNLOAD?.(b, (s.name.replace(/[\\/:*?"<>|]+/g, '_') || 'sprite') + '.sprite3'); toast(`Saved ${s.name} as a file.`); return b;
    } catch (e) { console.warn('[sprite3 save]', e); toast('The sprite could not be saved: ' + (e.message || e)); return null; }
  }
  async function addSprite(file) {
    try {
      const zip = await window.JSZip.loadAsync(await file.arrayBuffer()), jf = zip.file('sprite.json'); if (!jf) throw new Error('this is not a sprite file');
      const t = JSON.parse(await jf.async('text')), files = {}; if (!t || !Array.isArray(t.costumes)) throw new Error('this is not a sprite file'); t.isStage = false; delete t.gwSprite;
      for (const f of Object.values(zip.files)) if (!f.dir && !/\.json$/i.test(f.name)) files[f.name] = await f.async('uint8array');
      // variables and lists the scripts use that are not the sprite's own: made when the project doesn't have them
      const own = o => new Set(Object.values(o || {}).map(v => v[0])), ov = own(t.variables), ol = own(t.lists), st = { isStage: true, name: 'Stage', blocks: {}, variables: {}, lists: {}, costumes: [], sounds: [] }; let k = 0;
      const lists = new Set(); JSON.stringify(t.blocks || {}, (key, v) => { if (v && v.VARIABLE && Array.isArray(v.VARIABLE) && !ov.has(v.VARIABLE[0])) st.variables['v' + k++] = [v.VARIABLE[0], 0]; if (v && v.LIST && Array.isArray(v.LIST) && !ol.has(v.LIST[0])) lists.add(v.LIST[0]); if (Array.isArray(v) && v[0] === 12 && !ov.has(v[1])) st.variables['v' + k++] = [v[1], 0]; if (Array.isArray(v) && v[0] === 13 && !ol.has(v[1])) lists.add(v[1]); return v; });
      const GL = window.GW_VARS ? window.GW_VARS.globalLists() : E().lists; lists.forEach(n => { if (!(n in GL)) { GL[n] = []; if (E().listVisible) E().listVisible[n] = false; } });
      const r = await window.GW_V1580_SB3.addSprites({ targets: [st, t] }, files), i = r.sprites[0]; if (i == null) throw new Error('nothing to add'); const s = E().sprites[i];
      const lay = E().sprites.filter(x => x !== s).map(x => +x.layer).filter(Number.isFinite); if (lay.length) s.layer = Math.max(...lay) + 1;
      const own2 = zip.file('gwarp-sprite.json'); if (own2) try { const j = JSON.parse(await own2.async('text')); if (Array.isArray(j.animations)) s.gwAnimations = j.animations; (j.frames || []).forEach((f, q) => { if (f && s.costumes[q]) s.costumes[q].gwAnimFrame = f; }); } catch {}
      E().activeSpriteIndex = i; try { window.renderSpritesGrid?.(); window.updatePropertyInputs?.(); by('spritesGrid')?.dispatchEvent(new Event('click', { bubbles: true })); window.GW?.showSpriteScripts?.(i); window.GW?.refreshStage?.(); } catch {}
      toast(`Added ${s.name}.` + (r.unsupported.length ? ` Not supported yet: ${r.unsupported.slice(0, 3).join(', ')}.` : '')); return s;
    } catch (e) { console.warn('[sprite3 open]', e); toast('That sprite could not be added: ' + (e.message || e)); return null; }
  }
  window.GW_DETAILS = { places, close, fontFamily, addFont: register, fillFonts, saveSprite, addSprite, fonts: FONTS };
})();
