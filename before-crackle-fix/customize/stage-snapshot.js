/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea C): "Stage snapshot" (idea from Bilup, MistWarp and RemixWarp, ZapWarp's own code).
   A camera button on the stage bar copies a picture of the stage (backdrop, pen and sprites, 480×360) so it can be pasted
   anywhere. If the browser does not allow copying pictures, stage.png is saved instead. */
(() => {
window.GW_CUSTOMIZE?.define('stage-snapshot', {
  on(k) {
    const add = (n = 0) => {
      const bar = document.getElementById('gw154StageToolbar'), fs = document.getElementById('gw154StageFullscreen');
      if (!bar || !fs) { if (n < 40) k.later(() => add(n + 1), 300); return; }
      const b = k.h('button', { type: 'button', class: 'gw154-stage-btn', id: 'zwcSnapBtn', title: 'Copy a picture of the stage', 'aria-label': 'Copy a picture of the stage' }, k.icon('fa-camera'));
      b.addEventListener('click', () => snap(k));
      k.add(b, fs.parentElement, fs);
    };
    add();
  }
});
function stagePicture() {   // every visible layer of the stage (backdrop, pen, sprites), drawn into one 480×360 picture
  const st = document.getElementById('stageCanvas'); if (!st) return null;
  const out = document.createElement('canvas'); out.width = 480; out.height = 360; const g = out.getContext('2d');
  for (const c of st.parentElement ? st.parentElement.querySelectorAll('canvas') : [st]) if (c.width && c.height && c.offsetParent !== null) g.drawImage(c, 0, 0, 480, 360);
  return out;
}
async function snap(k) {
  const c = stagePicture(); if (!c) return;
  const blob = await new Promise(ok => c.toBlob(ok, 'image/png')); if (!blob) return k.toast('The picture could not be made.');
  try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); k.toast('A picture of the stage was copied. Paste it anywhere.'); return; } catch {}
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'stage.png'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000); k.toast('Copying pictures is not allowed here, so stage.png was saved instead.');
}
})();
