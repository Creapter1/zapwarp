/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea B): "Code minimap" (idea from RemixWarp and TurboWarp Plus Editor, ZapWarp's own code).
   A small map in the top-right corner of the code area shows this sprite's scripts and the part you are looking at. Click or
   drag on it to go there. It only reads the code area; it is redrawn when you scroll or the scripts change. */
window.GW_CUSTOMIZE?.define('minimap', {
  css: `#zwcMinimap{position:absolute;top:10px;right:14px;z-index:5;width:168px;height:118px;border-radius:9px;border:1px solid rgba(167,139,250,.45);background:rgba(10,10,22,.78);box-shadow:0 6px 18px rgba(0,0,0,.35);cursor:pointer;touch-action:none}
#zwcMinimap canvas{display:block;width:100%;height:100%;border-radius:9px}
#gwWorkbenchCodeRegion:has(#zwcMinimap) .gwAP-count{right:190px} /* 28 Dec 2026: the block counter stands beside the map */
html.zwc-light #zwcMinimap{background:rgba(255,255,255,.88);border-color:#d8d2ff;box-shadow:0 6px 18px rgba(44,35,96,.15)}`,
  on(k) {
    const region = document.getElementById('gwWorkbenchCodeRegion'), ws = document.getElementById('workspace'), cv = document.getElementById('workspaceCanvas');
    if (!region || !ws || !cv) return;
    const W = 168, H = 118, dpr = Math.min(2, window.devicePixelRatio || 1);
    const c = k.h('canvas', { width: String(W * dpr), height: String(H * dpr), 'aria-hidden': 'true' });
    const box = k.add(k.h('div', { id: 'zwcMinimap', title: 'Code map: click or drag to move around', role: 'img', 'aria-label': 'Map of this sprite’s scripts' }, c), region);
    const g = c.getContext('2d'); g.scale(dpr, dpr);
    const colour = new WeakMap(); let rects = [], sig = '', map = null, queued = false;
    const view = () => { const a = cv.getBoundingClientRect(), b = ws.getBoundingClientRect(), z = a.width / cv.offsetWidth || 1;
      return { z, a, b, x: (b.left - a.left) / z, y: (b.top - a.top) / z, w: ws.clientWidth / z, h: ws.clientHeight / z }; };
    const measure = () => { rects = [];
      for (const st of cv.children) { if (!st.classList.contains('block-stack') || st.offsetParent === null) continue; const f = st.firstElementChild;
        let col = colour.get(st); if (!col || col.f !== f) colour.set(st, col = { f, c: f ? getComputedStyle(f.querySelector(':scope > .block-c-header') || f).backgroundColor : '#888' });
        rects.push([parseFloat(st.style.left) || st.offsetLeft, parseFloat(st.style.top) || st.offsetTop, st.offsetWidth, st.offsetHeight, col.c]); } };
    const draw = () => { queued = false; if (box.offsetParent === null) return; const v = view();
      let x0 = v.x, y0 = v.y, x1 = v.x + v.w, y1 = v.y + v.h; for (const [x, y, w, h] of rects) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + w); y1 = Math.max(y1, y + h); }
      const pad = 40; x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
      const s = Math.min(W / (x1 - x0), H / (y1 - y0)), ox = (W - (x1 - x0) * s) / 2 - x0 * s, oy = (H - (y1 - y0) * s) / 2 - y0 * s; map = { s, ox, oy };
      g.clearRect(0, 0, W, H);
      for (const [x, y, w, h, col] of rects) { g.fillStyle = col; g.fillRect(ox + x * s, oy + y * s, Math.max(2, w * s), Math.max(2, h * s)); }
      g.strokeStyle = document.documentElement.classList.contains('zwc-light') ? '#6d4aff' : '#fde047'; g.lineWidth = 1.5;
      g.strokeRect(ox + v.x * s + .75, oy + v.y * s + .75, Math.max(4, v.w * s - 1.5), Math.max(4, v.h * s - 1.5)); };
    const soon = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
    const check = () => { if (box.offsetParent === null || document.hidden) return; let t = String(window.Engine?.activeSpriteIndex) + '|' + ws.clientWidth + 'x' + ws.clientHeight + '|' + cv.style.transform;
      for (const st of cv.children) if (st.classList.contains('block-stack') && st.style.display !== 'none') t += '|' + st.style.left + ',' + st.style.top + ',' + st.childElementCount + ',' + (st.offsetParent ? 1 : 0);
      if (t !== sig) { sig = t; measure(); soon(); } };
    const go = e => { if (!map) return; const r = c.getBoundingClientRect(), v = view(), px = ((e.clientX - r.left) - map.ox) / map.s, py = ((e.clientY - r.top) - map.oy) / map.s;
      ws.scrollTo({ left: ws.scrollLeft + v.a.left + px * v.z - (v.b.left + ws.clientWidth / 2), top: ws.scrollTop + v.a.top + py * v.z - (v.b.top + ws.clientHeight / 2) }); };
    let drag = false;
    k.on(box, 'pointerdown', e => { drag = true; box.setPointerCapture?.(e.pointerId); go(e); e.preventDefault(); });
    k.on(box, 'pointermove', e => { if (drag) go(e); });
    k.on(box, 'pointerup', () => { drag = false; }); k.on(box, 'pointercancel', () => { drag = false; });
    k.on(ws, 'scroll', soon, { passive: true }); k.on(window, 'resize', () => { sig = ''; check(); });
    check(); k.every(check, 400);
  }
});
