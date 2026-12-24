/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner): Customization - "Hide the delete buttons" (like TurboWarp's "Hide delete button" addon, ZapWarp's own code).
   The small x on the selected sprite is hidden; right-click a sprite → delete still works. */
window.GW_CUSTOMIZE?.define('hide-delete', {
  css: `html.zwc-hide-delete #spritesGrid .gw28-del{display:none!important}`
});
