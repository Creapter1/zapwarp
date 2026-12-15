/* 15 Dec 2026 (owner): Customization - "Ask before deleting a sprite" (like TurboWarp's "Sprite deletion confirmation" addon,
   ZapWarp's own code). The x on the selected sprite and right-click → delete first ask; Cancel keeps the sprite. */
window.GW_CUSTOMIZE?.define('confirm-delete', {
  on(k) {
    let menuIdx = -1, pass = false;
    const tileIdx = el => { const card = el && el.closest('#spritesGrid > *'); return card ? [...card.parentElement.children].indexOf(card) : -1; };
    k.on(document, 'contextmenu', e => { const i = tileIdx(e.target); if (i >= 0) menuIdx = i; }, true);
    k.on(document, 'click', async e => {
      if (pass) return;
      const x = e.target.closest?.('#spritesGrid .gw28-del'), m = !x && e.target.closest?.('#gw28Menu button.gw28-danger');
      if (!x && !m) return;
      e.preventDefault(); e.stopImmediatePropagation();
      if (m) document.getElementById('gw28Menu')?.remove();
      const E = window.Engine, s = E?.sprites?.[x ? tileIdx(x) : menuIdx]; if (!s) return;
      const text = `Delete “${s.name}” with its costumes, sounds and scripts?`;
      const ok = window.GW_CONFIRM ? await window.GW_CONFIRM('Delete this sprite?', text, 'Delete', 'Cancel') : confirm(text);
      const at = E.sprites.indexOf(s); if (!ok || at < 0) return;
      pass = true; try { window.GW_SPRITE_TILES?.del?.(at); } finally { pass = false; }
    }, true);
  }
});
