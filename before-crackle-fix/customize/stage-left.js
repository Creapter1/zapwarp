/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner): Customization - "Stage on the left" (like TurboWarp's "Display stage on left side" addon, ZapWarp's own code).
   The main grid is only drawn right-to-left (its two parts swap sides); everything inside stays left-to-right. Phones keep
   the stage under the code. */
window.GW_CUSTOMIZE?.define('stage-left', {
  css: `@media (min-width:601px){
html.zwc-stage-left [data-gw-app-main="1"]{direction:rtl}
html.zwc-stage-left [data-gw-app-main="1"] > *{direction:ltr}
html.zwc-stage-left #gwStageDock{border-left:0!important;border-right:1px solid #313244!important}
}`,
  on() { requestAnimationFrame(() => { try { dispatchEvent(new Event('resize')); } catch {} }); },   // things that measure the stage measure it again
  off() { requestAnimationFrame(() => { try { dispatchEvent(new Event('resize')); } catch {} }); }
});
