/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner: "Motion plus"): "Category + buttons" (idea from PenguinMod's Category Expansion tag and DinosaurMod's
   expansions, ZapWarp's own code). A small + next to Motion, Looks, Sound, Events, Control, Sensing, Operators, Variables,
   Lists, My Blocks and Pen in the block list opens the Extensions library with only the extensions that add blocks to that
   category (the lists come from CUSTOMIZATION-PLAN (a)). An added one gets a "Motion+" (and so on) tag on its title.
   Only the block list changes; projects stay the same. */
(() => {
const IDS = {
  motion: ['nkmoremotion', 'SPaddedmotion', 'SPspriteParent', 'LZcollisionsSP', 'SPgrids', 'jeremygamerTweening', 'SPcamera', 'DTcameracontrols', 'griffpatch', 'P7BoxPhys', 'mubiraycast', 'qoanrenderer'],
  looks: ['lmsLooksPlus', 'lmsSkins', 'text', 'g1nxIrisText', 'SPdisplayTextV2', 'imgEffectsSP', 'SPanimations', 'theshovelcanvaseffects', 'xeltallivclipblend', 'SPASfontManager', 'speechSP', 'g1nxLighting', 'SPpartEngine', 'SPsvgSheets', 'spritesheeter', 'SPgifManager', 'videoSprites', 'lmsVideo', 'shovelcss', 'SPcolorMaster'],
  sound: ['lmsSoundExpanded', 'SPtuneShark3', 'SPsoundWaves', 'SoundUtils', 'nishiowoTurboSynth', 'beatSync', 'midi', 'ObscurasMIDITools', 'dogeiscutbeepboxplayer', 'nishiowoLibxmp', 'MistiumMicrophoneStream', 'sipc.ink.Recording', 'nishiowoDectalk', 'puzzlinggggttsrv2'],
  events: ['lmsMoreEvents', 'SPmessagePlus', 'SPevents', 'advancedControls', 'xmerclosecontrol'],
  control: ['lmsclonesplus', 'nkcontrols', 'lmsTimers', 'steve0greatnesstimers', 'mistiumtiming', 'ningqiRepetitiveblock', 'advancedControls', 'runtimeoptions', 'lmscomments'],
  sensing: ['obviousalexsensing', 'moreSensing', 'ningqiSensings', 'enderKeysPlusV2', 'MistKeyHistoryExtension', 'Gamepad', 'WitCatMouse', 'WitCatInput', 'InputManager', 'pointerlock', 'clipboard', 'dtbyxeroname', 'sipctime', 'DateTime', 'navigatorinfo', 'battery', 'samuelloufgeolocation', 'gaimeriDeviceMotionExtension', 'faceSensing', 'cubesterKeySimulation'],
  operators: ['truefantommath', 'nonameawacomparisons', 'strings', 'dogeiscutyetanotherstringextension', 'strmani', 'Bitwise', 'Biter', 'truefantombase', 'skyhigh173BigInt', 'qxsckbignumber', 'lmsCast', 'numberUtilities', 'dogeiscutformatnumbers', 'randomutils', 'morerandomness', 'mistiumrandom', 'SeedsSP', 'SPperlin', 'truefantomregexp', 'RegExpVI', 'dogeiscutRegularExpressions', 'wtkzq.complex', 'qxsckmatrix', 'divVecQuat', 'Encoding'],
  variables: ['lmsData', 'qxsckvarandlist', 'lmsTempVars2', 'shikiScopeVar', '0zCsv', 'ningqiVariableTool', 'verctedictionaries', 'skyhigh173JSON', 'skyhigh173object', 'FastObject', 'SetListMist', 'dogeiscutSet', 'agBuffer', 'localstorage', 'g1nxBettererStorage', 'mistytables', 'mistiumdatabases', 'test', 'qxsckeasystruct', 'qxsckdataanalysis', 'mbwxml'],
  myblocks: ['cst1229extendable', '0znzwMoreFields', 'vgscompiledvalues'],
  pen: ['penP', 'betterpen', 'lbdrawtest', 'fruitsPaintUtils', 'MistiumCanvas', 'xeltallivSimple3D', 'xeltallivclipblend']
};
const CATS = [['#sec-motion', 'motion', 'Motion'], ['#sec-looks', 'looks', 'Looks'], ['#sec-sound', 'sound', 'Sound'], ['#sec-events', 'events', 'Events'], ['#sec-control', 'control', 'Control'],
  ['#sec-sensing', 'sensing', 'Sensing'], ['#sec-operators', 'operators', 'Operators'], ['#sec-variables', 'variables', 'Variables'], ['#sec-lists', 'variables', 'Lists'], ['#sec-myblocks', 'myblocks', 'My Blocks'], ['[data-ext-section="gwarpPen"]', 'pen', 'Pen']];
window.GW_CUSTOMIZE?.define('category-plus', {
  css: `.zwc-plus{flex:none;width:18px;height:18px;margin-left:6px;padding:0;border-radius:50%;border:1px solid currentColor;background:transparent;color:inherit;font:900 13px/15px system-ui,sans-serif;cursor:pointer;opacity:.75}
.zwc-plus:hover,.zwc-plus:focus-visible{opacity:1;background:rgba(124,92,255,.25);outline:none}
.gw-ext-title[data-zwc-plus]::after{content:attr(data-zwc-plus);margin-left:6px;padding:1px 7px;border-radius:999px;background:rgba(124,92,255,.22);color:#c4b5fd;font:800 10px/16px system-ui,sans-serif}
html.zwc-light .gw-ext-title[data-zwc-plus]::after{color:#5b3fd6}`,
  on(k) {
    const tagged = new Set();
    const paint = () => {
      for (const t of tagged) if (!t.isConnected) tagged.delete(t);   // the block list redraws extension sections
      for (const [sel, key, label] of CATS) {
        const head = document.querySelector('#paletteContainer ' + sel)?.firstElementChild; if (!head || head.querySelector(':scope > .zwc-plus')) continue;
        k.add(k.h('button', { type: 'button', class: 'zwc-plus', title: `Extensions that add blocks to ${label}`, 'aria-label': `Extensions that add blocks to ${label}`,
          onclick: e => { e.stopPropagation(); window.GW_EXT_LIBRARY_OPEN?.({ label, ids: IDS[key] }); } }, '+'), head);
      }
      for (const [key, ids] of Object.entries(IDS)) for (const id of ids) {   // an added one gets its category's tag
        const t = document.querySelector(`#paletteContainer [data-ext-section="${CSS.escape(id)}"] .gw-ext-title`);
        const lab = (CATS.find(c => c[1] === key) || [])[2] + '+';
        if (t && t.getAttribute('data-zwc-plus') !== lab && !(tagged.has(t) && t.getAttribute('data-zwc-plus'))) { t.setAttribute('data-zwc-plus', lab); tagged.add(t); }
      }
    };
    paint(); k.every(paint, 1500);
    k.undo(() => { for (const t of tagged) t.removeAttribute('data-zwc-plus'); tagged.clear(); });
  }
});
})();
