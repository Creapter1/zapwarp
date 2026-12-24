/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea A): "Editor wallpaper" (idea from AstraEditor, 02Engine and MistWarp, ZapWarp's own code).
   A picture behind the code area: one of ZapWarp's or your own (it is kept on this computer, softly blurred). The code area's
   own colour stays see-through on top, so the blocks are easy to read. The picture does not move when the code is scrolled.
   15 Dec 2026 (owner: moving backgrounds like Grapper's, "G logo rain, G-Spark moving, electric"): three moving ones too. They
   stop by themselves while a running project is slow (under 45 FPS), until it is stopped, and never move for people who ask
   their computer for less motion. */
(() => {
const star = (x, y, s = 1.2) => `radial-gradient(${s}px ${s}px at ${x}% ${y}%,#fff 60%,transparent 100%)`;
const PICS = {
  glow: ['radial-gradient(60% 55% at 18% 12%,rgba(124,92,255,.75),transparent 70%)', 'radial-gradient(50% 50% at 88% 88%,rgba(34,211,238,.5),transparent 70%)', 'linear-gradient(#0b0b18,#0b0b18)'],
  night: [star(8, 12), star(22, 40, 1.6), star(35, 18), star(48, 62), star(57, 9, 1.6), star(66, 35), star(74, 72, 1.4), star(83, 22), star(91, 55, 1.6), star(14, 78), star(40, 88, 1.4), star(62, 92),
    'radial-gradient(45% 40% at 75% 20%,rgba(99,102,241,.35),transparent 70%)', 'linear-gradient(165deg,#070b1f,#141c45 55%,#2b1650)'],
  sunset: ['radial-gradient(40% 35% at 50% 88%,rgba(255,214,102,.65),transparent 70%)', 'linear-gradient(175deg,#2a1150 0%,#8d2f6b 45%,#f0715a 80%,#ffb46b 100%)'],
  ocean: ['radial-gradient(70% 50% at 50% 0%,rgba(125,211,252,.35),transparent 70%)', 'linear-gradient(170deg,#06283d,#0b4f6c 55%,#14899b)'],
  forest: ['radial-gradient(60% 50% at 30% 15%,rgba(190,242,100,.25),transparent 70%)', 'linear-gradient(170deg,#06231a,#0e3f2b 55%,#275b2e)']
};
const svg = t => `url("data:image/svg+xml,${encodeURIComponent(t)}")`;
const badge = (x, y, sc, op, c) => `<g transform='translate(${x} ${y}) scale(${sc})' opacity='${op}'><rect x='-16' y='-16' width='32' height='32' rx='9' fill='${c}'/><text y='8' font-size='22' font-weight='900' font-family='Arial Black,Arial,sans-serif' text-anchor='middle' fill='#fff'>G</text></g>`;
const dot = (x, y, r, c) => `<circle cx='${x}' cy='${y}' r='${r * 3}' fill='url(#${c})'/>`;
const glow = `<defs><radialGradient id='y'><stop offset='0' stop-color='#fde047'/><stop offset='.35' stop-color='#fde047' stop-opacity='.5'/><stop offset='1' stop-color='#fde047' stop-opacity='0'/></radialGradient><radialGradient id='p'><stop offset='0' stop-color='#c4b5fd'/><stop offset='.35' stop-color='#a78bfa' stop-opacity='.5'/><stop offset='1' stop-color='#a78bfa' stop-opacity='0'/></radialGradient><radialGradient id='c'><stop offset='0' stop-color='#a5f3fc'/><stop offset='.35' stop-color='#22d3ee' stop-opacity='.5'/><stop offset='1' stop-color='#22d3ee' stop-opacity='0'/></radialGradient></defs>`;
const zig = (y, c, w, op) => `<polyline points='0,${y} 30,${y - 14} 52,${y + 6} 86,${y - 18} 112,${y + 4} 150,${y - 12} 176,${y + 10} 214,${y - 8} 240,${y}' fill='none' stroke='${c}' stroke-width='${w}' stroke-linejoin='round' opacity='${op}'/>`;
const MOVING = {   // [picture, tile width, tile height, how far it goes in one loop (x, y)], seconds per loop
  'g-rain': { base: ['radial-gradient(60% 50% at 20% 10%,rgba(124,92,255,.45),transparent 70%)', 'linear-gradient(170deg,#0b0b18,#160f38)'], dur: 12,
    move: [[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='200' height='240'>${badge(46, 52, 1, .55, '#7c3aed')}${badge(150, 150, .7, .4, '#4f46e5')}${badge(96, 214, .5, .3, '#a855f7')}</svg>`), 200, 240, 0, 240],
           [svg(`<svg xmlns='http://www.w3.org/2000/svg' width='150' height='160'>${badge(110, 40, .45, .22, '#22d3ee')}${badge(30, 120, .35, .18, '#7c3aed')}</svg>`), 150, 160, 0, 160]] },
  sparks: { base: ['radial-gradient(55% 45% at 75% 85%,rgba(250,204,21,.18),transparent 70%)', 'linear-gradient(170deg,#0a0a16,#1d1235)'], dur: 16,
    move: [[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'>${glow}${dot(30, 40, 3, 'y')}${dot(160, 90, 2.4, 'p')}${dot(90, 170, 2, 'c')}${dot(200, 200, 1.6, 'y')}</svg>`), 220, 220, 0, -220],
           [svg(`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>${glow}${dot(120, 30, 1.4, 'p')}${dot(40, 110, 1.2, 'y')}</svg>`), 160, 160, 0, -160]] },
  electric: { base: ['radial-gradient(70% 50% at 50% 0%,rgba(34,211,238,.18),transparent 70%)', 'linear-gradient(170deg,#070b1a,#120c2e)'], dur: 7,
    move: [[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='240' height='150'><defs><filter id='g' x='-10%' y='-60%' width='120%' height='220%'><feGaussianBlur stdDeviation='2.2'/></filter></defs><g filter='url(#g)'>${zig(40, '#a78bfa', 3, .55)}${zig(112, '#22d3ee', 2.4, .4)}</g>${zig(40, '#ede9fe', 1, .7)}${zig(112, '#cffafe', .8, .55)}</svg>`), 240, 150, 240, 0]] }
};
window.GW_CUSTOMIZE?.define('wallpaper', {
  css: `html.zwc-wallpaper body #workspace{--zwc-wp-dot:rgba(255,255,255,.08);--zwc-wp-tint:rgba(17,17,27,.6)}
html.zwc-wallpaper.zwc-light body #workspace{--zwc-wp-dot:rgba(44,35,96,.13);--zwc-wp-tint:rgba(251,250,255,.64)}`,
  on(k) {
    const id = k.pick('glow');
    const paint = (layers, moving) => { const L = [['radial-gradient(var(--zwc-wp-dot) 1px,transparent 1px)', '20px 20px', '0 0', 'repeat'], ['linear-gradient(var(--zwc-wp-tint),var(--zwc-wp-tint))', '100% 100%', '0 0', 'no-repeat'], ...layers];
      k.css(`html.zwc-wallpaper body #workspace{background-color:transparent!important;background-image:${L.map(x => x[0]).join(',')}!important;background-size:${L.map(x => x[1]).join(',')}!important;background-position:${L.map(x => x[2]).join(',')}${moving ? '' : '!important'};background-repeat:${L.map(x => x[3]).join(',')}!important;background-attachment:scroll!important}`); };
    const mv = MOVING[id];
    if (mv) {
      const L = [...mv.move.map(([u, w, h]) => [u, `${w}px ${h}px`, '0 0', 'repeat']), ...mv.base.map(g => [g, '100% 100%', '0 0', 'no-repeat'])];
      paint(L, true);
      const pos = end => ['0 0', '0 0', ...mv.move.map(([, , , dx, dy]) => end ? `${dx}px ${dy}px` : '0 0'), ...mv.base.map(() => '0 0')].join(',');
      k.css(`@keyframes zwcWpMove{from{background-position:${pos(false)}}to{background-position:${pos(true)}}}
html.zwc-wallpaper body #workspace{animation:zwcWpMove ${mv.dur}s linear infinite}
html.zwc-wp-still body #workspace{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){html.zwc-wallpaper body #workspace{animation:none}}`);
      let slow = 0, held = false;   // a slow running project stops the movement until it is stopped
      const check = () => { const E = window.Engine, run = !!(E && E.isRunning && !E.isPaused);
        if (!run) { slow = 0; if (held) { held = false; document.documentElement.classList.remove('zwc-wp-still'); } return; }
        if (!held && (E.actualFps || 60) < 45 && ++slow >= 2) { held = true; document.documentElement.classList.add('zwc-wp-still'); } };
      check.gwRunCritical = true; k.every(check, 1000);
      k.undo(() => document.documentElement.classList.remove('zwc-wp-still'));
      return;
    }
    const own = id === 'own' ? (() => { try { return localStorage.getItem('zwc-file-wallpaper'); } catch { return null; } })() : null;
    if (!own) return paint((PICS[id] || PICS.glow).map(g => [g, '100% 100%', '0 0', 'no-repeat']));
    const img = new Image(); let live = true; k.undo(() => { live = false; });
    img.onload = () => { if (!live) return; try { const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = img.naturalWidth; c.height = img.naturalHeight;
      g.filter = 'blur(3px)'; g.drawImage(img, 0, 0); paint([[`url("${c.toDataURL('image/jpeg', 0.85)}")`, 'cover', 'center', 'no-repeat']]); } catch { paint([[`url("${own}")`, 'cover', 'center', 'no-repeat']]); } };
    img.onerror = () => { if (live) paint(PICS.glow.map(g => [g, '100% 100%', '0 0', 'no-repeat'])); };
    img.src = own;
  }
});
})();
