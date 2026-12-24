/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 19 Dec 2026 (owner: things that were removed must still be there, "at least keep it on customization"): Turbo Mode, Undo and
   Redo were in More → Tools until 7 Dec 2026. Since then Ctrl+Z, Ctrl+Y, the code area's right-click menu and Settings → Turbo mode
   do them. This option puts the three buttons back in More → Tools, under Clear workspace, where they were. They do the same as
   those: Turbo Mode presses the same Turbo switch as Settings, Undo and Redo are the code area's own. */
window.GW_CUSTOMIZE?.define('more-classic', {
  css: `html.zwc-more-classic .zwc-mc[disabled]{opacity:.45;cursor:default}`,
  on(k) {
    const G = () => window.GW8, by = id => document.getElementById(id);
    const mk = (id, ic, text, title, fn) => k.h('button', { type: 'button', class: 'extra-menu-action zwc-mc', id, title, role: 'menuitem',
      onclick: e => { e.stopPropagation(); if (!e.currentTarget.disabled) fn(); setTimeout(paint, 60); } }, k.icon(ic), k.h('span', { text }));
    const turbo = mk('zwcMcTurbo', 'fa-gauge-high', 'Turbo Mode', 'Turbo Mode runs scripts as fast as possible (Shift+click on the green flag does it too)', () => by('turboBtn')?.click());
    const undo = mk('zwcMcUndo', 'fa-rotate-left', 'Undo', 'Undo (Ctrl+Z)', () => G()?.undo?.());
    const redo = mk('zwcMcRedo', 'fa-rotate-right', 'Redo', 'Redo (Ctrl+Y)', () => G()?.redo?.());
    function paint() {
      const t = !!window.Engine?.isTurbo; turbo.querySelector('span').textContent = t ? 'Turbo Mode: on' : 'Turbo Mode'; turbo.setAttribute('aria-pressed', String(t));
      undo.disabled = !(G()?.history?.length > 1); redo.disabled = !(G()?.future?.length);
    }
    function place() {   // right under Clear workspace, wherever the More menu has put it
      const c = by('extra-tools-clear'); if (!c || !c.parentElement) return;
      if (c.nextElementSibling !== turbo || turbo.nextElementSibling !== undo || undo.nextElementSibling !== redo) c.after(turbo, undo, redo);
      paint();
    }
    k.undo(() => { turbo.remove(); undo.remove(); redo.remove(); });
    place();
    k.every(() => { const m = by('extra-apps-dropdown'); if (m && !m.classList.contains('hidden')) place(); }, 400);
  }
});
