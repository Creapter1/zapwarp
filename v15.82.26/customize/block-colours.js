/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea A): "Block colour sets" (idea from TurboWarp, Unsandboxed and ClipCC, ZapWarp's own code).
   High contrast (light colours, black text), Dark (dark blocks, white text) or Scratch 2.0's colours, in the code area and the
   block list. Only the look changes: the blocks, the project file and how it runs stay the same. My Blocks with their own
   colour keep it. */
(() => {
const SETS = {
  contrast: { v: ['#80b5ff', '#ccb3ff', '#e19de1', '#ffd966', '#ffbe4c', '#85c4e0', '#7ece7e', '#ffa54c'], lists: '#ff9966', mine: '#ff99aa' },
  dark: { v: ['#1f3d6b', '#3e2a6b', '#57285a', '#5c4a0a', '#5f4012', '#1f4a5c', '#1f5a2a', '#6b3a0c'], lists: '#6b2a12', mine: '#6b2433' },
  scratch2: { v: ['#4a6cd4', '#8a55d7', '#bb42c3', '#c88330', '#e1a91a', '#2ca5e2', '#5cb712', '#ee7d16'], lists: '#cc5b22', mine: '#632d99' }
};
const CATS = ['motion', 'looks', 'sound', 'events', 'control', 'sensing', 'operators', 'variables'];
const ALL = ':is(.bg-motion,.bg-looks,.bg-sound,.bg-events,.bg-control,.bg-sensing,.bg-operators,.bg-variables,.bg-red-600,.bg-fuchsia-600)';
window.GW_CUSTOMIZE?.define('block-colours', {
  css: `html.zwc-block-colours body .scratch-block.bg-red-600{background-color:var(--zwc-bc-lists)!important}
html.zwc-block-colours body .scratch-block.bg-fuchsia-600{background-color:var(--gwmb)!important}
html.zwc-bc-contrast body .scratch-block${ALL},html.zwc-bc-contrast body .scratch-block${ALL} > :not(input):not(select):not(.gw-input-slot){color:#000!important}
html.zwc-bc-dark body .scratch-block:is(.bg-events,.bg-control),html.zwc-bc-scratch2 body .scratch-block:is(.bg-events,.bg-control){color:#fff!important}`,
  on(k) {
    const id = k.pick('contrast'), s = SETS[id] || SETS.contrast, r = document.documentElement;
    k.cls('zwc-bc-' + (SETS[id] ? id : 'contrast'));
    const set = (n, v) => { r.style.setProperty(n, v); k.undo(() => r.style.removeProperty(n)); };
    CATS.forEach((c, i) => set('--' + c + '-color', s.v[i])); set('--zwc-bc-lists', s.lists); set('--gwmb', s.mine);
  }
});
})();
