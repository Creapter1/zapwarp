/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea A): "Hide the menu bar" (idea from AstraEditor and RemixWarp, ZapWarp's own code).
   The top bar slides up out of the way, so the editor gets its height. It comes back when the mouse comes to the top edge of
   the window (or a finger touches it), and stays while the mouse is on it, one of its menus is open or something in it has
   the keyboard. Nothing in the project changes. */
window.GW_CUSTOMIZE?.define('hide-menubar', {
  css: `html.zwc-hide-menubar #gWrapperHeader{position:fixed!important;left:0;right:0;top:calc(4px - var(--zwc-hb-h,48px));transition:top .18s ease}
html.zwc-hide-menubar.zwc-hb-show #gWrapperHeader{top:0}
html.zwc-hide-menubar #gwUnifiedMain,html.zwc-hide-menubar main{height:100vh!important;max-height:none!important}
@media (prefers-reduced-motion:reduce){html.zwc-hide-menubar #gWrapperHeader{transition:none}}`,
  on(k) {
    const hd = document.getElementById('gWrapperHeader'), root = document.documentElement; if (!hd) return;
    const size = () => root.style.setProperty('--zwc-hb-h', (hd.offsetHeight || 48) + 'px');
    size(); k.on(window, 'resize', size);
    let shown = false, t = 0;
    const show = v => { clearTimeout(t); if (v !== shown) { shown = v; root.classList.toggle('zwc-hb-show', v); } };
    const keep = el => hd.matches(':focus-within') || !document.getElementById('extra-apps-dropdown')?.classList.contains('hidden')
      || !!el?.closest?.('#gWrapperHeader,[role="menu"],[role="listbox"],[id*="dropdown"],[id*="Dropdown"],[id*="Menu"],[id*="menu"]');
    const away = el => { if (!shown || keep(el)) return; clearTimeout(t); t = setTimeout(() => { if (!keep(document.activeElement === document.body ? null : document.activeElement)) show(false); }, 400); };
    k.on(document, 'pointermove', e => { if (e.clientY <= 6) show(true); else if (e.clientY > hd.offsetHeight + 30) away(e.target); else if (shown) clearTimeout(t); }, { passive: true });
    k.on(document, 'pointerdown', e => { if (e.clientY <= 8) show(true); else if (e.clientY > hd.offsetHeight) away(e.target); }, { passive: true, capture: true });
    k.on(hd, 'focusin', () => show(true));
    k.undo(() => { clearTimeout(t); root.classList.remove('zwc-hb-show'); root.style.removeProperty('--zwc-hb-h'); });
  }
});
