/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea C): "Scratch-only blocks" (idea from ClipCC, MistWarp and RemixWarp, ZapWarp's own code).
   The block list hides ZapWarp's own extra blocks that Scratch does not have: camera and physics, tiles, behaviors, the
   Animation and HTTP blocks and "change backdrop color". So what you make also opens in Scratch. Blocks already in your
   project stay and keep working, and extensions you add yourself still show. */
window.GW_CUSTOMIZE?.define('scratch-only', {
  css: `html.zwc-scratch-only #paletteContainer :is(#sec-tilemap,#sec-behaviors,#sec-gw9-ext,[data-ext-section="gwarpHTTP"],[data-ext-section="gwarpAnimation"]),
html.zwc-scratch-only #paletteContainer .scratch-block:is([data-type^="cam_"],[data-type^="phys_"],[data-type="change_backdrop_color"]){display:none!important}`
});
