/* ZapWarp phone support, part 2 (24 Dec 2026, owner: "a tiny online phone support, like Scratch").
   phone.html shows the real app at 1920 x 1080 inside a frame. This file runs inside that frame only and turns fingers into
   what the app already understands (pointer and mouse):
     one finger, slide      = scroll (the browser does it)
     tap                    = click
     hold, then move        = pick up a block (or anything else that can be dragged)
     hold, then let go      = right-click menu
     two fingers            = move and zoom the whole app (phone.html does it)
     stage, paint, piano... = the finger draws or plays at once
   On a computer nothing here runs.
   ZapWarp was created by Creapter: https://github.com/Creapter1/zapwarp. Copyright (c) 2026 Creapter. MIT License: keep this notice. */
(() => {
  let P = null; try { P = window.parent !== window && window.parent.GW_PHONE; } catch (_) {}
  if (!P) return;
  const HOLD = 260, MENU = 550, SLOP = 8;
  const DIRECT = 'canvas,#gwVectorCanvasV15,#gw18Svg,#gwInstKeyboard,#sp3Kb,#sp3Ruler,#sp3Vel,#gwsiDir svg';
  const TEXT = 'input:not([type=button]):not([type=checkbox]):not([type=radio]):not([type=submit]):not([type=image]):not([type=file]),textarea,[contenteditable=true]';
  const css = document.createElement('style');
  css.textContent = 'html{-webkit-text-size-adjust:100%}*{-webkit-touch-callout:none;touch-action:pan-x pan-y}:not(input):not(textarea):not([contenteditable=true]){-webkit-user-select:none;user-select:none}'
    + DIRECT.split(',').join(',') + '{touch-action:none!important}#workspace canvas{touch-action:pan-x pan-y!important}.gwph-held{filter:brightness(1.25) drop-shadow(0 0 6px #fff)!important}';
  css.textContent += ':is(#x#x#x#x,.gwph-up){transform:none!important;contain:none!important;filter:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;will-change:auto!important;perspective:none!important;container-type:normal!important;overflow:visible!important;z-index:2147483600!important}:is(#x#x#x#x,.gwph-full){position:fixed!important;inset:0!important;z-index:2147482000!important;margin:0!important}.scratch-block,.scratch-block *,.gw7-cos-item canvas{touch-action:pan-x pan-y!important}'; // 28 Dec 2026: a slide that starts on a block scrolls too
  (document.head || document.documentElement).appendChild(css);

  let S = null, cap = null; // S = the finger now on the screen; cap = the element that asked for the pointer
  const sp = Element.prototype.setPointerCapture, rp = Element.prototype.releasePointerCapture;
  Element.prototype.setPointerCapture = function (id) { if (S && S.mode === 'drag' && id === S.id) { cap = this; return; } return sp.call(this, id); };
  Element.prototype.releasePointerCapture = function (id) { if (S && S.mode === 'drag' && id === S.id) { if (cap === this) cap = null; return; } return rp.call(this, id); };

  const at = (x, y) => document.elementFromPoint(x, y) || document.body;
  function pointer(type, el, x, y) {
    const e = new PointerEvent(type, { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, screenX: x, screenY: y, pointerId: S.id, pointerType: 'touch', isPrimary: true, button: type === 'pointermove' ? -1 : 0, buttons: type === 'pointerup' || type === 'pointercancel' ? 0 : 1 });
    e.gwPhone = true; return el.dispatchEvent(e);
  }
  function mouse(type, el, x, y, extra) { return el.dispatchEvent(new MouseEvent(type, Object.assign({ bubbles: true, cancelable: true, composed: true, view: window, clientX: x, clientY: y, screenX: x, screenY: y, button: 0, buttons: type === 'mousedown' || (S && S.down && type === 'mousemove') ? 1 : 0, detail: 1 }, extra))); }
  // what a hold may pick up: blocks first, then anything the app shows with a "grab" or "move" cursor
  function grabbable(t) {
    const b = t.closest('.scratch-block,.gw7-chip,.gw38-bar,[data-var-monitor],#costumesSidebar .gw7-cos-item'); if (b) return b;
    const card = t.closest('#spritesGrid > *'); if (card) return card;
    if (t.closest('#workspace') || t.matches(TEXT)) return null;
    for (let e = t, i = 0; e && i < 4; e = e.parentElement, i++) if (/^(grab|move|all-scroll)$/.test(getComputedStyle(e).cursor)) return e;
    return null;
  }
  function kind(t) {
    if (t.closest('input[type=range],input[type=color]')) return 'native';
    if (t.closest(DIRECT) && !t.closest('#workspace,.gw7-cos-item')) return 'direct'; // a costume's little picture is no drawing area: hold = its menu
    if (!t.closest('#workspace') && /-resize$|^crosshair$/.test(getComputedStyle(t).cursor)) return 'direct';
    if (t.closest(TEXT) && (t === document.activeElement || !t.closest('.scratch-block'))) return 'native';
    return 'wait';
  }
  const clearHold = () => { if (S) { clearTimeout(S.timer); S.held && S.held.classList.remove('gwph-held'); S.held = null; } };
  function lock(on) { if (!on) { (lock.l || []).forEach(q => { q.style.overflow = q.__gwo; }); lock.l = null; return; } if (lock.l) return; lock.l = []; for (let e = S.t; e && e !== document.body; e = e.parentElement) if (/auto|scroll/.test(getComputedStyle(e).overflow)) { e.__gwo = e.style.overflow; e.style.overflow = 'hidden'; lock.l.push(e); } }
  const stop = e => e.stopImmediatePropagation();

  addEventListener('pointerdown', e => {
    if (!e.isTrusted || e.pointerType === 'mouse') return;
    if (!e.isPrimary) { stop(e); return; }
    const t = e.target.nodeType === 1 ? e.target : document.body;
    S = { id: e.pointerId, t, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, at: performance.now(), mode: kind(t) }; cap = null;
    if (S.mode !== 'wait') return;
    stop(e);
    const g = grabbable(t); if (!g) return;
    const me = S; S.timer = setTimeout(() => { if (S !== me || S.mode !== 'wait') return; S.mode = 'hold'; S.grab = g; S.held = g; g.classList.add('gwph-held'); try { navigator.vibrate && navigator.vibrate(12); } catch (_) {} }, HOLD);
  }, true);
  ['pointermove', 'pointerup', 'pointercancel'].forEach(type => addEventListener(type, e => {
    if (!e.isTrusted || e.pointerType === 'mouse') return;
    if (!S || e.pointerId !== S.id) { stop(e); return; }
    if (S.mode === 'direct' || S.mode === 'native') return;
    if (type === 'pointerup' && S.mode === 'wait' && !S.long) { pointer('pointerdown', S.t.isConnected ? S.t : at(S.x, S.y), S.x, S.y); return; } // a tap: now the app hears the press, then the release
    if (type === 'pointercancel' && S.mode === 'wait') { S.mode = 'pan'; clearHold(); }
    stop(e);
  }, true));

  const two = e => { const a = P.toScreen(e.touches[0].clientX, e.touches[0].clientY), b = P.toScreen(e.touches[1].clientX, e.touches[1].clientY); const p = e.touches[0], q = e.touches[1]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, sx: (p.screenX + q.screenX) / 2, sy: (p.screenY + q.screenY) / 2, d: Math.hypot(p.screenX - q.screenX, p.screenY - q.screenY) }; };
  addEventListener('touchstart', e => {
    if (!S) return;
    if (e.touches.length > 1) {
      if (S.mode === 'drag') { e.preventDefault(); return; }
      if (S.mode === 'direct') { const q = e.changedTouches[0], c = P.toScreen(q.clientX, q.clientY); if (P.onKey(c.x, c.y)) return; } // one finger on the stage, the other on a key of phone.html (that page hears it itself)
      if (S.mode === 'direct') { pointer('pointerup', S.t, S.lx, S.ly); mouse('mouseup', S.t, S.lx, S.ly); }
      clearHold(); if (S.mode === 'pan') lock(true); S.mode = 'multi'; if (e.cancelable) e.preventDefault();
      if (e.touches.length === 2) P.pinchStart(two(e)); return;
    }
    { const c = e.touches[0]; S.t0 = c.identifier; S.s0 = P.toScreen(c.clientX, c.clientY); S.sx = c.screenX; S.sy = c.screenY; } // where the finger started, for a drag while the app slides
    if (S.mode === 'direct') { if (e.cancelable) e.preventDefault(); mouse('mousemove', S.t, S.x, S.y); S.down = true; mouse('mousedown', S.t, S.x, S.y); }
  }, { capture: true, passive: false });
  addEventListener('touchmove', e => {
    if (!S) return;
    if (S.mode === 'multi') { if (e.cancelable) e.preventDefault(); if (e.touches.length >= 2) P.pinchMove(two(e)); return; }
    const c = [...e.touches].find(q => q.identifier === (S.tid ?? e.touches[0].identifier)); if (!c) return; S.tid = c.identifier;
    const x = c.clientX, y = c.clientY, far = Math.hypot(x - S.x, y - S.y);
    if (S.mode === 'direct') { if (e.cancelable) e.preventDefault(); S.lx = x; S.ly = y; mouse('mousemove', S.t, x, y); return; }
    if (S.mode === 'wait') { if (far > SLOP) { S.mode = 'pan'; clearHold(); } return; }
    if (S.mode === 'hold' || S.mode === 'drag') {
      if (e.cancelable) e.preventDefault();
      if (S.mode === 'hold') { if (far < SLOP) return; startDrag(); }
      S.screen = { x: S.s0.x + c.screenX - S.sx, y: S.s0.y + c.screenY - S.sy }; const p = P.fromScreen(S.screen.x, S.screen.y); dragTo(p.x, p.y);
    }
  }, { capture: true, passive: false });
  function startDrag() {
    const g = S.grab; clearHold(); S.mode = 'drag';
    let t = S.t; if (!t.isConnected) t = g; if (t.closest('input,select,textarea,button') && g.contains(t)) t = g; // a hold on a box inside a block takes the block
    S.moved = true; S.fromPalette = !!g.closest('#paletteContainer'); S.block = g.matches('.scratch-block,.gw7-chip');
    const ok = pointer('pointerdown', t, S.x, S.y); if (ok) { S.mouse = true; S.down = true; mouse('mousedown', t, S.x, S.y); }
    if (S.fromPalette && S.block) { const q = g.getBoundingClientRect(); S.ox = S.x - q.left; S.oy = S.y - q.top; S.ghost = g.cloneNode(true); S.ghost.classList.add('gwph-ghost'); S.ghost.style.cssText += ';position:fixed;z-index:2147483000;pointer-events:none;margin:0;width:' + q.width + 'px'; document.body.appendChild(S.ghost); } // the block list covers most of a phone: show the block on top of it
    P.dragging(true, S.block); S.auto = setInterval(() => { const d = P.edge(S.screen); if (!d) return; const p = P.fromScreen(S.screen.x, S.screen.y); dragTo(p.x, p.y); }, 30);
  }
  function dragTo(x, y) {
    S.lx = x; S.ly = y; const el = cap && cap.isConnected ? cap : at(x, y);
    pointer('pointermove', el, x, y); if (S.mouse) mouse('mousemove', el, x, y);
    if (S.ghost) { const q = document.getElementById('paletteContainer').getBoundingClientRect(); S.ghost.style.left = x - S.ox + 'px'; S.ghost.style.top = y - S.oy + 'px'; S.ghost.style.visibility = x < q.right + S.ox ? 'visible' : 'hidden'; }
    if (S.block) P.overPack(S.screen);
  }
  function endDrag() {
    clearInterval(S.auto); S.ghost && S.ghost.remove(); let x = S.lx, y = S.ly;
    if (S.block && S.screen && P.overPack(S.screen)) { // into the backpack: a copy goes in, the script goes back where it was
      const st = document.querySelector('#workspaceCanvas > .block-stack[data-dragging="true"]');
      if (st) P.pack(packOf(st));
      if (S.fromPalette) { const r = document.getElementById('paletteContainer').getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; } else { x = S.x; y = S.y; }
      dragTo(x, y);
    }
    const el = cap && cap.isConnected ? cap : at(x, y);
    pointer('pointerup', el, x, y); if (S.mouse) { S.down = false; mouse('mouseup', el, x, y); }
    P.dragging(false); cap = null;
  }
  function menuAt(t, x, y) {
    const took = !mouse('contextmenu', t, x, y, { button: 2, buttons: 0 });
    if (took) setTimeout(() => { for (let e = at(x + 12, y + 12); e && e !== document.body; e = e.parentElement) if (getComputedStyle(e).position === 'fixed') { const r = e.getBoundingClientRect(); if (r.width < 900) P.reveal(r.left, r.top, r.width, r.height); return; } }, 80);
    return took;
  }
  addEventListener('touchend', e => {
    if (!S) return;
    const m = S.mode, none = !e.touches.length;
    if (m === 'direct' && !none && [...e.touches].some(q => q.identifier === (S.tid ?? S.t0))) return; // the finger on the stage is still down
    if (m === 'multi') { if (e.cancelable) e.preventDefault(); if (e.touches.length < 2) { P.pinchEnd(); lock(false); } if (none) S = null; return; }
    if (!none && m !== 'direct') return;
    const held = performance.now() - S.at;
    if (m === 'drag') { if (e.cancelable) e.preventDefault(); endDrag(); }
    else if (m === 'hold') { if (e.cancelable) e.preventDefault(); const t = S.t.isConnected ? S.t : S.grab; clearHold(); menuAt(t.closest('input,select') ? S.grab : t, S.x, S.y); }
    else if (m === 'direct') { if (e.cancelable) e.preventDefault(); S.down = false; mouse('mouseup', S.t, S.lx, S.ly); if (Math.hypot(S.lx - S.x, S.ly - S.y) < SLOP) mouse('click', S.t, S.lx, S.ly); }
    else if (m === 'wait' && held > MENU && menuAt(S.t, S.x, S.y)) { if (e.cancelable) e.preventDefault(); }
    clearHold(); S = null; setTimeout(showWindow, 350); setTimeout(showWindow, 1100);
  }, { capture: true, passive: false });
  addEventListener('touchcancel', () => { if (!S) return; if (S.mode === 'multi') { P.pinchEnd(); lock(false); } if (S.mode === 'drag') endDrag(); clearHold(); S = null; }, true);
  // the browser's own long-press menu and picture dragging would take the finger away
  addEventListener('contextmenu', e => { if (!e.isTrusted) return; stop(e); if (!e.target.closest(TEXT) || e.target.closest('.scratch-block')) e.preventDefault(); }, true);
  addEventListener('dragstart', e => { e.preventDefault(); }, true);

  // a window that opens in the middle of the app may be off the small screen: slide to it once
  let lastWin = null;
  function showWindow() {
    if (S) return; let e = at(960, 540), box = null, fixed = false;
    for (; e && e !== document.body; e = e.parentElement) { const r = e.getBoundingClientRect(); if (r.width < 1700 && r.width > 120) box = e; const c = getComputedStyle(e); if (c.position === 'fixed' || (c.position === 'absolute' && +c.zIndex > 900)) { fixed = true; break; } }
    if (!fixed || !box || box.closest('#workspace,#stageCanvas,#blockContextMenu')) { lastWin = null; return; }
    if (box === lastWin) return; lastWin = box; const r = box.getBoundingClientRect(); P.show(r.left, r.top, r.width, r.height);
  }

  /* ---- backpack ---- */
  function words(n) { let t = ''; n.childNodes.forEach(c => { if (c.nodeType === 3) t += c.textContent; else if (c.nodeType === 1 && !c.matches('.block-c-body,.block-c-else')) t += c.matches('input') ? ' ' + c.value + ' ' : c.matches('select') ? ' ' + (c.selectedOptions[0]?.textContent || '') + ' ' : words(c); }); return t.replace(/\s+/g, ' '); }
  // 28 Dec 2026: kept the same way as Ctrl+C, so missing variables and lists are made again where you paste
  function packOf(st) {
    const b = st.querySelector(':scope > .scratch-block'), pk = b && window.GW_CLIP?.take(b); if (!pk) return null;
    const q = document.querySelector('#paletteContainer .scratch-block[data-type="' + CSS.escape(b.dataset.type || '') + '"]') || b, c = getComputedStyle(q);
    return { pk, name: words(b).trim(), n: st.querySelectorAll('.scratch-block').length, color: c.getPropertyValue('--block-color') || c.backgroundColor };
  }
  let other = null; // a second finger, while the first one holds a key of phone.html
  // full screen: a frame in full screen would hide the on-screen keys, so phone.html makes the room and this only looks like it (28 Dec 2026)
  let full = null; const setFull = el => { if (full === el) return; document.querySelectorAll('.gwph-up').forEach(q => q.classList.remove('gwph-up')); full && full.classList.remove('gwph-full'); full = el; if (el) { el.classList.add('gwph-full'); for (let q = el.parentElement; q && q !== document.body; q = q.parentElement) q.classList.add('gwph-up'); } P.full(!!el); document.dispatchEvent(new Event('fullscreenchange', { bubbles: true })); setTimeout(() => dispatchEvent(new Event('resize')), 60); };
  for (const n of ['fullscreenElement', 'webkitFullscreenElement']) Object.defineProperty(document, n, { configurable: true, get: () => full });
  Element.prototype.requestFullscreen = Element.prototype.webkitRequestFullscreen = function () { setFull(this); return Promise.resolve(); };
  document.exitFullscreen = document.webkitExitFullscreen = () => { setFull(null); return Promise.resolve(); };
  P.app = {
    leaveFull() { setFull(null); },
    finger(type, x, y, id) {
      if (type === 'down') { const t = at(x, y); if (!t.closest('#gwStageDock')) return; other = { id, t, x, y }; }
      if (!other || other.id !== id) return; const q = S; S = { id: id + 1000, down: type === 'move' }; const t = other.t.isConnected ? other.t : at(x, y);
      if (type === 'down') { pointer('pointerdown', t, x, y); mouse('mousemove', t, x, y); mouse('mousedown', t, x, y); }
      else if (type === 'move') { pointer('pointermove', t, x, y); mouse('mousemove', t, x, y); }
      else { pointer('pointerup', t, x, y); mouse('mouseup', t, x, y); if (Math.hypot(x - other.x, y - other.y) < SLOP) mouse('click', t, x, y); other = null; }
      S = q;
    },
    put(it, x, y) {
      const free = () => { const z = window.GW_WSZOOM ? window.GW_WSZOOM() : 1; for (let i = 0; i < 40; i++) { const hit = [...document.querySelectorAll('#workspaceCanvas > .block-stack')].map(q => q.getBoundingClientRect()).find(r => r.width && x < r.right + 10 && x + 200 * z > r.left && y < r.bottom + 10 && y + (it.n * 34 + 20) * z > r.top); if (!hit) break; y = hit.bottom + 70 * z; } };
      free(); const st = window.GW_CLIP?.build(it.pk, x, y); if (st) { const r = st.getBoundingClientRect(); P.reveal(r.left, r.top, Math.min(r.width, 300), Math.min(r.height, 200)); }
    },
    run(word) { const b = [...document.querySelectorAll('.g-wrapper-header button')].find(q => q.textContent.trim() === word || (word === 'Start' ? /fa-flag|fa-play/ : /fa-stop/).test(q.innerHTML)); b && b.click(); },
    codeTab() { const b = [...document.querySelectorAll('.gw-main-tab')].find(q => /code/i.test(q.textContent + q.id)); if (b && !b.classList.contains('active')) b.click(); },
    rect(id) { const e = document.getElementById(id); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; },
    key(type, code, key) { (document.activeElement && !document.activeElement.matches(TEXT) ? document.activeElement : document.body).dispatchEvent(new KeyboardEvent(type, { bubbles: true, cancelable: true, composed: true, code, key })); }
  };
  addEventListener('load', () => P.ready && P.ready());
})();
