/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea C): "Frame step" (idea from MistWarp and RemixWarp, ZapWarp's own code). A Step button
   next to Pause: while the project is paused, each press runs exactly one frame of the scripts and pauses again, so you can see
   what happens frame by frame. Pause / Resume and Stop work as before. */
window.GW_CUSTOMIZE?.define('frame-step', {
  css: `#zwcStepBtn{color:#93c5fd;padding:0 10px}
#zwcStepBtn:disabled{opacity:.45;cursor:default}
html.zwc-light #zwcStepBtn{color:#1d4ed8}`,
  on(k) {
    const pause = document.getElementById('pauseBtn'); if (!pause) return;
    const btn = k.add(k.h('button', { type: 'button', class: 'ctrl-btn ctrl-step', id: 'zwcStepBtn', title: 'Step: one frame forward (while paused)', 'aria-label': 'Step one frame forward', disabled: '' }, k.icon('fa-forward-step')), pause.parentElement, pause.nextSibling);
    let step = null;
    const E = () => window.Engine;
    const sync = () => { const e = E(); btn.disabled = !(e && e.isRunning && e.isPaused) && !step; };
    const end = () => { if (step) { cancelAnimationFrame(step.raf); clearTimeout(step.dog); step = null; } };
    const watch = () => { const e = E(); if (!step) return;
      if (!e || !e.isRunning) return end();
      if ((e.__tickN || 0) > step.from) { e.isPaused = true; end(); sync(); return; }   // one frame ran: paused again
      step.raf = requestAnimationFrame(watch); };
    btn.addEventListener('click', () => { const e = E(); if (step || !e || !e.isRunning || !e.isPaused) return;
      step = { from: e.__tickN || 0, raf: 0, dog: setTimeout(() => { const x = E(); if (step && x && x.isRunning) x.isPaused = true; end(); sync(); }, 1000) };
      e.isPaused = false; step.raf = requestAnimationFrame(watch); sync(); });
    // Pause / Resume pressed during a step: it acts on the paused project the button shows
    k.on(pause, 'click', () => { if (step) { end(); const e = E(); if (e) e.isPaused = true; } }, true);
    sync.gwRunCritical = true; k.every(sync, 250); sync();   // tiny; not slowed while the project runs
    k.undo(end);
  }
});
