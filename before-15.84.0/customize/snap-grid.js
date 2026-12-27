/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner): Customization - "Snap scripts to grid" (like TurboWarp's "Snap scripts to grid" addon, ZapWarp's own code).
   Only a script you drop on its own in the code area is moved, to the nearest 20 px; scripts that are loaded or tidied are left alone. */
window.GW_CUSTOMIZE?.define('snap-grid', {
  on(k) {
    const G = 20, ws = () => document.getElementById('workspaceCanvas');
    const snap = s => { if (!s.isConnected || s.parentElement !== ws() || s.dataset.dragging) return;
      const x = parseFloat(s.style.left), y = parseFloat(s.style.top); if (!isFinite(x) || !isFinite(y)) return;
      const nx = Math.max(0, Math.round(x / G) * G), ny = Math.max(0, Math.round(y / G) * G);
      if (nx !== x) s.style.left = nx + 'px'; if (ny !== y) s.style.top = ny + 'px'; };
    k.on(window, 'pointerup', () => {   // runs before ZapWarp drops the script; the snap waits until it has
      const w = ws(), s = w && w.querySelector(':scope > .block-stack[data-dragging]'); if (!s) return;
      k.later(() => snap(s), 0); k.later(() => snap(s), 320);   // and again after ZapWarp has pushed close scripts apart
    }, true);
  }
});
