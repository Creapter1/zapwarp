/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 26 Dec 2026 (owner: "remember the old animation, the little mascot flying with the things"): off until you switch it on.
   G-Spark flies in on his hover board, takes each new block out of his pocket and throws it where it belongs. Over 25 blocks he
   takes a coffee and goes faster. The blocks are already in the project before he starts: he only hides and shows them, so
   nothing can get lost when you leave the Code tab, switch him off or press Undo. "Calm motion" keeps him home. */
(() => {
const SVG = '<svg viewBox="0 0 110 150" width="110" height="150" aria-hidden="true"><defs><radialGradient id="zwcFlyHead" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#a855f7"/><stop offset="1" stop-color="#4c1d95"/></radialGradient></defs><g class="trail"><circle cx="46" cy="143" r="2"/><circle cx="38" cy="145" r="1.4"/><circle cx="60" cy="144" r="1.6"/></g><g class="board"><defs><linearGradient id="zwcFlyBA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e293b"/><stop offset="1" stop-color="#0b1120"/></linearGradient><radialGradient id="zwcFlyBAglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#a855f7" stop-opacity=".7"/><stop offset="1" stop-color="#a855f7" stop-opacity="0"/></radialGradient></defs><ellipse cx="55" cy="144" rx="46" ry="8" fill="url(#zwcFlyBAglow)"/><rect x="6" y="128" width="98" height="11" rx="5.5" fill="url(#zwcFlyBA)" stroke="#4ade80" stroke-width="2"/><svg x="46" y="127.5" width="12" height="12" viewBox="0 0 24 24"><path d="M17.5 7.2A7 7 0 1 0 19 12h-6.2" fill="none" stroke="#ececf6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.6 9.6 12.2 13h2.6l-2.3 3.6" fill="none" stroke="#4ade80" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><rect class="thr" x="20" y="139" width="13" height="3" rx="1.5" fill="#a855f7"/><rect class="thr" x="77" y="139" width="13" height="3" rx="1.5" fill="#a855f7"/><path d="M56.6 131.6A2.8 2.8 0 1 0 57 133.4H55.6" fill="none" stroke="#c4b5fd" stroke-width="1" stroke-linecap="round"/></g><g class="legs"><path class="wire" d="M47 104 Q44 118 40 126"/><path class="wire" d="M63 104 Q66 118 70 126"/><circle class="foot" cx="40" cy="128" r="3.6"/><circle class="foot" cx="70" cy="128" r="3.6"/></g><rect x="40" y="70" width="30" height="36" rx="11" fill="#7c3aed" stroke="#2e1065" stroke-width="2"/><path d="M46 74h18" stroke="#c4b5fd" stroke-width="2.4" stroke-linecap="round" opacity=".75"/><g class="pocket"><rect x="43" y="90" width="24" height="14" rx="4" fill="#4c1d95" stroke="#2e1065" stroke-width="1.6"/><rect class="peek" x="49" y="86" width="12" height="9" rx="2" fill="#a855f7" stroke="#2e1065" stroke-width="1.2"/></g><g class="arm l"><path class="wire" d="M40 80 Q26 84 19 96"/><circle class="ball" cx="18" cy="99" r="6.5"/><g class="cup"><rect x="8" y="78" width="18" height="20" rx="3.5" fill="#ffffff" stroke="#2e1065" stroke-width="1.6"/><path d="M26 84q6 1 6 5t-6 5" fill="none" stroke="#e2e8f0" stroke-width="2.4"/><path d="M17.5 82.5l-3.4 5.6h3l-1.6 5.4 6-7.2h-3.2l2-3.8z" fill="#4ade80" stroke="#166534" stroke-width=".8" stroke-linejoin="round"/></g></g><g class="arm r"><path class="wire" d="M70 80 Q84 84 91 96"/><circle class="ball" cx="92" cy="99" r="6.5"/></g><g class="head"><circle cx="55" cy="44" r="30" fill="url(#zwcFlyHead)" stroke="#2e1065" stroke-width="2"/><svg x="33" y="22" width="44" height="44" viewBox="0 0 24 24"><path d="M17.5 7.2A7 7 0 1 0 19 12h-6.2" fill="none" stroke="#ececf6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.6 9.6 12.2 13h2.6l-2.3 3.6" fill="none" stroke="#4ade80" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></g><g class="zap"><path d="M63 2l-9 15h7l-4 13 13-18h-7l5-10z" fill="#e9d5ff" stroke="#4ade80" stroke-width="1.6" stroke-linejoin="round"/></g></svg>';
const CSS = `#zwcFlyer{position:fixed;left:0;top:0;z-index:99999;width:110px;height:150px;pointer-events:none;transition:translate .45s cubic-bezier(.3,1.4,.5,1),opacity .3s;filter:drop-shadow(0 6px 10px #0006)}
#zwcFlyer>svg{display:block;width:110px;height:150px;overflow:visible}
#zwcFlyer .wire{fill:none;stroke:#4ade80;stroke-width:3;stroke-linecap:round;stroke-dasharray:7 5;filter:drop-shadow(0 0 3px var(--gw8-el,#4ade80));animation:zwcFlyWire 1.1s linear infinite}
#zwcFlyer .legs .wire{stroke-width:3.2}
#zwcFlyer .foot{fill:#c084fc;stroke:#2e1065;stroke-width:1.6}
#zwcFlyer .ball{fill:#c084fc;stroke:#2e1065;stroke-width:2;filter:drop-shadow(0 0 4px #a855f7aa)}
#zwcFlyer .board{transform-box:view-box;transform-origin:55px 133px;transition:transform .3s}
#zwcFlyer .arm.l{transform-box:view-box;transform-origin:40px 80px}
#zwcFlyer .arm.r{transform-box:view-box;transform-origin:70px 80px}
#zwcFlyer .peek{opacity:0;transform-box:view-box;transform-origin:55px 90px}
#zwcFlyer .cup{opacity:0;transform-box:view-box;transform-origin:17px 98px}
#zwcFlyer .zap{opacity:0;transform-box:view-box;transform-origin:59px 16px}
#zwcFlyer .spree-label{position:absolute;left:50%;top:150px;transform:translateX(-50%);white-space:nowrap;display:none;padding:3px 9px;border-radius:999px;background:#4c1d95ee;border:1px solid #a855f7;color:#f5f3ff;font:600 11.5px/1.3 system-ui,Segoe UI,sans-serif;box-shadow:0 3px 10px #0008}
#zwcFlyer.hover{animation:zwcFlyHover 2.6s ease-in-out infinite}
#zwcFlyer.gliding .board{transform:rotate(-7deg)}
#zwcFlyer.gliding .wire{animation-duration:.4s}
#zwcFlyer .thr{animation:zwcFlyFlick .18s steps(2,end) infinite alternate}
#zwcFlyer .trail circle{fill:#a855f7;opacity:0}
#zwcFlyer.gliding .trail circle{animation:zwcFlyTrail .45s linear infinite}
#zwcFlyer.skid .board{animation:zwcFlySkid .45s ease-out}
#zwcFlyer.arriving{animation:zwcFlyZoomIn .76s ease-out}
#zwcFlyer.toss .peek{animation:zwcFlyPeek .5s ease-out}
#zwcFlyer.spree .cup{opacity:1}
#zwcFlyer.spree .arm.l{transform:rotate(-15deg) translateY(-6px)}
#zwcFlyer.spree .spree-label{display:block}
#zwcFlyer.sipping .arm.l{animation:zwcFlySip .75s ease-in-out}
#zwcFlyer.throwL .arm.l{animation:zwcFlySwingL .28s ease-in-out}
#zwcFlyer.throwR .arm.r{animation:zwcFlySwingR .28s ease-in-out}
#zwcFlyer.zapping{animation:zwcFlyShake .34s linear}
#zwcFlyer::after{content:'';position:absolute;left:0;top:0;right:0;bottom:0;border-radius:50%;background:radial-gradient(circle,#fff9 0%,#fff0 70%);opacity:0;pointer-events:none}
#zwcFlyer.zapping::after{animation:zwcFlyFlash .34s ease-out}
#zwcFlyer.arriving::after{animation:zwcFlyFlash .76s ease-out}
@keyframes zwcFlyFlash{0%{opacity:1}100%{opacity:0}}
@keyframes zwcFlyShake{0%,100%{transform:translate(0,0)}20%{transform:translate(-3px,1px)}40%{transform:translate(3px,-1px)}60%{transform:translate(-2px,0)}80%{transform:translate(2px,1px)}}
#zwcFlyer.zapping .zap{animation:zwcFlyZap .34s ease-out}
@keyframes zwcFlyWire{to{stroke-dashoffset:-24}}
@keyframes zwcFlyFlick{from{opacity:.55}to{opacity:1}}
@keyframes zwcFlyTrail{0%{opacity:.9;transform:translateX(0)}100%{opacity:0;transform:translateX(-18px)}}
@keyframes zwcFlyZoomIn{0%{opacity:0;transform:scale(.2)}60%{opacity:1;transform:scale(1.08)}100%{opacity:1;transform:scale(1)}}
#zwcFlyer.leaving{animation:zwcFlyZoomOut .7s ease-in forwards}
#zwcFlyer.thumbs .arm.r{transform-box:fill-box;transform-origin:0% 0%;animation:zwcFlyThumb .6s ease-out}
@keyframes zwcFlyZoomOut{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.2)}}
@keyframes zwcFlyThumb{0%,100%{transform:rotate(0)}40%{transform:rotate(-70deg)}}
@keyframes zwcFlySkid{0%{transform:rotate(-7deg) translateX(-6px)}60%{transform:rotate(4deg) translateX(3px)}100%{transform:rotate(0) translateX(0)}}
@keyframes zwcFlyHover{50%{transform:translateY(-6px)}}
@keyframes zwcFlyPeek{0%{opacity:0;transform:translateY(6px) scale(.9)}35%{opacity:1;transform:translateY(-8px) scale(1.15)}100%{opacity:0;transform:translateY(-14px) scale(1)}}
@keyframes zwcFlySip{35%{transform:rotate(-27deg) translateY(-9px)}70%{transform:rotate(-14deg) translateY(-3px)}}
@keyframes zwcFlySwingL{0%{transform:rotate(0)}30%{transform:rotate(-22deg)}55%{transform:rotate(34deg)}75%{transform:rotate(12deg)}100%{transform:rotate(0)}}
@keyframes zwcFlySwingR{0%{transform:rotate(0)}30%{transform:rotate(22deg)}55%{transform:rotate(-34deg)}75%{transform:rotate(-12deg)}100%{transform:rotate(0)}}
@keyframes zwcFlyZap{0%{opacity:0;transform:translateY(7px) scale(.5)}25%{opacity:1;transform:translateY(0) scale(1.15)}100%{opacity:0;transform:scale(1)}}
.zwcFlyBlock{position:fixed;z-index:99998;pointer-events:none;transform-origin:center;filter:drop-shadow(0 0 6px #a855f7)}
.zwcFlyLand{animation:zwcFlyLand .32s cubic-bezier(.3,1.6,.5,1)}
@keyframes zwcFlyLand{0%{transform:translateY(-14px) scale(1.06,.9);filter:drop-shadow(0 0 0 #a855f7)}55%{transform:translateY(2px) scale(.98,1.04);filter:drop-shadow(0 0 9px #c084fc)}100%{transform:none;filter:none}}
#workspaceCanvas .scratch-block.zwcFlyWait,#workspaceCanvas .gw7-chip.zwcFlyWait{display:none!important}
#workspaceCanvas .zwcFlyHid{visibility:hidden!important}`;
const wait = ms => new Promise(r => setTimeout(r, ms)), by = id => document.getElementById(id);
let stopNow = null;
window.GW_CUSTOMIZE?.define('flying-spark', { css: CSS, on(k) { window.GW_SPARK_FLY = fly; k.undo(() => { stopNow?.(); delete window.GW_SPARK_FLY; by('zwcFlyer')?.remove(); }); } });

function fly(stacks) {   // true = he does it; false = the blocks just pop in as always
  const ws = by('workspaceCanvas'), all = []; (stacks || []).forEach(st => st.querySelectorAll('.scratch-block,.gw7-chip').forEach(b => all.push(b)));
  if (!all.length || !ws?.offsetParent || document.hidden || document.body.classList.contains('gw-calm')) return false;
  stopNow?.(); go(all, ws).catch(() => stopNow?.()); return true;
}
async function go(all, ws) {
  let over = false; const m = by('zwcFlyer') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'zwcFlyer', innerHTML: SVG })); m.setAttribute('aria-hidden', 'true'); m.className = '';
  const show = () => all.forEach(b => b.classList.remove('zwcFlyWait', 'zwcFlyHid', 'zwcFlyLand'));
  const stop = stopNow = () => { over = true; show(); document.querySelectorAll('.zwcFlyBlock').forEach(f => f.remove()); m.remove(); if (stopNow === stop) stopNow = null; };
  const gone = () => { if (!over && (document.hidden || !ws.offsetParent || !all.some(b => b.isConnected))) stop(); return over; };
  const flash = (c, ms) => { m.classList.remove(c); void m.offsetWidth; m.classList.add(c); setTimeout(() => m.classList.remove(c), ms); };
  all.forEach(b => b.classList.add('zwcFlyWait', 'zwcFlyHid'));
  const area = (by('workspace') || ws).getBoundingClientRect(), x = Math.max(4, Math.min(area.right - 120, area.left + 420)), y = area.top + 34;
  m.style.opacity = '1'; m.classList.add('gliding', 'arriving');
  await m.animate([{ translate: innerWidth + 16 + 'px ' + y + 'px' }, { translate: (innerWidth + x) / 2 + 'px ' + (y - 24) + 'px', offset: .4 }, { translate: x + 'px ' + y + 'px' }], { duration: 760, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }).finished;
  if (gone()) return; m.classList.remove('gliding', 'arriving'); m.classList.add('hover'); flash('skid', 460);
  const n = all.length, big = n > 25, half = Math.floor(n / 2), pace = n > 15 ? .7 : 1;
  for (let i = 0; i < n; i++) {
    if (gone()) return;
    const b = all[i], t = n > 1 ? i / (n - 1) : 0, spree = big && i >= half, right = spree || !(i % 2); if (spree) m.classList.add('spree');
    b.classList.remove('zwcFlyWait'); if (!b.isConnected) continue;
    try { b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch {}
    const to = b.getBoundingClientRect(), ms = Math.round((spree ? 210 - 95 * t : 560 - 340 * t) * pace);
    flash(right ? 'throwR' : 'throwL', spree ? 150 : 280 * pace); if (spree && i % 6 === 0) flash('sipping', 800); if (spree && i % 15 === 0) flash('zapping', 380); flash('toss', 500);
    const h = m.querySelector('.arm.' + (right ? 'r' : 'l') + ' .ball').getBoundingClientRect(), f = document.createElement('div'); f.className = 'zwcFlyBlock';
    const part = b.querySelector(':scope > .block-c-header') || b;
    f.style.cssText = `left:${Math.round(h.left)}px;top:${Math.round(h.top)}px;width:${Math.min(to.width, 160)}px;height:${Math.min(to.height, 40)}px;border-radius:6px;border:2px solid #fff8;background:${getComputedStyle(part).backgroundColor}`; document.body.append(f);
    const dx = to.left - h.left, dy = to.top - h.top, spin = spree ? 720 : 360;
    await f.animate([{ transform: 'rotate(-30deg) scale(.4)' }, { transform: `translate(${dx / 2}px,${dy / 2 - (spree ? 40 : 80)}px) rotate(${spin * .45}deg) scale(.85)`, offset: .5 }, { transform: `translate(${dx}px,${dy}px) rotate(${spin}deg)` }], { duration: ms, delay: spree ? 0 : 80, fill: 'backwards', easing: 'ease-in-out' }).finished.catch(() => {});
    f.remove(); if (over) return; b.classList.remove('zwcFlyHid'); b.classList.add('zwcFlyLand'); setTimeout(() => b.classList.remove('zwcFlyLand'), 340);
    await wait((spree ? 46 - 24 * t : 190 - 150 * t) * pace);
  }
  show(); m.classList.remove('spree', 'hover'); await wait(300); if (over) return; m.classList.add('thumbs'); await wait(650); if (over) return; m.classList.remove('thumbs'); m.classList.add('leaving'); await wait(680); stop();
}
})();
