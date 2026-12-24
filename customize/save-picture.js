/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner): Customization - "Save a script as a picture" (like TurboWarp's "Save blocks as image" addon, ZapWarp's own
   code). Right-click a block in the code area → "Save as picture": the whole script is saved as a PNG with a see-through
   background. It only reads the blocks; nothing in the project changes. */
window.GW_CUSTOMIZE?.define('save-picture', {
  on(k) {
    let target = null;
    k.on(document, 'contextmenu', e => { const st = e.target.closest?.('#workspaceCanvas .block-stack'); if (st) target = st; }, true);
    const add = (n = 0) => {
      const m = document.getElementById('blockContextMenu');
      if (!m) { if (n < 60) k.later(() => add(n + 1), 300); return; }
      const b = k.h('button', { id: 'zwcCtxPicture', type: 'button' }, k.icon('fa-image', 'text-sky-400'), ' Save as picture');
      b.addEventListener('click', () => { const st = target; m.style.display = 'none'; if (st && st.isConnected) picture(st).catch(e => { console.warn('[save picture]', e); k.toast('The picture could not be made.'); }); });
      k.add(b, m);
    };
    add();

    // the picture: a copy of the script with every style written on it, drawn through an SVG into a canvas
    const INH = /^(color|font|line-height|letter-spacing|word-spacing|text-|white-space|visibility|direction|-webkit-text|tab-size|caret-color|list-style|quotes)/;
    const SKIP = /^(transition|animation|will-change|cursor|pointer-events|user-select|-webkit-user|touch-action|outline|scroll|overscroll|content-visibility|view-transition)/;
    let frame = null, base = {};
    const defaults = tag => {   // the browser's own style for a tag, with no page style sheet
      if (base[tag]) return base[tag];
      if (!frame) { frame = document.createElement('iframe'); frame.setAttribute('aria-hidden', 'true'); frame.style.cssText = 'position:fixed;left:-9999px;top:0;width:10px;height:10px;border:0;visibility:hidden'; document.body.appendChild(frame); }
      const d = frame.contentDocument, el = d.createElement(tag); d.body.appendChild(el);
      const cs = frame.contentWindow.getComputedStyle(el), o = {}; for (let i = 0; i < cs.length; i++) o[cs[i]] = cs.getPropertyValue(cs[i]);
      el.remove(); return (base[tag] = o);
    };
    const PLACE = /^(inset|left$|top$|right$|bottom$|margin|translate|transform$|scale|rotate|zoom|opacity|z-index)/;   // the script itself is placed again in the picture
    const styleText = (cs, def, all) => { let t = ''; for (let i = 0; i < cs.length; i++) { const p = cs[i]; if (SKIP.test(p) || p === 'content' || (all && PLACE.test(p))) continue; const v = cs.getPropertyValue(p); if (all || INH.test(p) || v !== def[p]) t += p + ':' + v + ';'; } return t; };
    let fa = false;
    function copyStyles(src, dst, root) {
      const cs = getComputedStyle(src), kids = [...dst.children];
      if (/Font Awesome/i.test(cs.fontFamily)) fa = true;
      dst.setAttribute('style', styleText(cs, defaults(src.tagName.toLowerCase()), root));
      dst.removeAttribute('class'); dst.removeAttribute('id');
      if (src.tagName === 'INPUT') dst.setAttribute('value', src.value);
      if (src.tagName === 'TEXTAREA') dst.textContent = src.value;
      if (src.tagName === 'SELECT') [...dst.options].forEach((o, i) => { if (i === src.selectedIndex) o.setAttribute('selected', ''); else o.removeAttribute('selected'); });
      for (const which of ['::before', '::after']) {   // pseudo elements become real spans
        const ps = getComputedStyle(src, which), c = ps.getPropertyValue('content'); if (!c || c === 'none' || c === 'normal') continue;
        if (/Font Awesome/i.test(ps.fontFamily)) fa = true;
        const sp = document.createElement('span'); sp.setAttribute('style', styleText(ps, defaults('span'), false));
        let txt = ''; if (/^".*"$/s.test(c)) { try { txt = JSON.parse(c); } catch { txt = c.slice(1, -1); } } sp.textContent = txt;
        which === '::before' ? dst.insertBefore(sp, dst.firstChild) : dst.appendChild(sp);
      }
      [...src.children].forEach((c, i) => { if (kids[i]) copyStyles(c, kids[i], false); });
    }
    const fontCss = async () => {   // Font Awesome inside the picture (icons in blocks)
      try { const r = await fetch('lib/fontawesome/webfonts/fa-solid-900.woff2'); if (!r.ok) return ''; const buf = new Uint8Array(await r.arrayBuffer()); let s = ''; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
        return `@font-face{font-family:"Font Awesome 6 Free";font-weight:900;src:url(data:font/woff2;base64,${btoa(s)}) format("woff2")}`; } catch { return ''; }
    };
    async function picture(st) {
      const Z = (window.GW_WSZOOM && window.GW_WSZOOM()) || 1, sr = st.getBoundingClientRect();
      let x0 = sr.left, y0 = sr.top, x1 = sr.right, y1 = sr.bottom;
      st.querySelectorAll('*').forEach(el => { const r = el.getBoundingClientRect(); if (!r.width || !r.height) return; x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom); });
      const pad = 16, w = Math.ceil((x1 - x0) / Z) + pad * 2, h = Math.ceil((y1 - y0) / Z) + pad * 2;
      const copy = st.cloneNode(true); fa = false;
      try { copyStyles(st, copy, true); } finally { frame?.remove(); frame = null; base = {}; }
      Object.assign(copy.style, { position: 'absolute', left: ((sr.left - x0) / Z + pad) + 'px', top: ((sr.top - y0) / Z + pad) + 'px', margin: '0', transform: 'none', opacity: '1', zIndex: '0' });
      const box = document.createElement('div'); box.setAttribute('style', `position:relative;width:${w}px;height:${h}px`);
      if (fa) { const f = await fontCss(); if (f) { const s = document.createElement('style'); s.textContent = f; box.appendChild(s); } }
      box.appendChild(copy);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><foreignObject x="0" y="0" width="${w}" height="${h}">${new XMLSerializer().serializeToString(box)}</foreignObject></svg>`;
      const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);   // a data: picture keeps the canvas exportable (a blob: one does not)
      {
        const img = new Image(); await new Promise((ok, no) => { img.onload = ok; img.onerror = () => no(new Error('svg')); img.src = url; });
        const S = 2, cv = document.createElement('canvas'); cv.width = w * S; cv.height = h * S;
        const ctx = cv.getContext('2d'); ctx.scale(S, S); ctx.drawImage(img, 0, 0);
        const blob = await new Promise(r => cv.toBlob(r, 'image/png')); if (!blob) throw new Error('png');
        const who = window.Engine?.sprites?.[window.Engine?.activeSpriteIndex]?.name || 'script', name = `${who} script.png`.replace(/[\\/:*?"<>|]+/g, '_');
        if (window.GW_DOWNLOAD) window.GW_DOWNLOAD(blob, name); else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1500); }
        k.toast('Saved “' + name + '”');
      }
    }
  }
});
