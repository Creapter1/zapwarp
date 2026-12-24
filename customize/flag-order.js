/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea C): "Green flag order" (idea from MistWarp and RemixWarp, ZapWarp's own code). When a
   project has two or more "when green flag clicked" scripts, a small number on each shows the order they start in: the front
   sprite's scripts first, the Stage last, and one sprite's scripts in the order they are in the code area. That is the order
   ZapWarp starts them (v15.70.3, measured against Scratch). The number is written on the script's own box (never inside it),
   so it is not saved with the project. */
window.GW_CUSTOMIZE?.define('flag-order', {
  css: `html.zwc-flag-order #workspaceCanvas > .block-stack[data-zwc-order]::before{content:attr(data-zwc-order);position:absolute;left:-11px;top:-11px;z-index:4;min-width:22px;height:22px;padding:0 6px;box-sizing:border-box;border-radius:11px;background:#16a34a;color:#fff;border:2px solid #fff;font:800 11px/18px system-ui,sans-serif;text-align:center;box-shadow:0 2px 5px rgba(0,0,0,.4);pointer-events:none}`,
  on(k) {
    const paint = () => {
      const ws = document.getElementById('workspaceCanvas'), E = window.Engine, G = window.GW; if (!ws || !E || document.hidden) return;
      const flags = []; for (const st of ws.children) if (st.classList.contains('block-stack') && st.firstElementChild?.dataset?.type === 'when_flag') flags.push(st);
      const order = G?.drawOrder ? G.drawOrder() : E.sprites, rank = new Map(); order.forEach((s, i) => rank.set(s, order.length - i));
      const rk = st => { const s = E.sprites[G?.stackOwner ? G.stackOwner(st) : 0]; return !s || s.isStage || s.stageProxy || !rank.has(s) ? 1e9 : rank.get(s); };
      const num = new Map(); if (flags.length > 1) flags.map((st, i) => [st, rk(st), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).forEach(([st], i) => num.set(st, String(i + 1)));
      for (const st of ws.querySelectorAll(':scope > .block-stack[data-zwc-order]')) if (!num.has(st)) st.removeAttribute('data-zwc-order');
      for (const [st, n] of num) if (st.getAttribute('data-zwc-order') !== n) st.setAttribute('data-zwc-order', n);
    };
    paint(); k.every(paint, 700);
    k.undo(() => document.querySelectorAll('#workspaceCanvas > .block-stack[data-zwc-order]').forEach(st => st.removeAttribute('data-zwc-order')));
  }
});
