/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea A): "Accent colour" (idea from TurboWarp, MistWarp and RemixWarp, ZapWarp's own code).
   ZapWarp's purple highlights take the colour picked in the panel: the G logo, the picked stage size, the chosen sprite and
   backdrop, the main button of each window, switches and the G button. Blocks and projects never change. */
(() => {
const C = { red: ['#ff4c4c', '#c81e1e'], blue: ['#4c97ff', '#1d5fd1'], teal: ['#00a3d6', '#00708f'], green: ['#22c55e', '#15803d'], orange: ['#ff8c1a', '#c2570c'], pink: ['#ec4899', '#be185d'] };
window.GW_CUSTOMIZE?.define('accent', {
  css: `html.zwc-accent body #gWrapperHeader .app-logo,html.zwc-accent body .gw7-ai-logo{background:linear-gradient(135deg,var(--zwc-ac),var(--zwc-ac2))!important}
html.zwc-accent body .gw154-stage-btn.active{background:var(--zwc-ac2)!important;border-color:var(--zwc-ac)!important;color:#fff!important}
html.zwc-accent body .border-purple-500,html.zwc-accent body .hover\\:border-purple-400:hover{border-color:var(--zwc-ac)!important}
html.zwc-accent body .gw28-del{background:var(--zwc-ac)!important}
html.zwc-accent body .gw27-bd.active{border-color:var(--zwc-ac)!important;box-shadow:0 0 0 1px var(--zwc-ac)!important}
html.zwc-accent body .gw7-btn.ai{background:linear-gradient(135deg,var(--zwc-ac),var(--zwc-ac2))!important;border-color:var(--zwc-ac2)!important;color:#fff!important}
html.zwc-accent body .zwc-sw[aria-checked="true"]{background:var(--zwc-ac)!important}
html.zwc-accent body #gwcLayoutBtn{color:var(--zwc-ac)!important}
html.zwc-accent body .gwfab-main{background:radial-gradient(circle at 35% 30%,var(--zwc-ac),var(--zwc-ac2) 70%)!important;border-color:var(--zwc-ac)!important}`,
  on(k) {
    const c = C[k.pick('red')] || C.red, r = document.documentElement;
    r.style.setProperty('--zwc-ac', c[0]); r.style.setProperty('--zwc-ac2', c[1]);
    window.GW_WIRE?.ai(c[0]);   // 26 Dec 2026 (owner): G-Spark's electricity follows ZapWarp's own colour
    k.undo(() => { window.GW_WIRE?.ai(null); r.style.removeProperty('--zwc-ac'); r.style.removeProperty('--zwc-ac2'); });
  }
});
})();
