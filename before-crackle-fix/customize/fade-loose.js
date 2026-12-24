/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner): Customization - "Fade loose blocks" (like TurboWarp's "Block transparency" addon, ZapWarp's own code).
   A script whose first block is not a hat (when ..., or a My Block definition) never runs, so it is drawn see-through. Only the look. */
window.GW_CUSTOMIZE?.define('fade-loose', {
  css: `html.zwc-fade-loose #workspaceCanvas > .block-stack:not(:has(> .gw-hat-block, > [data-type^="when"], > [data-type="define_custom"])):not([data-dragging]){opacity:.45}`
});
