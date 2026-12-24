/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner, Customization idea A): "Follow the computer" (idea from ClipCC, ZapWarp's own code). The theme is light or
   dark like the computer's own setting, also when the computer changes it while ZapWarp is open. Switched off, the theme
   stays as it is. */
window.GW_CUSTOMIZE?.define('follow-system', {
  on(k) {
    const C = window.GW_CUSTOMIZE, mq = window.matchMedia?.('(prefers-color-scheme: light)');
    if (!mq || !C?.setTheme) return;
    const go = () => { const want = mq.matches ? 'light' : 'dark'; if (C.state().theme !== want) C.setTheme(want); };
    go(); k.on(mq, 'change', go);
  }
});
