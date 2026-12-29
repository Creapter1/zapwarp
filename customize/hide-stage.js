/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner): Customization - "Hide stage button" (like TurboWarp's "Hide stage and sprite pane" addon, ZapWarp's own code).
   Adds a Hide button next to Small / Normal / Large above the stage. Hidden, the stage and sprites step aside and the code area
   gets the whole width; "Show stage" brings them back. The project keeps running either way; nothing is saved. */
window.GW_CUSTOMIZE?.define('hide-stage', {
  css: `
.zwc-hs-btn{display:inline-flex;align-items:center;gap:5px}
.zwc-hs-show{position:fixed;z-index:65;display:flex;align-items:center;gap:7px;height:30px;padding:0 12px;border-radius:9px;border:1px solid #8b5cf6;background:#1f1a35;color:#f1eeff;font:700 12px system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35)}
.zwc-hs-show:hover{background:#2d2650}
html.zwc-light .zwc-hs-show{background:#ffffff;color:#2c2360;border-color:#a99bff}
@media (min-width:601px){
html.zwc-stage-hidden #gwStageDock{visibility:hidden!important;pointer-events:none!important}
html.zwc-stage-hidden #gwWorkbenchCodeRegion,html.zwc-stage-hidden #gwCreativeRegion{margin-right:calc(-1 * var(--zwc-dock-w,502px))!important}
html.zwc-stage-hidden.zwc-stage-left #gwWorkbenchCodeRegion,html.zwc-stage-hidden.zwc-stage-left #gwCreativeRegion{margin-right:0!important;margin-left:calc(-1 * var(--zwc-dock-w,502px))!important}
}`,
  on(k) {
    const by = id => document.getElementById(id), root = document.documentElement;
    let show = null;
    const place = () => {   // top right of the code area, left of whatever already stands there (28 Dec 2026: it covered Motion with the stage on the left)
      const t = by('gwMainTabsRow'), ws = by('workspace'); if (!show) return;
      const box = ws && ws.offsetParent ? ws.getBoundingClientRect() : { right: innerWidth };
      let x = box.right; for (const id of ['zwcMinimap', 'gwAPBlockCount', 'gw10VarBtn', 'gw10VarMan']) { const e = by(id); if (e && e.offsetParent) x = Math.min(x, e.getBoundingClientRect().left); }
      const r = Math.round(innerWidth - x + 12) + 'px', top = (t ? t.getBoundingClientRect().bottom : 96) + 10 + 'px';
      if (show.style.right !== r) show.style.right = r; if (show.style.top !== top) show.style.top = top;
    };
    let tick = 0; k.undo(() => clearInterval(tick));
    const width = () => { const d = by('gwStageDock'); if (d) root.style.setProperty('--zwc-dock-w', Math.round(d.getBoundingClientRect().width) + 'px'); };
    const hide = v => {
      if (v) { width(); root.classList.add('zwc-stage-hidden');
        if (!show) { show = k.add(k.h('button', { type: 'button', class: 'zwc-hs-show', title: 'Show the stage and sprites again', onclick: () => hide(false) }, k.icon('fa-eye'), 'Show stage')); }
        place(); clearInterval(tick); tick = setInterval(place, 600);
      } else { clearInterval(tick); root.classList.remove('zwc-stage-hidden'); root.style.removeProperty('--zwc-dock-w'); if (root.getAttribute('style') === '') root.removeAttribute('style'); show?.remove(); show = null; }
      try { dispatchEvent(new Event('resize')); } catch {}
    };
    k.undo(() => hide(false));
    k.on(window, 'resize', () => { if (root.classList.contains('zwc-stage-hidden')) { width(); place(); } });
    const addBtn = (n = 0) => {
      const tb = by('gw154StageToolbar'), grp = tb && [...tb.querySelectorAll('.gw154-tool-group')].find(g => !g.classList.contains('gw17-fs-only'));   // Small / Normal / Large
      if (!grp) { if (n < 80) k.later(() => addBtn(n + 1), 250); return; }
      if (grp.querySelector('.zwc-hs-btn')) return;
      k.add(k.h('button', { type: 'button', class: 'gw154-stage-btn zwc-hs-btn', title: 'Hide the stage and sprites so the code area gets the whole width', onclick: () => hide(true) }, k.icon('fa-eye-slash'), 'Hide'), grp);
    };
    addBtn();
  }
});
