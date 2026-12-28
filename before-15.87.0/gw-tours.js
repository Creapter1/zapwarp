/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 27 Dec 2026 (owner: "every mascot gives you a nice simple introduction on how everything works, so people know what they got into"):
   the mascots show new people around. G-Spark: the whole app and how blocks work. Graffy: Costumes. Grapher: Spark Studio (all three
   modes). The Song maker has its own tour (gw-songmaker.js, GW_SONG_TOUR); this file only starts it.
   Each one says hello by itself ONCE, the first time you open that place, and "No thanks" ends it. Again any time: More > Help & info,
   or the ? in Costumes, the Song maker and Spark Studio. A tour only points and explains: it never changes the project.
   A step = [what to point at, text, more]. "What" is one CSS selector or a list of them (one frame around all). Parts that are not
   on the screen are skipped. API: GW_TOURS.start(name), .end(), .names(), .seen(name). */
(() => {
  'use strict';
  if (window.GW_TOURS || window.gwPlayer || window.GW_FEATURE_OFF?.('tours')) return;
  const by = id => document.getElementById(id), KEY = 'gw-tours-seen';
  const G = { name: 'G-Spark', c: '#a78bfa', line: '#8b5cf6', img: 'site/mascots/G-Spark.svg' }, O = { name: 'Graffy', c: '#86efac', line: '#22c55e', img: 'site/mascots/Graffy.svg' }, D = { name: 'Grapher', c: '#fca5a5', line: '#ef4444', img: 'site/mascots/Grapher-the-DJ.svg' };
  const tab = id => () => by(id)?.click();
  // a small script made of three blocks; the lit one moves down, like the script runs
  const SCRIPT = '<div class="gwtr-s" aria-hidden="true"><i style="--b:#facc15;--t:#3b2f00">when <b class="fa-solid fa-flag"></b> clicked</i><i style="--b:#4c97ff">move 10 steps</i><i style="--b:#9966ff">say Hello!</i></div>';
  const TOURS = {
    welcome: { who: G, label: 'Welcome tour with G-Spark', icon: 'fa-hand', here: () => !!by('gwMainTabCode'), go: tab('gwMainTabCode'), steps: [
      ['', 'Hi, I\'m G-Spark. Welcome to ZapWarp! Here you make your own games, animations and music. You build them with blocks, so there is no code to type. Want a quick look around?'],
      ['#gw154StageFrame', 'This is the stage. Your game plays here.'],
      ['#panelSprites', 'These are your sprites, the characters and things in your game. Click one to work on it. The round G button adds a new one.'],
      ['#gwCategoryRail', 'Your blocks live here, sorted by colour. Click Motion, for example, to see the blocks that move a sprite.'],
      ['#workspace', 'Drag blocks here and snap them under each other. They run from top to bottom, one after the other:', { pic: SCRIPT }],
      [['#greenFlagBtn', '#stopBtn'], 'Start runs every script that begins with a green flag block. Stop ends them all.'],
      ['#gwSparkBtn', 'Stuck? Click me here and type what you want, like "make it jump". I add the blocks for you.'],
      [['#gwMainTabCostumes', '#gwMainTabSounds'], 'Draw in Costumes and make music in Sounds. My friends Graffy and Grapher say hello when you open them.'],
      ['#gwcSaveSb3', 'Save your project to your computer before you leave.'],
      ['', 'That\'s it! Drag your first block and press Start. You can see this again in More, under Help & info. Have fun!']] },
    costumes: { who: O, label: 'Costumes tour with Graffy', icon: 'fa-paintbrush', here: () => vis(by('gwCostumeStudio')), go: () => { by('gwMainTabCostumes')?.click(); by('gwCosTab-costumes')?.click(); }, steps: [
      ['', 'Hi, I\'m Graffy. Costumes are the pictures a sprite can wear. Change them quickly and your sprite walks, blinks or explodes. Want me to show you around?'],
      ['#gwCosList', 'All the costumes of this sprite. Click one to draw on it, and drag them to change the order.'],
      ['#gwFabCostume .gwfab-main', 'Point at me to add a costume: pick a ready one, paint a new one or upload a picture. Click me and tell me what to draw.'],
      ['#gwCosTools', 'Your drawing tools: select, reshape, brush, eraser, fill, text and shapes.'],
      ['#gwpeStyle', 'Pick the fill colour, the outline colour and how thick the outline is.'],
      ['#gwCostumeCanvasWrapV15', 'Draw here. The small cross in the middle is the point your sprite turns around.'],
      [['#gwCosUndo', '#gwCosRedo'], 'Undo and Redo, if you change your mind. Your drawing saves by itself in the project.'],
      ['#gwCosProps', 'Zoom, a grid, and Onion skin: it shows the costume before this one, so you can draw the next step of a movement.'],
      ['#gwCosTab-animation', 'Want smooth movement? Animation puts bones in your drawing and moves its arms and legs.'],
      ['#gwCosHelp', 'In the Code tab, "next costume" from Looks changes the picture. Click this ? to see me again. Have fun drawing!']] },
    song: { label: 'Song maker tour with Grapher', icon: 'fa-music', here: () => vis(by('gwArr')) && !!window.GW_SONG_TOUR, go: () => { by('gwMainTabSounds')?.click(); by('gwSndTab-song')?.click(); }, run: hello => window.GW_SONG_TOUR.start(hello), stop: () => window.GW_SONG_TOUR?.end() },
    spark: { who: D, label: 'Spark Studio tour with Grapher', icon: 'fa-bolt', here: () => vis(by('gwSpark3')) && !!view(), go: () => { by('gwMainTabSounds')?.click(); by('gwSndTab-instruments')?.click(); }, steps: () => STUDIO[view()] || STUDIO.simple }
  };
  const V = q => '#gwSpark3 .zs-v ' + q, END = ['#gwspHelp', 'Click the ? for all the details, or to take this tour again. Have fun!'];
  const MODES = [['.gwsh-mode', '.gwsh-kind'], 'Simple has squares to tap. Advanced has two bigger studios with tracks and a mixer. They all show the same music, so you can switch any time.'];
  const STUDIO = {
    simple: [['', 'Hi, I\'m Grapher, the DJ. In Spark Studio you write your own tune, note by note. Tap squares and it plays. Want me to show you how?'],
      [V('.zs-tabs'), 'First pick a part: Melody is the tune you sing along to. Backing, Bass, Drums and Fills play with it.'],
      ['#zsGrid', 'Tap a square for a note. Tap again for a louder one, and once more to take it away. It plays from left to right, and higher rows sound higher.'],
      [V('[data-act="hook"]'), 'No idea yet? Give me a hook fills in a tune you can change.'],
      ['#zsPick', 'Pick the sound that plays it, like a piano or a guitar.'],
      [V('.zs-lv'), 'How strong should it be? Every level can have its own notes, from Quiet to Extreme.'],
      [V('[data-act="make4"]'), 'Or let me make the other levels from the notes you have.'],
      [V('[data-act="play"]'), 'Press Play to hear all your parts together.'],
      [[V('[data-act="stop"]'), V('[data-act="only"]')], 'Stop ends it. Turn on the headphones to hear only the part you see.'],
      [V('[data-act="useAll"]'), 'Happy with it? This sends your parts to the Song maker, and the whole band plays your tune.'], MODES, END],
    easy: [['', 'Hi, I\'m Grapher. This is the Easy studio: tracks on top, notes below. Want me to show you how it works?'],
      ['#zsBody', 'Every row is a track. Click its name on the left to work on it. M mutes a track, and S plays only that one.'],
      ['#sp3EdWrap', 'The piano roll. Click to put a note, and drag its right edge to make it longer. Higher rows sound higher.'],
      [V('[data-act="tool"]'), 'Draw puts notes, Select moves them and Erase removes them.', { all: 1 }],
      ['#zsInsp', 'The sound of the track you picked. You can add a second sound that plays the same notes.'],
      [V('.zs-lv'), 'The 4 levels, from Quiet to Extreme. Every level can have its own notes.'],
      [[V('[data-act="play"]'), V('[data-act="stop"]'), V('[data-act="loop"]')], 'Play, Stop and Loop. The Space bar works too.'],
      ['#sp3MixBtn', 'The mixer sets how loud every track is.'],
      [V('.use'), 'This sends your tracks to the Song maker.'], MODES, END],
    hands: [['', 'Hi, I\'m Grapher. This is the Hands-on studio, the biggest one. You build a whole song from small pieces, called patterns. Want me to show you around?'],
      [V('.zs-notes'), 'Start here. Make a pattern: a short piece of music for one track.'],
      [V('.zs-song'), 'Then put your patterns on the song. Tap an empty place in the row of a track.'],
      [V('[data-act="arrange"]'), 'Or let me lay your patterns out as a song.'],
      ['#zsBrow', 'All the sounds: instruments, drum kits, melodies, your patterns and your own sounds. Tap one to use it, or drag it onto the song.'],
      ['#zsKnobs', 'Knobs change the sound of the track you picked. Drag one up or down. Double-click puts it back.'],
      ['#zsMix', 'The mixer sets how loud every track is.'],
      ['#zsFx', 'Add effects, like echo or a big room.'],
      [[V('[data-act="playSong"]'), V('[data-act="play"]'), V('[data-act="stop"]')], 'Song plays everything. Pattern plays only the piece you are working on.'],
      [V('[data-act="record"]'), 'Record what you play on the keys, or your voice on the My voice track.'],
      [V('[data-act="saveSong"]'), 'Save song puts the finished song in your sprite\'s sounds.'], MODES, END]
  };
  const view = () => [...document.querySelectorAll('#gwSpark3 .zs-v')].find(vis)?.dataset.v || '';

  let on = null;   // { key, T, steps, i, box, ring, last, timer, back }
  function vis(el) { if (!el || !el.isConnected || !el.getClientRects().length) return false; const r = el.getBoundingClientRect(); return r.width > 2 && r.height > 2 && getComputedStyle(el).visibility !== 'hidden'; }
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('gw-calm');
  const found = s => !s[0] ? [] : [].concat(s[0]).flatMap(q => s[2]?.all ? [...document.querySelectorAll(q)].filter(vis) : [[...document.querySelectorAll(q)].find(vis)]).filter(Boolean);
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; } };
  const seen = k => !!read()[k], mark = k => { try { localStorage.setItem(KEY, JSON.stringify({ ...read(), [k]: 1 })); } catch {} };

  // the part of the elements you can really see: a list inside a scrolling panel never gets a frame outside that panel
  function area(els) {
    let R = null;
    for (const el of els) { const b = el.getBoundingClientRect(); let l = b.left, t = b.top, r = b.right, d = b.bottom;
      for (let p = el, pos = getComputedStyle(el).position; pos !== 'fixed' && (p = p.parentElement) && p !== document.body;) { const s = getComputedStyle(p); pos = s.position; if (s.overflowX === 'visible' && s.overflowY === 'visible') continue; const q = p.getBoundingClientRect(); l = Math.max(l, q.left); t = Math.max(t, q.top); r = Math.min(r, q.right); d = Math.min(d, q.bottom); }
      l = Math.max(l, 0); t = Math.max(t, 0); r = Math.min(r, innerWidth); d = Math.min(d, innerHeight); if (r - l < 3 || d - t < 3) continue;
      R = R ? { l: Math.min(R.l, l), t: Math.min(R.t, t), r: Math.max(R.r, r), d: Math.max(R.d, d) } : { l, t, r, d }; }
    return R;
  }
  function css() { if (by('gwTourCss')) return; const s = document.createElement('style'); s.id = 'gwTourCss';
    s.textContent = '#gwTour{position:fixed;left:0;top:0;z-index:2147483001;width:340px;max-width:calc(100vw - 16px);box-sizing:border-box;padding:14px;border-radius:14px;background:#17142a;border:2px solid var(--ln);box-shadow:0 14px 40px rgba(0,0,0,.6);color:#f5f3ff;font:15px/1.5 system-ui,"Segoe UI",sans-serif;text-align:left}'
      + '#gwTour .hd{display:flex;align-items:center;gap:10px;margin:0 0 8px}#gwTour .hd img{width:46px;height:46px;object-fit:contain;flex:none;box-sizing:border-box;padding:4px;border-radius:12px;background:#ece9fb}#gwTour .hd b{color:var(--c);font-size:15px}#gwTour .hd span{color:#a1a1aa;font-size:13px}'
      + '#gwTour .x{margin-left:auto;width:32px;height:32px;flex:none;border-radius:8px;border:1px solid #3f3f46;background:#1f1b33;color:#e4e4e7;cursor:pointer}#gwTour p{margin:0 0 12px}#gwTour .ft{display:flex;gap:8px;justify-content:flex-end}'
      + '#gwTour .ft button{min-height:36px;padding:0 16px;border-radius:9px;border:1px solid #3f3f5a;background:#1f1b33;color:#f5f3ff;font:700 14px system-ui,"Segoe UI",sans-serif;cursor:pointer}#gwTour .ft .go{background:var(--ln);border-color:var(--ln);color:var(--gt)}#gwTour button:hover{filter:brightness(1.15)}#gwTour button:focus-visible{outline:2px solid #fff;outline-offset:2px}'
      + '#gwTour.hello{width:400px}#gwTour.hello .hd img{width:84px;height:84px;padding:7px;border-radius:18px}#gwTour.hello .hd b{font-size:19px}#gwTour.hello p{font-size:16px}'
      + '#gwTourRing{position:fixed;z-index:2147483000;pointer-events:none;border:3px solid #facc15;border-radius:12px;box-shadow:0 0 0 4px rgba(250,204,21,.22),0 0 18px rgba(250,204,21,.5);transition:left .22s,top .22s,width .22s,height .22s}'
      + '.gwtr-s{display:inline-flex;flex-direction:column;align-items:flex-start;margin:0 0 12px}.gwtr-s i{font:700 13px system-ui,"Segoe UI",sans-serif;padding:7px 12px;margin-top:2px;border-radius:7px;background:var(--b);color:var(--t,#fff);animation:gwtrs 2.4s infinite}.gwtr-s i:nth-child(2){animation-delay:.8s}.gwtr-s i:nth-child(3){animation-delay:1.6s}'
      + '@keyframes gwtrs{0%,30%{box-shadow:0 0 0 2px #fff}34%,100%{box-shadow:none}}@media (prefers-reduced-motion:reduce){.gwtr-s i{animation:none}#gwTourRing{transition:none}}body.gw-calm .gwtr-s i{animation:none}';
    document.head.appendChild(s); }
  function place(R) { // beside the framed part, never on top of it when there is room
    const b = on.box, w = b.offsetWidth, h = b.offsetHeight, W = innerWidth, H = innerHeight, g = 16;
    if (!R) { b.style.left = Math.max(8, (W - w) / 2) + 'px'; b.style.top = Math.max(8, (H - h) / 2) + 'px'; return; }
    const mx = Math.max(8, Math.min(W - w - 8, (R.l + R.r - w) / 2)), my = Math.max(8, Math.min(H - h - 8, (R.t + R.d - h) / 2));
    const spots = [[R.r + g, my], [R.l - w - g, my], [mx, R.d + g], [mx, R.t - h - g]], ok = spots.find(([x, y]) => x >= 8 && y >= 8 && x + w <= W - 8 && y + h <= H - 8);
    const p = ok || [Math.max(8, Math.min(W - w - 8, R.r - w - g)), Math.max(8, Math.min(H - h - 8, R.d - h - g))]; b.style.left = p[0] + 'px'; b.style.top = p[1] + 'px';
  }
  function follow() { // the frame stays on its part while things move, load or scroll
    if (!on) return; if (!on.T.here()) return end();
    const R = area(found(on.steps[on.i])), k = R ? [R.l, R.t, R.r, R.d, innerWidth, innerHeight].map(Math.round).join() : 'none' + innerWidth + innerHeight; if (k === on.last) return; on.last = k;
    if (R) Object.assign(on.ring.style, { left: R.l - 6 + 'px', top: R.t - 6 + 'px', width: R.r - R.l + 12 + 'px', height: R.d - R.t + 12 + 'px', display: 'block', boxSizing: 'border-box' }); else on.ring.style.display = 'none';
    place(R);
  }
  function show(i, dir) {
    if (!on) return; const n = on.steps.length; while (i > 0 && i < n && on.steps[i][0] && !found(on.steps[i]).length) i += dir || 1; if (i >= n) return end(); on.i = i = Math.max(0, i);
    const s = on.steps[i], b = on.box, first = i === 0, last = i === n - 1; b.classList.toggle('hello', first || (last && !s[0]));
    b.querySelector('[data-n]').textContent = first ? '' : i + ' / ' + (n - 1); b.querySelector('p').textContent = s[1]; b.querySelector('.pic').innerHTML = s[2]?.pic || '';
    const back = b.querySelector('[data-b]'), go = b.querySelector('[data-f]'); back.textContent = first ? 'No thanks' : 'Back'; go.textContent = first ? 'Show me' : last ? 'Done' : 'Next';
    found(s)[0]?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); on.last = ''; follow(); go.focus({ preventScroll: true });
  }
  function end() { if (!on) return; const o = on; on = null; clearInterval(o.timer); removeEventListener('keydown', key, true); removeEventListener('resize', follow); removeEventListener('scroll', follow, true); o.box.remove(); o.ring.remove(); if (o.back?.isConnected) o.back.focus?.({ preventScroll: true }); }
  function key(e) { if (!on) return; if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); return end(); }
    if (!on.box.contains(document.activeElement)) return; if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); show(on.i + 1, 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); if (on.i) show(on.i - 1, -1); } else if (e.key === ' ' || e.key === 'Enter') e.stopPropagation(); }
  function open(k, hello) {
    const T = TOURS[k]; end(); TOURS.song.stop(); window.GW_TUTORIAL?.stop?.(); mark(k); if (T.run) return T.run(hello); css();
    const box = document.createElement('div'), ring = document.createElement('div'); box.id = 'gwTour'; ring.id = 'gwTourRing'; ring.style.display = 'none'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', T.label); box.style.cssText = `--c:${T.who.c};--ln:${T.who.line};--gt:${T.who === O ? '#04240f' : '#fff'}`;
    box.innerHTML = `<div class="hd"><img src="${T.who.img}" alt=""><b>${T.who.name}</b><span data-n></span><button type="button" class="x" aria-label="Close the tour" title="Close the tour"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div><p aria-live="polite"></p><div class="pic"></div><div class="ft"><button type="button" data-b></button><button type="button" class="go" data-f></button></div>`;
    on = { key: k, T, steps: typeof T.steps === 'function' ? T.steps() : T.steps, i: 0, box, ring, last: '', back: document.activeElement };
    box.querySelector('.x').onclick = end; box.querySelector('[data-b]').onclick = () => on.i ? show(on.i - 1, -1) : end(); box.querySelector('[data-f]').onclick = () => show(on.i + 1, 1); box.querySelector('img').onload = () => { if (on) { on.last = ''; follow(); } };
    document.body.append(ring, box); addEventListener('keydown', key, true); addEventListener('resize', follow); addEventListener('scroll', follow, true); on.timer = setInterval(follow, 200); show(0, 1);
  }
  function start(k, n = 0) { const T = TOURS[k]; if (!T) return false; if (!n) T.go(); if (T.here()) setTimeout(() => T.here() && open(k), 120); else if (n < 40) setTimeout(() => start(k, n + 1), 200); return true; }

  // hello by itself, once for each place. Never over a dialog, a running game or another tour.
  const busy = () => !!on || !!by('gwTutorialCard') || !!document.querySelector('[aria-label="Song maker tour"]') || !!by('gwStartLoad') || document.fullscreenElement || [...document.querySelectorAll('[role="dialog"][aria-modal="true"],dialog[open],#gw8ImportBusy')].some(vis);
  const next = () => vis(by('gwSpark3')) ? 'spark' : vis(by('gwArr')) ? 'song' : vis(by('gwCostumeStudio')) ? 'costumes' : '';
  // phones see only a piece of the app at a time, so there the tours wait until you ask for one in More
  const phone = (() => { try { return window.parent !== window && !!window.parent.GW_PHONE; } catch { return false; } })();
  let wait = 0;
  function look(tries = 12) { clearTimeout(wait); if (phone) return; const k = next(); if (k && seen(k) || !tries) return; wait = setTimeout(() => { const q = next(); if (q && !seen(q) && TOURS[q].here() && !busy()) open(q, true); else look(tries - 1); }, 700); }
  document.addEventListener('click', e => { if (e.target.closest?.('[role="tab"],#gwMainTabs button,.gwsh-mode')) look(); });
  (function hello(n = 0) { // the first visit; a link that opens someone's project comes first
    if (phone || seen('welcome') || /scratch=|project=|#open|play/i.test(location.search + location.hash)) return;
    if (busy() || !by('gwMainTabCode') || document.hidden) return void (n < 600 && setTimeout(() => hello(n + 1), 500));
    setTimeout(() => { if (busy()) return hello(n + 1); if (next()) return mark('welcome'), look(); open('welcome'); }, 600);
  })();

  // ? in Costumes, "Show me around" in the two help panels, and the list in More > Help & info
  (function wire(n = 0) {
    const tabs = by('gwCosTabs'), first = by('gwUxTour-basics');
    if (tabs && !by('gwCosHelp')) { const b = document.createElement('button'); b.type = 'button'; b.id = 'gwCosHelp'; b.title = b.ariaLabel = 'Help: Graffy shows you around'; b.innerHTML = '<i class="fa-solid fa-circle-question" aria-hidden="true"></i>'; b.style.cssText = 'width:32px;height:32px;flex:none;border:0;border-radius:8px;background:transparent;color:#c4b5fd;font-size:16px;cursor:pointer'; b.onclick = () => start('costumes'); (by('gwCosTabNote') || tabs.lastElementChild).before(b); }
    if (first && !by('gwUxTour-welcome')) for (const k of Object.keys(TOURS)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'extra-menu-action'; b.id = 'gwUxTour-' + k; b.setAttribute('role', 'menuitem'); b.innerHTML = `<i class="fa-solid ${TOURS[k].icon}" aria-hidden="true"></i><span>${TOURS[k].label}</span>`;
      b.onclick = () => { by('extra-apps-dropdown')?.classList.add('hidden'); by('extra-menu-trigger')?.setAttribute('aria-expanded', 'false'); start(k); }; first.before(b); }
    if (!(by('gwCosHelp') && by('gwUxTour-welcome')) && n < 100) setTimeout(() => wire(n + 1), 300);
  })();
  document.addEventListener('click', e => { const b = e.target.closest?.('[data-gw-tour]'); if (b) start(b.dataset.gwTour); });
  window.GW_TOURS = { start, end, names: () => Object.keys(TOURS), seen, steps: k => { const s = TOURS[k]?.steps; return typeof s === 'function' ? s() : s; } };
})();
