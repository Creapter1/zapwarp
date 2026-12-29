/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea A): "Follow the computer" (idea from ClipCC, ZapWarp's own code). The theme is light or
   dark like the computer's own setting, also when the computer changes it while ZapWarp is open. Switched off, you
   get the theme back that you had before. */
window.GW_CUSTOMIZE?.define('follow-system', {
  on(k) {
    const C = window.GW_CUSTOMIZE, mq = window.matchMedia?.('(prefers-color-scheme: light)');
    if (!mq || !C?.setTheme) return;
    const go = () => { const want = mq.matches ? 'light' : 'dark'; if (C.state().theme !== want) C.setTheme(want); };
    let was = null; try { was = localStorage.getItem('zwc-theme-before'); if (!was) localStorage.setItem('zwc-theme-before', was = C.state().theme || 'dark'); } catch {}
    go(); k.on(mq, 'change', go);
    k.undo(() => { const b = was; try { localStorage.removeItem('zwc-theme-before'); } catch {} if (b && window.GW_CUSTOMIZE.state().theme !== b) window.GW_CUSTOMIZE.setTheme(b); }); // 28 Dec 2026: off = the theme you had before
  }
});
