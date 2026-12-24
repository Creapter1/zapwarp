/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner): Customization - the colours of the chosen way (Scratch, TurboWarp or PenguinMod) on the top bar.
   Loaded only when a way other than the ZapWarp way is picked; removed again when ZapWarp's own way comes back. */
window.GW_CUSTOMIZE?.define('ways', {
  css: `
html.zwc-ways body #gWrapperHeader{background:var(--zwc-way,#1e1e1e)!important;border-bottom-color:rgba(0,0,0,.22)!important}
html.zwc-ways body #gWrapperHeader .app-title{color:var(--zwc-way-text,#fff)!important}
html.zwc-ways body #gWrapperHeader .app-version,html.zwc-ways body #gWrapperHeader #lanShareBtn,html.zwc-ways body #gWrapperHeader .gw154-project-pill,
html.zwc-ways body #gWrapperHeader .ctrl-btn,html.zwc-ways body #gWrapperHeader .menu-btn{background:rgba(0,0,0,.22)!important;border-color:rgba(255,255,255,.3)!important}
html.zwc-ways body #gWrapperHeader .app-version,html.zwc-ways body #gWrapperHeader #lanShareBtn,html.zwc-ways body #gWrapperHeader .menu-btn,
html.zwc-ways body #gWrapperHeader .gw154-project-pill #projectTitle{color:#fff!important}
html.zwc-ways body #gWrapperHeader .ctrl-start{color:#bbf7d0!important}
html.zwc-ways body #gWrapperHeader .ctrl-pause{color:#fde68a!important}
html.zwc-ways body #gWrapperHeader .ctrl-stop{color:#fecaca!important}
html.zwc-ways body #gWrapperHeader .ctrl-btn:hover,html.zwc-ways body #gWrapperHeader .menu-btn:hover,html.zwc-ways body #gWrapperHeader #lanShareBtn:hover{background:rgba(0,0,0,.36)!important}
`,
  on(k) {
    const w = k.state().wayLook, root = document.documentElement; if (!w || !w.bg) return;
    root.style.setProperty('--zwc-way', w.bg); root.style.setProperty('--zwc-way-text', w.fg || '#fff');
    k.undo(() => { root.style.removeProperty('--zwc-way'); root.style.removeProperty('--zwc-way-text'); if (root.getAttribute('style') === '') root.removeAttribute('style'); });
  }
});
