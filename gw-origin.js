/* gw-origin.js - says where ZapWarp comes from. 24 Dec 2026 (owner: a copy posted somewhere else must say who created it).
   ZapWarp was created by Creapter: https://github.com/Creapter1/zapwarp. Copyright (c) 2026 Creapter. MIT License: keep this notice.
   On another website, a small bar with a close button links to the original. It is not shown on the real site, on your own computer or
   network (localhost, a home IP address, a downloaded copy, the desktop app) or on the play-only page. It sends nothing anywhere. */
(() => {
  const HOME = 'https://creapter1.github.io/zapwarp/', h = location.hostname;
  console.info('ZapWarp, created by Creapter. The original: ' + HOME);
  const real = /^(creapter1\.github\.io|(www\.)?playzapwarp\.com)$/.test(h), own = !/^https?:$/.test(location.protocol) || !h || !h.includes('.') || h.includes(':') || /\.(local|localhost|test|lan|home)$/.test(h) || /^(127|10)\.|^192\.168\.|^169\.254\.|^172\.(1[6-9]|2\d|3[01])\./.test(h);
  let framed = false; try { framed = !!(window.parent !== window && window.parent.GW_PHONE); } catch (_) {} // the phone page shows the bar itself
  if (framed || real || own || /[?&]play\b/.test(location.search)) return;
  const bar = document.createElement('div'), a = document.createElement('a'), x = document.createElement('button');
  bar.id = 'gwOrigin'; bar.setAttribute('role', 'note');
  bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:2147483000;display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;padding:10px 16px;background:#ffbf00;color:#2b1c00;font:600 15px/1.4 system-ui,sans-serif';
  a.href = HOME; a.textContent = 'Open the original'; a.style.cssText = 'color:#2b1c00;text-decoration:underline';
  x.type = 'button'; x.textContent = 'Close'; x.style.cssText = 'border:0;border-radius:6px;padding:6px 12px;background:#2b1c00;color:#fff;font:inherit;cursor:pointer'; x.onclick = () => bar.remove();
  bar.append('This is a copy of ZapWarp, which was created by Creapter.', a, x); document.body.append(bar);
})();
