/* 15 Dec 2026 (owner): Customization - "Square stage corners" (like TurboWarp's "Remove curved stage border" addon, ZapWarp's own code). */
window.GW_CUSTOMIZE?.define('square-stage', {
  css: `html.zwc-square-stage #gw154StageFrame,html.zwc-square-stage #gw154StageFrame canvas{border-radius:0!important}`
});
