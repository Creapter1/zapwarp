/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea B): "Running script glow" (idea from TurboWarp, RemixWarp and PenguinMod, ZapWarp's own
   code). While a script runs (also a clone's run of it), it glows yellow in the code area, like in Scratch. Checked about six
   times a second. Only a class on the script's own box is changed: nothing inside the script, so the project file and the
   "the code changed" check never see it. */
window.GW_CUSTOMIZE?.define('run-glow', {
  css: `html.zwc-run-glow #workspaceCanvas > .block-stack.zwc-running{filter:drop-shadow(0 0 2px #ffd400) drop-shadow(0 0 5px rgba(255,212,0,.65))}`,
  on(k) {
    const lit = new Set();
    const elOf = t => { for (const b of [t.__gw4950, Array.isArray(t.blocks) ? t.blocks[0] : null, t.__gwLast, t.callStack?.[0]?.cur]) if (b && b.nodeType === 1) return b; return null; };
    const stackOf = t => { if (t.__zwcSt && t.__zwcSt.isConnected) return t.__zwcSt; const b = elOf(t);
      const st = b && (b.matches('#workspaceCanvas > .block-stack') ? b : b.closest('#workspaceCanvas > .block-stack')); if (st) t.__zwcSt = st; return st; };
    const tick = () => {
      const E = window.Engine, now = new Set();
      if (E && E.isRunning) for (const t of E.threads || []) { if (t && !t.finished) { const st = stackOf(t); if (st) now.add(st); } }
      for (const st of lit) if (!now.has(st)) { st.classList.remove('zwc-running'); lit.delete(st); }
      for (const st of now) if (!lit.has(st)) { st.classList.add('zwc-running'); lit.add(st); }
    };
    tick.gwRunCritical = true;   // ZapWarp slows most page helpers to once in 5 s while a project runs (gw-run-throttle.js); this one is tiny and must keep up
    k.every(tick, 160);
    k.undo(() => { for (const st of lit) st.classList.remove('zwc-running'); lit.clear(); });
  }
});
