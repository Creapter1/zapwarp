/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 26 Dec 2026 (owner: "the electricity can be changed colour"): the wires, plugs, power towers and power lines of the blocks YOU made.
   Blocks G-Spark made keep G-Spark's colour (purple, or the accent colour), so you always see who made what. Projects never change. */
(() => {
const C = { blue: '#38bdf8', gold: '#facc15', orange: '#fb923c', red: '#f87171', pink: '#f472b6', teal: '#2dd4bf', white: '#e5e7eb' };
window.GW_CUSTOMIZE?.define('electricity', { on(k) { window.GW_WIRE?.own(C[k.pick('blue')] || C.blue); k.undo(() => window.GW_WIRE?.own(null)); } });
})();
