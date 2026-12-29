/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner): Customization - "Compact editor" (like TurboWarp's "Compact editor" addon, ZapWarp's own code).
   A thinner top bar and tab row and tighter category buttons, so the code area gets more room. Only the look. */
window.GW_CUSTOMIZE?.define('compact', {
  css: `
html.zwc-compact .g-wrapper-header{height:40px!important;flex:0 0 40px!important;flex-basis:40px!important}
html.zwc-compact .g-wrapper-header .ctrl-btn,html.zwc-compact .g-wrapper-header .menu-btn,html.zwc-compact .gw154-project-pill{height:28px!important}
html.zwc-compact #gwMainTabsRow{height:38px!important;flex:0 0 38px!important}
html.zwc-compact .gw-main-tab{padding-top:7px!important;padding-bottom:7px!important}
html.zwc-compact #gwCodeWorkspaceTools{padding-bottom:4px!important}
html.zwc-compact [data-gw-app-main="1"]{max-height:calc(100dvh - 78px)!important}
html.zwc-compact #gwCategoryRail{gap:2px!important;padding-top:6px!important}
html.zwc-compact #gwCategoryRail .cat-btn{padding:2px 2px 3px!important}
html.zwc-compact #gwCategoryRail .cat-btn > div.w-7{width:24px!important;height:24px!important}
html.zwc-compact #gwStageDock .p-3{padding:6px!important}
html.zwc-compact #gwStageDock .gap-3{gap:6px!important}
`,
  on() { requestAnimationFrame(() => { try { dispatchEvent(new Event('resize')); } catch {} }); },
  off() { requestAnimationFrame(() => { try { dispatchEvent(new Event('resize')); } catch {} }); }
});
