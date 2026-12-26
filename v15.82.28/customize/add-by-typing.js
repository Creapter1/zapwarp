/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea B): "Add a block by typing" (idea from TurboWarp, ZapWarp's own code). Ctrl+Space over
   the code area opens ZapWarp's block search right where the mouse is (the same search as right-click on the code area):
   type a name, press Enter, and the block is added there. */
window.GW_CUSTOMIZE?.define('add-by-typing', {
  on(k) {
    let px = -1, py = -1;
    k.on(document, 'pointermove', e => { px = e.clientX; py = e.clientY; }, { passive: true });
    k.on(document, 'keydown', e => {
      if (!e.ctrlKey || e.altKey || e.shiftKey || e.metaKey || e.code !== 'Space' || e.repeat) return;
      if (e.target?.closest?.('input,textarea,select,[contenteditable="true"]') || document.querySelector('.gw8-dlg-ov')) return;
      const ws = document.getElementById('workspace'), M = window.GW_WS_MENU; if (!ws || !M?.open || ws.offsetParent === null) return;
      const r = ws.getBoundingClientRect(), inside = px >= r.left && px <= r.right && py >= r.top && py <= r.bottom;
      e.preventDefault(); e.stopPropagation();
      M.open({ clientX: inside ? px : r.left + r.width / 2, clientY: inside ? py : r.top + Math.min(160, r.height / 3) });
    }, true);
  }
});
