/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner): Customization - "Two-column categories" (like TurboWarp's "Two-column category menu" addon, ZapWarp's own
   code). The category buttons left of the blocks sit in two columns; Extensions stays at the bottom across both. */
window.GW_CUSTOMIZE?.define('two-columns', {
  css: `
html.zwc-two-columns #gwCategoryRail{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:min-content;align-content:start;
  width:128px!important;min-width:128px!important;max-width:128px!important;column-gap:2px!important;row-gap:4px!important;padding-left:4px!important;padding-right:4px!important}
html.zwc-two-columns #gwCategoryRail .cat-btn{max-width:none!important}
html.zwc-two-columns #gwCategoryRail #gw10ExtRailBtn{grid-column:1 / -1;align-self:end}
`,
  on() { requestAnimationFrame(() => { try { dispatchEvent(new Event('resize')); } catch {} }); },
  off() { requestAnimationFrame(() => { try { dispatchEvent(new Event('resize')); } catch {} }); }
});
