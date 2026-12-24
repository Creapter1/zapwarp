/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner): Customization - "Arrow keys change numbers" (like TurboWarp's "Arrow key incrementation in editor" addon,
   ZapWarp's own code). In a number box of a block in the code area: Up / Down = +1 / -1, Shift = 10, Alt = 0.1. */
window.GW_CUSTOMIZE?.define('arrow-numbers', {
  on(k) {
    const NUM = /^-?(\d+\.?\d*|\.\d+)$/;
    k.on(document, 'keydown', e => {
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      const t = e.target; if (!t || t.tagName !== 'INPUT' || !t.classList.contains('block-input') || !t.closest('#workspaceCanvas')) return;
      const v = t.value.trim(); if (!NUM.test(v)) return;
      const step = e.shiftKey ? 10 : e.altKey ? 0.1 : 1, dec = Math.max((v.split('.')[1] || '').length, e.altKey ? 1 : 0);
      const n = Number(v) + (e.key === 'ArrowUp' ? step : -step), out = (Object.is(Number(n.toFixed(dec)), -0) ? 0 : n).toFixed(dec);
      e.preventDefault(); e.stopPropagation();
      t.value = out; t.dispatchEvent(new Event('input', { bubbles: true })); t.dispatchEvent(new Event('change', { bubbles: true }));
    }, true);
  }
});
