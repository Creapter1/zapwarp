/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner): Customization - "Ask before deleting a sprite" (like TurboWarp's "Sprite deletion confirmation" addon,
   ZapWarp's own code). The x on the selected sprite and right-click → delete first ask; Cancel keeps the sprite. */
window.GW_CUSTOMIZE?.define('confirm-delete', {
  on(k) {
    let menuCard = null, pass = false;
    // 15 Dec 2026: after "Delete" the click goes on to ZapWarp's own button, so the sprite is the one ZapWarp itself deletes.
    // Counting the tiles here went wrong with sprite folders ("Folder//Name"): it asked about, and deleted, another sprite.
    const nameOf = card => card?.dataset.gwcFull || [...(card?.querySelectorAll('span') || [])].map(s => s.textContent.trim()).find(t => t && !/^\d+$/.test(t)) || '';
    k.on(document, 'contextmenu', e => { const c = e.target.closest?.('#spritesGrid > *'); if (c) menuCard = c; }, true);
    k.on(document, 'click', async e => {
      if (pass) return;
      const x = e.target.closest?.('#spritesGrid .gw28-del'), m = !x && e.target.closest?.('#gw28Menu button.gw28-danger');
      if (!x && !m) return;
      e.preventDefault(); e.stopImmediatePropagation();
      if (m) document.getElementById('gw28Menu')?.remove();
      const E = window.Engine, name = x ? E?.sprites?.[E.activeSpriteIndex]?.name : nameOf(menuCard);   // the x is only on the selected sprite
      const text = name ? `Delete “${name}” with its costumes, sounds and scripts?` : 'Delete this sprite with its costumes, sounds and scripts?';
      const ok = window.GW_CONFIRM ? await window.GW_CONFIRM('Delete this sprite?', text, 'Delete', 'Cancel') : confirm(text);
      if (!ok) return;
      pass = true; try { (x || m).click(); } finally { pass = false; }   // a removed button still runs its own click
    }, true);
  }
});
