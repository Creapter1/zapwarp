/* 15 Dec 2026 (owner, Customization idea A): "Editor wallpaper" (idea from AstraEditor, 02Engine and MistWarp, ZapWarp's own code).
   A picture behind the code area: one of ZapWarp's or your own (it is kept on this computer, softly blurred). The code area's
   own colour stays see-through on top, so the blocks are easy to read. The picture does not move when the code is scrolled. */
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
window.GW_CUSTOMIZE?.define('wallpaper', {
  css: `html.zwc-wallpaper body #workspace{--zwc-wp-dot:rgba(255,255,255,.08);--zwc-wp-tint:rgba(17,17,27,.6)}
html.zwc-wallpaper.zwc-light body #workspace{--zwc-wp-dot:rgba(44,35,96,.13);--zwc-wp-tint:rgba(251,250,255,.64)}`,
  on(k) {
    const id = k.pick('glow');
    const paint = layers => { const L = [['radial-gradient(var(--zwc-wp-dot) 1px,transparent 1px)', '20px 20px', '0 0', 'repeat'], ['linear-gradient(var(--zwc-wp-tint),var(--zwc-wp-tint))', '100% 100%', '0 0', 'no-repeat'], ...layers];
      k.css(`html.zwc-wallpaper body #workspace{background-color:transparent!important;background-image:${L.map(x => x[0]).join(',')}!important;background-size:${L.map(x => x[1]).join(',')}!important;background-position:${L.map(x => x[2]).join(',')}!important;background-repeat:${L.map(x => x[3]).join(',')}!important;background-attachment:scroll!important}`); };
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
