/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* gw-spark-pro.js - Spark Studio, the "pro" layer (9 Dec 2026).
   Owner: "Spark Studio is already very advanced and very beautiful. Add some extra stuff to explain things, or a more professional
   style, kind of like FL Studio. Make it even better. Figure out what is useful and what is not."
   What it adds (FL Studio was the model; G-Warp keeps its own look - Spark Studio is red, the Song maker purple):
   - "What is this?": point at ANY control (Simple or Advanced) and the bar in the Spark Studio header says what it does, like FL's
     hint bar. The "?" button there turns it off / on.
   - Velocity: every note can be played softer or harder. A velocity lane under the piano roll: drag the bars (picked notes only,
     if you picked some). Softer notes are drawn paler. 1 = exactly as loud as before, so old music sounds the same.
   - Snap + Quantize (Q): where new / moved notes may start (1/16 ... a bar); Quantize puts the picked notes (or the track) on it.
   - Ghost notes (G): the other tracks' notes faintly behind the piano roll, so a bass fits the melody.
   - Mixer (F9): big faders with live level meters, pan, echo, mute / solo for every track, the voice and a master fader.
   - Pattern tools: "Double" makes the pattern twice as long (every track copied into the new half); right-click a track:
     copy / paste its pattern into another track, or clear it.
   - Position display (bar : beat : step) and a "Keys" list of every keyboard shortcut.
   26 Dec 2026: works for the new Easy and Hands-on studios (gw-spark-studio.js draws the buttons and calls the functions here), help for
   all three, no timers any more (the meters move only while music plays), and velocity now also plays in the Song maker.
   Safe: every hook is wrapped so a problem here can't stop the studio. Kill switch: localStorage['gwarp-off-sparkpro'] = '1'. API: window.GW_SPARK_PRO. */
(function () {
  'use strict';
  try { if (localStorage.getItem('gwarp-off-sparkpro') === '1') return; } catch (e) {}
  if (window.GW_SPARK_PRO) return;
  var by = function (id) { return document.getElementById(id); };
  var S3 = function () { return window.GW_SPARK3; };
  var PK = 'gw-spark-pro', pref = { snap: 1, ghost: true, hints: true };
  try { var o = JSON.parse(localStorage.getItem(PK) || 'null'); if (o) { pref.snap = [1, 2, 4, 8, 16].indexOf(+o.snap) >= 0 ? +o.snap : 1; pref.ghost = o.ghost !== false; pref.hints = o.hints !== false; } } catch (e) {}
  function savePref() { try { localStorage.setItem(PK, JSON.stringify(pref)); } catch (e) {} }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var CSS = '#gwSpark3 .sp3-mixer{display:flex;gap:6px;padding:8px 10px;border-bottom:1px solid var(--line);overflow-x:auto;overflow-y:hidden;flex:none;height:270px}'
    + '#gwSpark3 .sp3-mx{flex:1 0 78px;max-width:120px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:5px 4px 6px;border-top:3px solid var(--c);border-radius:7px;background:#19192f;min-height:0}#gwSpark3 .sp3-mx.master{--c:#fff}'
    + '#gwSpark3 .sp3-mx b{font-size:11.5px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}#gwSpark3 .sp3-mx b i{color:var(--c);margin-right:5px}'
    + '#gwSpark3 .sp3-mx>*{flex:none}#gwSpark3 .sp3-mx .fz{flex:1 1 auto;min-height:30px;display:flex;gap:5px;align-items:stretch;justify-content:center}'
    + '#gwSpark3 .sp3-mx canvas{width:9px;height:100%;border-radius:2px;background:#0a0a14;display:block}'
    + '#gwSpark3 .sp3-mx input.fader{writing-mode:vertical-lr;direction:rtl;width:18px!important;height:100%!important;margin:0;accent-color:#fff;cursor:ns-resize}'
    + '#gwSpark3 .sp3-mx .val{font:700 10.5px ui-monospace,Consolas,monospace;color:var(--sub)}'
    + '#gwSpark3 .sp3-mx .kn{display:flex;align-items:center;gap:3px;font-size:10px;color:var(--sub);grid-auto-flow:column}#gwSpark3 .sp3-mx .kn input{width:50px}'
    + '#gwSpark3 .sp3-mx .ms{display:flex;gap:3px}#gwSpark3 .sp3-mx .ms button{height:22px;width:24px;padding:0;font-size:11px;font-weight:800}#gwSpark3 .sp3-mx .ms button.m[aria-pressed=true]{background:#7f1d1d}#gwSpark3 .sp3-mx .ms button.s[aria-pressed=true]{background:#713f12;border-color:#facc15}'
    /* the small mixer of the Hands-on studio: thin strips with a number, M and S (pan and echo are in the Easy studio's mixer and Effects) */
    + '#gwSpark3 .sp3-mixer.mini{height:205px;padding:0 0 4px;gap:4px;border:0}#gwSpark3 .mini .sp3-mx{flex:1 0 29px;padding:4px 1px;gap:3px;max-width:46px;border-radius:5px}#gwSpark3 .mini .sp3-mx b{font-size:10.5px}#gwSpark3 .mini .sp3-mx b i{display:none}#gwSpark3 .mini .sp3-mx .fz{gap:1px}#gwSpark3 .mini .sp3-mx .kn,#gwSpark3 .mini .sp3-mx .val{display:none}#gwSpark3 .mini .sp3-mx .ms{flex-direction:column}#gwSpark3 .mini .sp3-mx .ms button{height:18px;font-size:10px;border-radius:5px;padding:0!important}#gwSpark3 .mini .sp3-mx canvas{width:7px}#gwSpark3 .mini .sp3-mx input.fader{width:15px!important}'
    + '#gwSparkHost .sp3-pop{position:absolute;z-index:50;min-width:250px;max-width:340px;background:#17172c;border:1px solid var(--line2);border-radius:10px;box-shadow:0 16px 40px #000c;padding:10px 12px;font-size:12px;overflow:auto}'
    + '#gwSparkHost .sp3-pop h4{margin:0 0 6px;font-size:13px;color:#fff}#gwSparkHost .sp3-pop table{border-collapse:collapse;width:100%}#gwSparkHost .sp3-pop td{padding:2px 4px;vertical-align:top}#gwSparkHost .sp3-pop td:first-child{white-space:nowrap;color:#fff;font-weight:700}'
    + '#gwSparkHost .sp3-pop kbd{font:600 11px ui-monospace,monospace;background:#0a0a14;border:1px solid #33334f;border-radius:4px;padding:0 4px}'
    + '#gwSparkHost .sp3-menu{position:absolute;z-index:60;background:#17172c;border:1px solid var(--line2);border-radius:10px;box-shadow:0 12px 30px #000a;padding:4px;display:flex;flex-direction:column;min-width:210px}'
    + '#gwSparkHost .sp3-menu button{justify-content:flex-start;border-color:transparent;background:none}#gwSparkHost .sp3-menu button:is(:hover,:focus-visible){background:#2a1424}'
    + '#gwspHint{position:absolute;display:flex;align-items:center;gap:8px;padding:0 10px;border-radius:8px;background:#1d1226;border:1px solid #5b2130;color:#e7e7f5;font:12.5px/1.3 Inter,system-ui,sans-serif;pointer-events:none;overflow:hidden;white-space:nowrap;z-index:3}'
    + '#gwspHint i{color:#f87171}#gwspHint b{color:#fff;flex:none}#gwspHint span{overflow:hidden;color:#cfcfe6;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.2;font-size:12px}'
    /* 14 Dec: the help panel */
    + '#gwspHelpPop{position:fixed;z-index:950;overflow:auto;padding:10px 14px 14px;border:1px solid #ef4444;border-radius:12px;background:#12121f;color:#e5e7eb;box-shadow:0 18px 44px rgba(0,0,0,.6);font:13px/1.45 Inter,system-ui,sans-serif;text-align:left;box-sizing:border-box}'
    + '#gwspHelpPop[hidden]{display:none}#gwspHelpPop:focus{outline:none}#gwspHelpPop [hidden]{display:none}'
    + '#gwspHelpPop .t{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin:0 0 8px}#gwspHelpPop .t b{font:800 15px Inter,system-ui,sans-serif;color:#fff;margin-right:auto}'
    + '#gwspHelpPop .tabs{display:flex;gap:4px;padding:3px;border:1px solid #3b3b60;border-radius:9px}'
    + '#gwspHelpPop .tabs button{border:0;border-radius:7px;padding:5px 12px;background:transparent;color:#cfcfe6;font:700 12.5px Inter,system-ui,sans-serif;cursor:pointer}'
    + '#gwspHelpPop .tabs button[aria-selected="true"]{background:#dc2c3e;color:#fff}'
    + '#gwspHelpPop .x{flex:none;width:30px;height:30px;border-radius:8px;border:1px solid #3b3b60;background:#15152a;color:#cfcfe6;cursor:pointer}#gwspHelpPop .x:hover{border-color:#ef4444;color:#fff}'
    + '#gwspHelpPop .tour{padding:6px 12px;border-radius:8px;border:1px solid #ef4444;background:#1f1b33;color:#fff;font:700 12.5px Inter,system-ui,sans-serif;cursor:pointer}#gwspHelpPop .hints{display:flex;align-items:center;gap:8px;margin:0 0 10px;padding:7px 10px;border-radius:9px;background:#1a1a2e;color:#cfcfe6;font-weight:700;cursor:pointer}'
    + '#gwspHelpPop .hints input{accent-color:#ef4444;width:16px;height:16px;margin:0}'
    + '#gwspHelpPop .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px}#gwspHelpPop .grid[hidden]{display:none}'
    + '#gwspHelpPop section{padding:9px 11px;border:1px solid #2a2a48;border-radius:10px;background:#16162a}#gwspHelpPop section.wide{grid-column:1/-1}'
    + '#gwspHelpPop h4{margin:0 0 4px;font:700 13.5px Inter,system-ui,sans-serif;color:#fca5a5}'
    + '#gwspHelpPop p{margin:0;color:#d4d4e8}#gwspHelpPop button:focus-visible,#gwspHelpPop input:focus-visible{outline:2px solid #4ade80;outline-offset:2px}';

  /* ---------- "What is this?" - one line per control ---------- */
  var HELP = [ /* 26 Dec 2026: buttons, lists and sliders say it in their own tooltip; this list is for the drawn parts */
    ['.zs-grid .zs-c', 'Square', 'Tap = a note, tap again = louder, once more = off. Hold or drag to the right = longer. Higher rows = higher notes.'],
    ['.sp3-lcd', 'Position', 'Where the play line is: bar : beat : step.'],
    ['.zs-chips', 'Levels', 'Lit = this track has notes at that level: Quiet, Mid, Intense, Extreme.'],
    ['canvas.sp3-lane', 'Track overview', 'Every note of this track at this level. Click to edit it.'],
    ['#sp3Kb', 'Keyboard', 'Click a key to hear that note. The song\'s key is shaded.'],
    ['#sp3Ed', 'Piano roll', 'Each row is a note (high at the top), each column a moment. Faint = the level below, bright = what this level adds.'],
    ['#sp3Vel', 'Velocity', 'How hard each note is played: drag a bar up = louder, down = softer.'],
    ['#zsSong', 'Song timeline', 'Tap an empty place = put the pattern there. Drag a block = move it, its right edge = stretch it. Click a section name to change it.'],
    ['#zsAuto', 'Automation', 'Tap = a point, drag it. The line changes the sound during the song.'],
    ['.sp3-mx input.fader', 'Fader', 'Drag up = louder, down = softer.'],
    ['.sp3-mx canvas', 'Level meter', 'How loud this track plays right now. Red at the top = too loud.'],
    ['.sp3-mx input.mpan', 'Pan', 'Left or right speaker.'],
    ['.sp3-mx input.mecho', 'Echo', 'How much echo this track gets.'],
    ['.sp3-mx.master', 'All', 'The volume of the whole mix.']
  ];
  var hint = null, head = null;
  /* ---------- 14 Dec (owner: "Spark Studio needs a full explanation, the ? should work properly"): the ? opens a help panel that
     explains everything, Simple and Advanced. The point-and-explain bar stays: its switch is in the panel. ---------- */
  var LVHELP = ['The 4 levels', 'Quiet, Mid, Intense and Extreme are the same as the energy in the Song maker. Pick a level, then change the notes: that level gets its own. A level you never touched follows the one below it, so if you only make one set of notes it plays everywhere. In the Song maker each part of the song plays the level of its energy.'];
  var HELPDOC = {
    simple: [
      ['How do I start?', 'Pick a part at the top: Melody, Backing, Bass, Drums, Fills or Voice. Tap squares to add notes (or press Give me a hook), then press Play. When you like it, press Use all in Song maker.'],
      ['The squares', 'Each column is a 16th note, played from left to right. Each row is a note of the song\'s key: Do at the bottom, up to the next Do at the top, so they always fit. For Drums and Fills each row is a drum. Tap = note, tap again = louder (a white dot), once more = off. Hold the square, or drag to the right, for a longer note.'],
      LVHELP,
      ['Make all 4 levels for me', 'Builds the other levels from the one you see: fewer notes for the quieter ones; octaves, echoes and extra hits for the stronger ones. Change anything after it. Undo takes it back.'],
      ['Sounds and ideas', 'Tap a sound on the left to use and hear it; the + adds a second and a third that play the same notes. Start from an idea (or a beat) fills the squares with a ready pattern. Change it a little moves a few notes.'],
      ['The other buttons', 'Undo and Redo, Loop, the length (2 to 16 bars, with a page for every 2 bars) and the speed. Hold notes makes every note last until the next one. Save melody keeps a tune in My melodies. The headphones play only the part you see.'],
      ['Voice', 'Press Record and sing, rap or talk into the microphone. It plays with the other parts. Save it as a sound to keep it: the recording itself is not saved in the project.'],
      ['Working with the Song maker', 'Use all in Song maker sends every part with notes; empty parts stay the Song maker\'s own. Song so far shows how strong each part of that song is: click one to write its level. In the Song maker, the sound list of a row has a Spark Studio button that opens that row here.', 1]
    ],
    easy: [
      ['How do I start?', 'Click a track on the left: Melody, Backing, Bass, Drums or Fills. With Draw, click in the piano roll below to add notes. Press Play or the Space bar. Use in Song maker puts your tracks in the song.'],
      LVHELP,
      ['Faint and bright notes', 'Faint notes are the same as in the level below. Bright notes, in the colour of the level, are what this level adds. Dashed notes are in the level below, but not in this one. Copy from starts a level with the notes of the one below it. Same at all 4 levels makes one set of notes again. The 4 little bars next to a track show which levels have notes.'],
      ['Build it up', 'Fills the higher levels from the notes that are there, for every track: each level keeps the notes below it and adds more. It uses only notes of the song\'s key.'],
      ['The piano roll', 'Each row is a note, high notes at the top; click a key on the left to hear it. Click the ruler above the tracks to move the play line. Velocity, at the bottom: drag a bar up for a louder note, down for a softer one.'],
      ['Tools', 'Draw (D): click for a note, drag for many, drag a note to move it, drag its right edge to make it longer; the right button removes it. Select (S): drag a box around notes, then drag them, use the arrow keys, Delete, or Ctrl+C and Ctrl+V. Erase (E): drag over notes. Scale only hides the notes that do not fit the key.'],
      ['More tools', 'Paint, Snap (where notes may start) and Quantize, the other tracks behind the notes, pitch, Repeat bars 1-2, Double, swing, the metronome, zoom, every keyboard shortcut, From Song maker, Last session and Save as a sound.'],
      ['Tracks and mixer', 'M mutes a track, S solos it. The box on the left has the sounds (up to 3 at once), volume, pan and echo. Mixer (F9) shows big faders with level meters. Right-click a track to copy, paste or clear its notes.']
    ],
    hands: [
      ['How do I start?', 'Make patterns in the box at the bottom, then put them on the song timeline: tap an empty place in the row of a track. Or press Arrange it for me. Song plays the whole song, Pattern only the one you edit.'],
      ['Song timeline', 'Drag a block to move it, drag its right edge to stretch it (it repeats), right-click to remove it. Copy, Split and Delete work on the picked block. Click a section name (Intro, Verse, Drop...) to change its name, length and level: the blocks under it play that level.'],
      ['Patterns', 'Every track can have more patterns: My patterns, New pattern. Each pattern has its own 4 levels. Tap a pattern to edit it, or drag it onto the song.'],
      LVHELP,
      ['Beat steps, Piano roll, Automation', 'Beat steps are big squares, one bar at a time. The piano roll has every note, plus Chop (short pieces), Slide (glide from the note before) and Chords. Automation draws a line over the song: a filter that opens into the drop, a volume that fades, more echo.'],
      ['Knobs, mixer and effects', 'The knobs change the sound of the picked track: drag up or down, double-click = as it was. The mixer has a fader, M and S for every track. Add an effect: echo, room, tone, chorus, lo-fi, low cut, punch or phone.'],
      ['Sounds', 'On the left: instruments, drum kits, all ready melodies, your patterns, effects and your own sounds. Tap to use it on the picked track, or drag it onto the song. The + next to My sounds adds a file; any sound of your sprites works as an instrument too.'],
      ['Record and Play with keys', 'Play with keys opens a piano; the computer keys A to ; play it, Z and X change the octave. Record plays the pattern with a click and writes what you play, in time. On the Voice row it records the microphone.'],
      ['Extra tracks', 'Add up to 16 tracks. The Song maker has 5 rows, so extra tracks, the timeline, effects and your own sounds play here and in Save song, which makes one finished sound for your sprite.', 1]
    ]
  }, MODES = [['simple', 'Simple'], ['easy', 'Easy studio'], ['hands', 'Hands-on studio']];
  function helpMode() { var s = st(); return s ? s.view : 'simple'; }
  function helpTab(m) {
    var p = by('gwspHelpPop'); if (!p) return;
    [].forEach.call(p.querySelectorAll('[data-h]'), function (b) { var on = b.getAttribute('data-h') === m; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
    [].forEach.call(p.querySelectorAll('[data-for]'), function (g) { g.hidden = g.getAttribute('data-for') !== m; });
  }
  function helpPlace() {
    var p = by('gwspHelpPop'), b = by('gwspHelp'); if (!p || p.hidden || !b) return;
    var r = b.getBoundingClientRect(), W = Math.min(760, innerWidth - 24), L = Math.max(12, Math.min(r.right - W, innerWidth - W - 12)), T = Math.max(12, r.bottom + 8);
    if (innerHeight - T < 280) T = Math.max(12, innerHeight - 12 - Math.min(innerHeight - 24, 560)); /* little room under the ?: lift it */
    p.style.width = W + 'px'; p.style.left = L + 'px'; p.style.top = T + 'px'; p.style.maxHeight = (innerHeight - T - 12) + 'px';
  }
  function helpBuild() {
    var p = by('gwspHelpPop'); if (p) return p;
    var sec = function (L) { return L.map(function (q) { return '<section' + (q[2] ? ' class="wide"' : '') + '><h4>' + esc(q[0]) + '</h4><p>' + esc(q[1]) + '</p></section>'; }).join(''); };
    p = document.createElement('div'); p.id = 'gwspHelpPop'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Spark Studio help'); p.tabIndex = -1; p.hidden = true;
    p.innerHTML = '<div class="t"><b>Spark Studio help</b><div class="tabs" role="tablist" aria-label="Help for">'
      + MODES.map(function (m) { return '<button type="button" role="tab" data-h="' + m[0] + '" aria-controls="gwspHelp_' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div>'
      + (window.GW_TOURS ? '<button type="button" class="tour" data-gw-tour="spark">Show me around</button>' : '')
      + '<button type="button" class="x" aria-label="Close help" title="Close"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div>'
      + '<label class="hints"><input type="checkbox"> Explain each button when I point at it (in the bar at the top)</label>'
      + MODES.map(function (m) { return '<div class="grid" id="gwspHelp_' + m[0] + '" data-for="' + m[0] + '" role="tabpanel" aria-label="' + m[1] + '">' + sec(HELPDOC[m[0]]) + '</div>'; }).join('');
    document.body.appendChild(p);
    p.addEventListener('click', function (e) { var t = e.target.closest('[data-h]'); if (t) helpTab(t.getAttribute('data-h')); if (e.target.closest('.x,.tour')) helpShow(false, true); });
    p.addEventListener('keydown', function (e) {
      e.stopPropagation(); /* the studio's keys (Space = play...) wait while the help is open */
      if (e.key === 'Escape') helpShow(false, true);
      else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && e.target.closest('[data-h]')) { var i = MODES.findIndex(function (x) { return x[0] === e.target.getAttribute('data-h'); }), m = MODES[(i + (e.key === 'ArrowRight' ? 1 : 2)) % 3][0]; helpTab(m); p.querySelector('[data-h="' + m + '"]').focus(); }
    });
    var cb = p.querySelector('.hints input');
    cb.addEventListener('change', function () { pref.hints = cb.checked; savePref(); var host = by('gwSparkHost'); if (host) host.classList.toggle('gwsp-hints', pref.hints); showHint(pref.hints ? { n: 'What is this?', t: 'Point at any button and this bar tells you what it does.' } : null); });
    document.addEventListener('pointerdown', function (e) { if (!p.hidden && !(e.target.closest && e.target.closest('#gwspHelpPop,#gwspHelp'))) helpShow(false); }, true);
    addEventListener('resize', helpPlace); document.addEventListener('scroll', helpPlace, { capture: true, passive: true });
    return p;
  }
  function helpShow(open, back) {
    var b = by('gwspHelp'), p = helpBuild(); if (!b) return;
    if (open === undefined) open = p.hidden;
    p.hidden = !open; b.setAttribute('aria-expanded', String(open));
    if (open) { p.querySelector('.hints input').checked = !!pref.hints; helpTab(helpMode()); helpPlace(); p.focus({ preventScroll: true }); }
    else if (back) b.focus();
  }
  function hintFor(t, host) {
    if (t && t.closest && t.closest('#gwspHelp')) return null; /* 14 Dec: the ? stays visible when you point at it */
    for (var a = t; a && a !== host && a.nodeType === 1; a = a.parentElement) {
      for (var i = 0; i < HELP.length; i++) { try { if (a.matches(HELP[i][0])) return { n: HELP[i][1], t: HELP[i][2] }; } catch (e) {} }
      var ti = a.getAttribute('title'); if (ti && /^(BUTTON|SELECT|INPUT|CANVAS|LABEL|A|SPAN)$/.test(a.tagName)) return { n: a.getAttribute('aria-label') || (a.tagName !== 'LABEL' && (a.textContent || '').trim().slice(0, 30)) || (a.querySelector && a.querySelector('[aria-label]') || a).getAttribute('aria-label') || 'This', t: ti };
    }
    return null;
  }
  function showHint(h) {
    if (!hint || !head) return;
    if (!h || !pref.hints) { hint.hidden = true; return; }
    /* the widest empty stretch of the header (the help line there is hidden in a small window) - nothing gets covered */
    var hb = head.getBoundingClientRect(), xs = [], gap = [0, 0];
    [].forEach.call(head.children, function (c) { if (c === hint) return; var r = c.getBoundingClientRect(); if (r.width && r.height) xs.push([r.left - hb.left, r.right - hb.left]); });
    xs.sort(function (a, b) { return a[0] - b[0]; }); var x0 = 4;
    xs.concat([[hb.width - 4, hb.width]]).forEach(function (r) { if (r[0] - x0 > gap[1] - gap[0]) gap = [x0, r[0]]; x0 = Math.max(x0, r[1]); });
    var L = gap[0] + 6, Rr = hb.width - gap[1] + 6;
    if (gap[1] - gap[0] < 200) { L = 6; Rr = 6; }
    hint.style.left = L + 'px'; hint.style.right = Rr + 'px'; hint.style.top = '5px'; hint.style.bottom = '5px';
    hint.innerHTML = '<i class="fa-solid fa-circle-info" aria-hidden="true"></i><b>' + esc(h.n) + '</b><span>' + esc(h.t) + '</span>';
    hint.title = h.n + ': ' + h.t; hint.hidden = false;
  }
  function hostSetup() {
    var host = by('gwSparkHost'); head = host && host.querySelector('.gwsh-head'); if (!head || by('gwspHint')) return !!head;
    hint = document.createElement('div'); hint.id = 'gwspHint'; hint.hidden = true; hint.setAttribute('aria-hidden', 'true'); head.appendChild(hint);
    var b = document.createElement('button'); b.type = 'button'; b.id = 'gwspHelp'; b.className = 'gwsh-help'; b.textContent = '?';
    b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'gwspHelpPop'); b.setAttribute('aria-label', 'Spark Studio help'); b.title = 'Help: how everything in Spark Studio works';
    host.classList.toggle('gwsp-hints', pref.hints);
    b.addEventListener('click', function () { helpShow(); }); helpBuild();
    (head.querySelector('.gwsh-kind') || head).after(b);
    host.addEventListener('pointerover', function (e) { showHint(hintFor(e.target, host)); });
    host.addEventListener('focusin', function (e) { showHint(hintFor(e.target, host)); });
    host.addEventListener('pointerleave', function () { showHint(null); });
    return true;
  }

  /* ---------- Advanced: the extra controls ---------- */
  function st() { return S3() && S3().state; }
  function say(m) { try { S3().say ? S3().say(m) : (by('sp3Status').textContent = m); } catch (e) {} }
  function steps() { var s = st(); return s ? s.bars * 16 : 32; }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function picked() { var s = st(), N = s.T[s.sel].notes; return s.pick.size ? N.filter(function (x) { return s.pick.has(x); }) : N; }
  function push(tag) { try { S3().push(tag); } catch (e) {} }
  function redraw() { try { S3().draw(); } catch (e) {} }
  function quantize() {
    var s = st(), t = S3().tracks.filter(function (x) { return x.id === s.sel; })[0], L = picked(), q = s.snap || 1;
    if (!L.length) return say('Draw some notes first.');
    if (q <= 1) return say('The notes are already on the 1/16 grid. Pick a bigger Snap (like 1/8 or Beat), then Quantize lines them up on it.');
    var moved = L.filter(function (x) { var len = t.drum ? 1 : x.l, ns = Math.max(0, Math.min(steps() - len, Math.round(x.s / q) * q)); return ns !== x.s; });
    if (!moved.length) return say('Every note is already on the ' + SNAPS[q] + ' grid.');
    push(); moved.forEach(function (x) { var len = t.drum ? 1 : x.l; x.s = Math.max(0, Math.min(steps() - len, Math.round(x.s / q) * q)); });
    if (t.drum) { var seen = {}; s.T[s.sel].notes = s.T[s.sel].notes.filter(function (x) { var k = x.s + ':' + x.k; if (seen[k]) return false; seen[k] = 1; return true; }); }
    redraw(); say('Quantized ' + moved.length + ' note' + (moved.length > 1 ? 's' : '') + ' to ' + SNAPS[q] + '.');
  }
  function double() {
    var s = st(); if (s.bars >= 16) return say('The pattern is already 16 bars long - the longest it can be.');
    var n = steps(), any = false; push();
    S3().tracks.forEach(function (t) { var N = s.T[t.id].notes, add = N.filter(function (x) { return x.s < n; }).map(function (x) { var c = {}; for (var k in x) c[k] = x[k]; c.s = x.s + n; return c; }); if (add.length) any = true; s.T[t.id].notes = N.concat(add); });
    s.bars *= 2; try { S3().syncUI(); } catch (e) {} redraw(); say('The pattern is ' + s.bars + ' bars long now' + (any ? ', every track copied into the new half.' : '.'));
  }
  var SNAPS = { 1: '1/16', 2: '1/8', 4: 'beat', 8: 'half bar', 16: 'bar' }, SHORT = { 1: '1/16', 2: '1/8', 4: 'Beat', 8: '1/2 bar', 16: 'Bar' };
  function addControls(R) { /* 26 Dec 2026: the buttons themselves are in gw-spark-studio.js; here are the keys of these tools */
    if (R.dataset.gwPro) return; R.dataset.gwPro = '1'; var s = st(); if (s) { s.snap = pref.snap; s.ghost = pref.ghost; }
    var typing = function (e) { return /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || s.keys || s.view === 'simple'; };
    R.addEventListener('keydown', function (e) {
      if (typing(e) || e.ctrlKey || e.metaKey || e.altKey) return;
      var k = e.key;
      if (k === 'q' || k === 'Q') { e.preventDefault(); e.stopPropagation(); quantize(); }
      else if (k === 'g' || k === 'G') { e.preventDefault(); e.stopPropagation(); toggleGhost(); }
      else if (k === 'F9' && s.view === 'easy') { e.preventDefault(); e.stopPropagation(); S3().act('mixer'); }
      else if (k === '?') { e.preventDefault(); e.stopPropagation(); keysPop(by('sp3KeysBtn')); }
    });
    /* Alt + up / down: the picked notes (or the whole track) 10% louder / softer */
    R.addEventListener('keydown', function (e) {
      if (!e.altKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') || typing(e)) return;
      e.preventDefault(); e.stopPropagation(); var L = picked(); if (!L.length) return say('Draw some notes first.');
      push('vel'); var d = e.key === 'ArrowUp' ? 0.1 : -0.1; L.forEach(function (x) { x.v = Math.round(Math.max(0.05, Math.min(1, (x.v == null ? 1 : x.v) + d)) * 100) / 100; });
      redraw(); say('Velocity ' + Math.round((L[0].v) * 100) + '%' + (L.length > 1 ? ' (' + L.length + ' notes)' : '') + '.');
    }, true);
    document.addEventListener('pointerdown', function (e) { var m = by('sp3Menu'); if (m && !m.contains(e.target)) m.remove(); var p = by('sp3KeysPop'); if (p && !p.contains(e.target) && !(e.target.closest && e.target.closest('#sp3KeysBtn'))) { p.remove(); var b = by('sp3KeysBtn'); b && b.setAttribute('aria-expanded', 'false'); } }, true);
  }
  function toggleGhost() { pref.ghost = !pref.ghost; savePref(); var s = st(); if (s) s.ghost = pref.ghost; var b = by('sp3Ghost'); b && b.setAttribute('aria-pressed', String(pref.ghost)); redraw(); say(pref.ghost ? 'Ghost notes on: the other tracks show faintly.' : 'Ghost notes off.'); }
  function keysPop(btn) {
    var old = by('sp3KeysPop'); if (old) { old.remove(); btn && btn.setAttribute('aria-expanded', 'false'); return; }
    var R = by('gwSparkHost'), v = by('gwSpark3'); if (!R) return; if (!btn || !btn.offsetParent) btn = v.querySelector('.zs-v:not([hidden]) .sp3-lcd') || v; /* the More tools row is closed */
    var K = [['Space', 'Play / stop'], ['D P E S', 'Draw, Paint, Erase, Select tool'], ['Q', 'Quantize'], ['G', 'Ghost notes on / off'], ['F9', 'Mixer'], ['Ctrl+Z / Ctrl+Y', 'Undo / Redo'], ['Ctrl+A', 'Pick every note'], ['Ctrl+C / Ctrl+V', 'Copy / paste notes'], ['Ctrl+D', 'Duplicate the picked notes'], ['Delete', 'Remove the picked notes'], ['Arrow keys', 'Move the picked notes (Shift = more)'], ['Alt+Up / Alt+Down', 'Picked notes louder / softer (velocity)'], ['Esc', 'Unpick'], ['Right button', 'Remove notes'], ['?', 'This list']];
    var p = el('<div class="sp3-pop" id="sp3KeysPop" role="dialog" aria-label="Keyboard shortcuts"><h4>Keyboard shortcuts</h4><table>' + K.map(function (k) { return '<tr><td>' + k[0].split(' / ').map(function (x) { return '<kbd>' + esc(x) + '</kbd>'; }).join(' / ') + '</td><td>' + esc(k[1]) + '</td></tr>'; }).join('') + '</table></div>');
    R.appendChild(p);
    var rb = R.getBoundingClientRect(), bb = btn.getBoundingClientRect(), T = Math.max(8, Math.min(bb.bottom - rb.top + 6, rb.height - p.offsetHeight - 8)); p.style.maxHeight = (rb.height - 16) + 'px'; p.style.top = T + 'px'; p.style.left = Math.max(6, Math.min(rb.width - p.offsetWidth - 8, bb.left - rb.left)) + 'px';
    if (btn.id === 'sp3KeysBtn') btn.setAttribute('aria-expanded', 'true'); p.tabIndex = -1; p.focus({ preventScroll: true }); p.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); p.remove(); btn.focus({ preventScroll: true }); } });
  }
  var clip = null;
  function trackMenu(id, x, y) {
    var old = by('sp3Menu'); if (old) old.remove();
    var s = st(), T = S3().tracks, t = T.filter(function (q) { return q.id === id; })[0]; if (!t) return;
    var m = el('<div class="sp3-menu" id="sp3Menu" role="menu" aria-label="' + esc(t.name) + ' pattern"></div>');
    function item(icon, text, fn, off) { var b = el('<button type="button" role="menuitem"' + (off ? ' disabled' : '') + '><i class="fa-solid ' + icon + '"></i> ' + esc(text) + '</button>'); b.addEventListener('click', function () { m.remove(); fn(); }); m.appendChild(b); }
    var N = s.T[id].notes;
    item('fa-copy', 'Copy the ' + t.name + ' pattern', function () { clip = { drum: !!t.drum, name: t.name, notes: JSON.parse(JSON.stringify(N.filter(function (q) { return q.s < steps(); }))) }; say('Copied the ' + t.name + ' pattern (' + clip.notes.length + ' notes). Right-click another track to paste it.'); }, !N.length);
    var ok = clip && clip.drum === !!t.drum;
    item('fa-paste', clip ? 'Paste ' + clip.name + ' here (replace)' : 'Paste (copy a pattern first)', function () { paste(id, t, true); }, !ok);
    item('fa-layer-group', clip ? 'Paste ' + clip.name + ' here (add)' : 'Paste and add', function () { paste(id, t, false); }, !ok);
    item('fa-broom', 'Clear ' + t.name, function () { if (!N.length) return; push(); s.T[id].notes = []; redraw(); say(t.name + ' cleared (Undo brings it back).'); }, !N.length);
    if (clip && !ok) m.appendChild(el('<div style="padding:4px 10px;color:#a3a3c2;font-size:11.5px;max-width:220px">' + (clip.drum ? 'Drum patterns paste into drum tracks.' : 'Note patterns paste into tracks with notes.') + '</div>'));
    var R = by('gwSparkHost'), H = R.getBoundingClientRect(); R.appendChild(m);
    m.style.left = Math.max(4, Math.min(H.width - m.offsetWidth - 8, x - H.left)) + 'px'; m.style.top = Math.max(4, Math.min(H.height - m.offsetHeight - 8, y - H.top) + R.scrollTop) + 'px';
    var f = m.querySelector('button:not([disabled])'); f && f.focus();
    m.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); m.remove(); } });
  }
  function paste(id, t, replace) {
    var s = st(); if (!clip || clip.drum !== !!t.drum) return;
    push(); var add = JSON.parse(JSON.stringify(clip.notes)).filter(function (q) { return q.s < steps(); });
    if (!t.drum) add.forEach(function (q) { while (q.n > t.hi) q.n -= 12; while (q.n < t.lo) q.n += 12; });
    s.T[id].notes = replace ? add : s.T[id].notes.concat(add); try { S3().select(id); } catch (e) {} redraw();
    say('Pasted the ' + clip.name + ' pattern into ' + t.name + (replace ? '.' : ' (added to its notes).') + ' Undo takes it back.');
  }

  /* ---------- the velocity lane ---------- */
  function velEvents(cv) {
    var drag = null;
    function at(e) { var b = cv.getBoundingClientRect(), s = st(), c = cw(); return { s: Math.floor((e.clientX - b.left + s.x) / c), v: Math.max(0.05, Math.min(1, 1 - (e.clientY - b.top - 3) / Math.max(10, b.height - 6))) }; }
    function setAt(p) {
      var s = st(), N = s.T[s.sel].notes, L = N.filter(function (x) { return x.s === p.s && (!s.pick.size || s.pick.has(x)); });
      L.forEach(function (x) { x.v = Math.round(p.v * 100) / 100; }); if (L.length) { drag.n += L.length; drag.last = p.v; }
    }
    cv.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || !st()) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {}
      push(); drag = { n: 0, prev: at(e), last: 0 }; setAt(drag.prev); redraw();
    });
    cv.addEventListener('pointermove', function (e) {
      if (!drag) return; var p = at(e), a = drag.prev, k = Math.max(1, Math.abs(p.s - a.s));
      for (var i = 1; i <= k; i++) setAt({ s: Math.round(a.s + (p.s - a.s) * i / k), v: a.v + (p.v - a.v) * i / k });
      drag.prev = p; redraw();
    });
    function up() { if (!drag) return; var d = drag; drag = null; if (!d.n) { try { S3().undo(); } catch (e) {} say('Velocity: drag over the bars of the notes (each note has one).'); } else say('Velocity ' + Math.round(d.last * 100) + '% - softer notes look paler.'); }
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  }
  function cw() { try { return S3().cw ? S3().cw() : 18; } catch (e) { return 18; } }
  function fit(cv) { var w = cv.clientWidth || 300, h = cv.clientHeight || 40, d = window.devicePixelRatio || 1; if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } var g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return [g, w, h]; }
  function drawVel() {
    var cv = by('sp3Vel'), s = st(); if (!cv || !s || !cv.offsetParent) return;
    var r = fit(cv), g = r[0], w = r[1], h = r[2], c = cw(), t = S3().tracks.filter(function (x) { return x.id === s.sel; })[0], n = steps();
    g.fillStyle = '#121224'; g.fillRect(0, 0, w, h);
    for (var b = 0; b <= n; b += 4) { var X = b * c - s.x; if (X < -2 || X > w) continue; g.fillStyle = b % 16 === 0 ? '#2d2d52' : '#1d1d38'; g.fillRect(X, 0, 1, h); }
    g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(0, 3, w, 1);
    var e = n * c - s.x; if (e < w) { g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(e, 0, w - e, h); }
    s.T[s.sel].notes.forEach(function (x) {
      if (x.s >= n) return; var X = x.s * c - s.x + 2; if (X > w || X < -8) return;
      var v = x.v == null ? 1 : x.v, bh = Math.max(2, (h - 6) * v), pk = s.pick.has(x), dim = s.pick.size && !pk;
      g.globalAlpha = dim ? 0.35 : 0.95; g.fillStyle = t.c; g.fillRect(X, h - 3 - bh, Math.max(3, Math.min(6, c - 4)), bh);
      g.beginPath(); g.arc(X + Math.max(3, Math.min(6, c - 4)) / 2, h - 3 - bh, 3, 0, 7); g.fillStyle = pk ? '#fff' : t.c; g.fill(); g.globalAlpha = 1;
    });
  }
  /* called by Spark Studio at the end of every drawing of the piano roll */
  function after() { try { drawVel(); } catch (e) {} }
  /* called by Spark Studio after the grid of the piano roll, before its notes: the other tracks, faintly */
  function ghost(g, t, R, rh, c, X) {
    var s = st(); if (!s || !pref.ghost || t.drum) return;
    S3().tracks.forEach(function (o) {
      if (o.id === t.id || o.drum) return; g.strokeStyle = o.c; g.lineWidth = 1; g.globalAlpha = 0.35;
      s.T[o.id].notes.forEach(function (x) { if (x.s >= steps()) return; var i = R.indexOf(x.n); if (i < 0) return; g.strokeRect(X(x.s) + 1.5, i * rh + 2.5, Math.max(3, x.l * c - 3), rh - 5); });
      g.globalAlpha = 1;
    });
  }

  /* ---------- the mixer ---------- */
  var MX = { on: false, raf: 0, an: {}, peak: {}, ctx: null };
  function toggleMixer(on) { /* Easy studio: the mixer takes the place of the tracks */
    var body = by('zsBody'), m = by('sp3Mixer'); if (!body || !m) return; on = !!on; body.hidden = on; m.hidden = !on;
    if (on) { mixerIn(m); say('Mixer: drag the faders. The meters show how loud each track plays (press Play).'); } else { mixerOff(); say('Back to the tracks.'); }
  }
  function mixerOff() { MX.on = false; cancelAnimationFrame(MX.raf); MX.raf = 0; var b = by('zsBody'), m = by('sp3Mixer'); if (b) b.hidden = false; if (m) m.hidden = true; }
  function mixerIn(m) { if (!m) return; MX.box = m; MX.on = true; buildMixer(m); loop(); }
  function refreshMixer() { if (MX.on && MX.box) [].forEach.call(MX.box.querySelectorAll('.sp3-mx'), function (x) { x.__show && x.__show(); }); }
  function playing(on) { if (on && MX.on) loop(); dj(); }
  function strip(id, name, icon, c, master, short) {
    return '<div class="sp3-mx' + (master ? ' master' : '') + '" style="--c:' + c + '" data-mx="' + id + '"><b title="' + esc(name) + '"><i class="fa-solid ' + icon + '" aria-hidden="true"></i>' + esc(short || name) + '</b>'
      + '<div class="fz"><canvas aria-hidden="true"></canvas><input type="range" class="fader" min="0" max="' + (master ? 1.5 : 1) + '" step="0.01" aria-label="' + esc(name) + ' volume"></div><span class="val"></span>'
      + (master || id === 'voice' ? '' : '<label class="kn">L<input type="range" class="mpan" min="-1" max="1" step="0.05" aria-label="' + esc(name) + ' pan">R</label><label class="kn">Echo<input type="range" class="mecho" min="0" max="1" step="0.05" aria-label="' + esc(name) + ' echo"></label>')
      + (master ? '' : '<span class="ms"><button type="button" class="m" aria-pressed="false" title="Mute ' + esc(name) + '" aria-label="Mute ' + esc(name) + '">M</button><button type="button" class="s" aria-pressed="false" title="Solo: only ' + esc(name) + ' plays" aria-label="Solo ' + esc(name) + '">S</button></span>') + '</div>';
  }
  function buildMixer(m) {
    var A = S3(), s = A.state, V = A.voice || {};
    var mini = m.classList.contains('mini');
    m.innerHTML = A.tracks.map(function (t, i) { return strip(t.id, t.name, t.icon, t.c, false, mini ? String(i + 1) : ''); }).join('') + strip('voice', 'Voice', 'fa-microphone', '#f43f5e', false, mini ? 'Mic' : '') + strip('master', 'Whole mix', 'fa-bolt', '#fff', true, 'All');
    [].forEach.call(m.querySelectorAll('.sp3-mx'), function (x) {
      var id = x.dataset.mx, T = id === 'voice' ? V : s.T[id], f = x.querySelector('.fader'), val = x.querySelector('.val'), p = x.querySelector('.mpan'), ec = x.querySelector('.mecho'), mu = x.querySelector('.m'), so = x.querySelector('.s');
      function show() { T = id === 'voice' ? V : s.T[id]; var v = id === 'master' ? s.master : T ? T.vol : 0; f.value = v; val.textContent = Math.round(v * 100) + '%'; if (p) p.value = T.pan || 0; if (ec) ec.value = T.echo || 0; if (mu) mu.setAttribute('aria-pressed', String(id === 'voice' ? !!V.mute : !!T.mute)); if (so) so.setAttribute('aria-pressed', String(id === 'voice' ? !!V.solo : !!T.solo)); }
      f.addEventListener('input', function () { var v = +f.value; if (id === 'master') { A.push('master'); s.master = v; A.mix(); } else if (id === 'voice') { V.vol = v; A.mix(); } else { A.push('vol'); T = s.T[id]; T.vol = v; A.mix(); } val.textContent = Math.round(v * 100) + '%'; });
      if (p) p.addEventListener('input', function () { A.push('pan'); T = s.T[id]; T.pan = +p.value; A.mix(); });
      if (ec) ec.addEventListener('input', function () { A.push('echo'); T = s.T[id]; T.echo = +ec.value; A.mix(); });
      if (mu) mu.addEventListener('click', function () { if (id === 'voice') V.mute = !V.mute; else T.mute = !T.mute; A.mix(); refresh(); heads(id); });
      if (so) so.addEventListener('click', function () { if (id === 'voice') V.solo = !V.solo; else T.solo = !T.solo; A.mix(); refresh(); heads(id); });
      x.__show = show; show();
    });
    function heads(id) { var T = id === 'voice' ? V : s.T[id]; [].forEach.call(document.querySelectorAll('#gwSpark3 [data-act="mute"][data-id="' + id + '"],#gwSpark3 [data-act="solo"][data-id="' + id + '"]'), function (b) { b.setAttribute('aria-pressed', String(!!(b.dataset.act === 'mute' ? T.mute : T.solo))); }); }
    function refresh() { [].forEach.call(m.querySelectorAll('.sp3-mx'), function (x) { x.__show && x.__show(); }); }
  }
  function gainsOf() { try { return S3().gains(); } catch (e) { return null; } }
  function taps(G) { /* one meter on every track; a new desk (every Play) gets new ones */
    MX.an = {}; MX.ctx = G; S3().tracks.map(function (t) { return t.id; }).concat(['voice', 'master']).forEach(function (id) { var src = G[id]; if (!src) return; try { var a = G.ctx.createAnalyser(); a.fftSize = 512; src.connect(a); MX.an[id] = a; } catch (e) {} });
  }
  var buf = null;
  function loop() { /* 26 Dec 2026: moves only while music plays (and until the meters are down again) */
    cancelAnimationFrame(MX.raf); MX.raf = 0; var m = MX.box, s = st(); if (!MX.on || !m || !m.offsetParent) return;
    var on = !!s.play, any = false; if (on) { var G = gainsOf(); if (G && G !== MX.ctx) taps(G); } else if (MX.ctx) { MX.an = {}; }
    [].forEach.call(m.querySelectorAll('.sp3-mx'), function (x) {
      var id = x.dataset.mx, cv = x.querySelector('canvas'), an = MX.an[id], lvl = 0;
      if (an) { buf = buf && buf.length === an.fftSize ? buf : new Float32Array(an.fftSize); an.getFloatTimeDomainData(buf); for (var i = 0; i < buf.length; i++) lvl = Math.max(lvl, Math.abs(buf[i])); }
      var pk = MX.peak[id] = Math.max(lvl, (MX.peak[id] || 0) * 0.92); if (pk > 0.002) any = true; var r = fit(cv), g = r[0], w = r[1], h = r[2];
      g.fillStyle = '#0a0a14'; g.fillRect(0, 0, w, h);
      var db = pk > 0.0001 ? 20 * Math.log10(pk) : -60, f = Math.max(0, Math.min(1, (db + 48) / 51)), bh = f * h;
      var gr = g.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, '#22c55e'); gr.addColorStop(0.7, '#facc15'); gr.addColorStop(0.92, '#ef4444'); g.fillStyle = gr; g.fillRect(1, h - bh, w - 2, bh);
      for (var y = 4; y < h; y += 4) { g.fillStyle = 'rgba(10,10,20,.55)'; g.fillRect(0, y, w, 1); }
    });
    if (on || any) MX.raf = requestAnimationFrame(loop);
  }

  /* ---------- start: called once by the Spark Studio tab, after the studio is built ---------- */
  function host() {
    if (!by('gwspProCss')) { var s = document.createElement('style'); s.id = 'gwspProCss'; s.textContent = CSS; document.head.appendChild(s); }
    hostSetup(); var R = by('gwSpark3'); if (R) addControls(R);
  }
  function dj() { try { window.GW_SPARK_DJ && window.GW_SPARK_DJ(); } catch (e) {} }
  function closed() { if (by('gwspHelpPop') && !by('gwspHelpPop').hidden) helpShow(false); }
  function setSnap(v) { pref.snap = v; savePref(); say('Snap: notes start on every ' + SNAPS[v] + '.'); }
  window.GW_SPARK_PRO = { version: '2.0.0', host: host, closed: closed, after: after, ghost: ghost, quantize: quantize, double: double, toggleMixer: toggleMixer, mixerIn: mixerIn, mixerOff: mixerOff, refreshMixer: refreshMixer, playing: playing, viewChanged: dj, setSnap: setSnap, velocity: velEvents, keysPop: keysPop, trackMenu: trackMenu, toggleGhost: toggleGhost, help: HELP, hintFor: hintFor, pref: pref, mixer: MX };
})();
/* 14 Dec 2026 (owner): a little DJ at a table with a laptop, at the right end of the Easy studio's play bar. He types when you scroll or
   type in Spark Studio, and he nods along while it plays. Only a picture: it never takes a click, and it hides when the bar has no
   room for it. 26 Dec 2026: he looks only when something happens (it was 3 times a second, all the time). */
(() => {
  const by = id => document.getElementById(id);
  const CSS = `#gwSparkDj{position:absolute;right:6px;bottom:1px;width:66px;height:48px;pointer-events:none;z-index:1}
#gwSparkDj svg{display:block;width:100%;height:100%;overflow:visible}
#gwSparkDj .hd,#gwSparkDj .hl,#gwSparkDj .hr,#gwSparkDj .nt{transform-box:fill-box}
#gwSparkDj .hd{transform-origin:50% 100%;transition:transform .2s}
#gwSparkDj.type .hd{transform:rotate(4deg) translateY(1px)}
#gwSparkDj.type .hl{animation:gwsdTap .18s ease-in-out infinite}
#gwSparkDj.type .hr{animation:gwsdTap .18s ease-in-out -.09s infinite}
#gwSparkDj.listen .hd{animation:gwsdNod .55s ease-in-out infinite}
#gwSparkDj .nt{opacity:0}
#gwSparkDj.listen .nt{animation:gwsdNote 1.6s ease-out infinite}
#gwSparkDj.listen .nt.n2{animation-delay:-.8s}
@keyframes gwsdTap{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes gwsdNod{0%,100%{transform:rotate(0)}50%{transform:rotate(-8deg) translateY(1px)}}
@keyframes gwsdNote{0%{opacity:0;transform:translateY(4px)}30%{opacity:1}100%{opacity:0;transform:translateY(-10px)}}
@media (prefers-reduced-motion:reduce){#gwSparkDj *{animation:none!important}}
body.gw-calm #gwSparkDj *{animation:none!important}`;
  const SVG = `<svg viewBox="0 0 66 48" aria-hidden="true">
 <text class="nt" x="52" y="9" font-size="9" fill="#4ade80">&#9834;</text><text class="nt n2" x="7" y="13" font-size="8" fill="#f87171">&#9835;</text>
 <rect x="16" y="20" width="34" height="18" rx="8" fill="#4c1016" stroke="#7f1d1d" stroke-width="1.2"/>
 <g class="hd">
  <rect x="21" y="1.5" width="24" height="21" rx="7" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.4"/>
  <rect x="24" y="4" width="5" height="2" rx="1" fill="#fff" opacity=".45"/>
  <path d="M37.1 9.9A5.27 5.27 0 1 0 38.05 15.1H33.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M20.4 5.8Q21 -2.8 32.8 -2.8Q44.6 -2.8 45.2 5.8Z" fill="#111827" stroke="#000" stroke-width=".8"/>
  <path d="M21 4.6Q12.9 2.1 9.2 5.8Q14.2 8 21 6.8Z" fill="#1f2937" stroke="#000" stroke-width=".8"/>
  <path d="M24.1 2.1Q32.8 -1 41.5 2.1" fill="none" stroke="#ef4444" stroke-width="1"/><circle cx="32.8" cy="-2.5" r="1.2" fill="#4ade80"/>
  <path d="M19.1 10.2Q32.8 -9.7 46.4 10.2" fill="none" stroke="#111827" stroke-width="2.5" stroke-linecap="round"/>
  <rect x="16" y="7.1" width="6.2" height="9.9" rx="2.8" fill="#4ade80" stroke="#111827" stroke-width="1.2"/><rect x="43.3" y="7.1" width="6.2" height="9.9" rx="2.8" fill="#4ade80" stroke="#111827" stroke-width="1.2"/>
 </g>
 <rect x="21" y="21.5" width="24" height="11.5" rx="1.6" fill="#27272a" stroke="#52525b" stroke-width="1"/><circle cx="33" cy="27.2" r="1.8" fill="#a855f7"/>
 <rect x="18" y="32.5" width="30" height="2.4" rx="1" fill="#3f3f46"/>
 <path d="M18 27Q15.5 30 18.5 32.5M48 27Q50.5 30 47.5 32.5" fill="none" stroke="#4c1016" stroke-width="4" stroke-linecap="round"/>
 <g class="hl"><circle cx="19" cy="32.6" r="2.6" fill="#fff" stroke="#7f1d1d" stroke-width="1"/></g>
 <g class="hr"><circle cx="47" cy="32.6" r="2.6" fill="#fff" stroke="#7f1d1d" stroke-width="1"/></g>
 <rect x="1" y="34.6" width="64" height="3.6" rx="1.5" fill="#3a2a33" stroke="#ef4444" stroke-width="1"/>
 <rect x="5" y="38.2" width="3" height="9.8" fill="#241a20"/><rect x="58" y="38.2" width="3" height="9.8" fill="#241a20"/>
</svg>`;
  let typeUntil = 0, typeT = 0;
  function mount() {
    const bar = by('gwSpark3')?.querySelector('.zs-v[data-v="easy"] .zs-row'); if (!bar || !bar.offsetParent) return null;
    let w = by('gwSparkDj'); if (w) return w;
    if (!by('gw-spark-dj-css')) { const s = document.createElement('style'); s.id = 'gw-spark-dj-css'; s.textContent = CSS; document.head.appendChild(s); }
    bar.style.position = 'relative'; w = document.createElement('span'); w.id = 'gwSparkDj'; w.setAttribute('aria-hidden', 'true'); w.innerHTML = SVG; bar.appendChild(w); return w;
  }
  const hits = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  function paint() {
    const w = mount(); if (!w) return; const bar = w.parentElement, r = w.getBoundingClientRect();
    w.style.visibility = [...bar.children].some(c => c !== w && c.offsetParent && hits(r, c.getBoundingClientRect())) ? 'hidden' : '';
    const cls = [Date.now() < typeUntil ? 'type' : '', window.GW_SPARK3?.state?.play ? 'listen' : ''].filter(Boolean).join(' ');
    if (w.className !== cls) w.className = cls;
  }
  const busy = e => { const t = e.target; if (t instanceof Element && t.closest('#gwSndPane-instruments')) { typeUntil = Date.now() + 700; paint(); clearTimeout(typeT); typeT = setTimeout(paint, 720); } };
  document.addEventListener('wheel', busy, { capture: true, passive: true });
  document.addEventListener('keydown', busy, true);
  document.addEventListener('scroll', busy, { capture: true, passive: true });
  addEventListener('resize', () => requestAnimationFrame(paint)); window.GW_SPARK_DJ = () => setTimeout(paint, 60);
})();
