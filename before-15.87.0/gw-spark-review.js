/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 26 Dec 2026 (owner: "if people ask to review the project, the hint becomes a problem: it says go this, do that"):
   "review my project" gives a real review: what the project does, what is good, what is wrong and where, how to fix it, and one
   thing to make next. It is worked out from the blocks themselves, only when you ask, and it never changes the project.
   GW_SPARK_REVIEW.wants(question)   .look() = the facts   .show(box) = write the review   .text() = the review as plain text */
(() => {
  'use strict';
  const by = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MINE = '(my|the|this|our|mine) ?(whole |entire |full |little |new )?(project|game|code|scripts?|blocks|work|app|animation)?';
  const ASK = new RegExp('\\b(review|rate|judge|critique|evaluate|grade|inspect)\\b.*\\b(it|project|game|code|scripts?|blocks|work|this|animation)\\b|\\b(check|look at|look over|go over|test)\\b (at |over )?' + MINE + '\\b|what (do|did) you think|how (good|bad) is (my|this|the|it)|how is (my|this) (project|game|code)|\\b(feedback|opinion|your thoughts)\\b|what(\'?s| is) wrong with (my|this|the|it)|is (my|this|the) (project|game|code) (good|bad|ok|okay|fine)', 'i');
  const NOT = /\b(add|build|create|make me|make a|put in|blocks? (for|that|to))\b/i; // "make a review screen" is something to build
  const wants = q => { q = String(q || '').trim(); return /^(please )?(can|could|will|would)? ?(you )?(please )?review\b[\s.!?]*$/i.test(q) || ASK.test(q) && !NOT.test(q); };

  const KEY = k => ({ ' ': 'space' }[k] || String(k || 'space'));
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
  function look() {
    const E = window.Engine || {}, ws = by('workspaceCanvas'), G = window.GW, stacks = ws ? [...ws.children].filter(s => s.classList?.contains('block-stack') && s.querySelector('.scratch-block')) : [];
    const people = (E.sprites || []).filter(s => s && !s.isClone), who = st => { const s = E.sprites?.[G?.stackOwner ? G.stackOwner(st) : Number(st.dataset.owner || 0)]; return !s ? 'a sprite' : s.isStage || s.stageProxy ? 'the Stage' : s.name || 'a sprite'; };
    const own = (b, sel) => [...b.querySelectorAll(sel)].filter(x => x.closest('.scratch-block') === b), kind = b => b.dataset.type || '';
    const name = b => own(b, '.block-select')[0]?.value || '';
    const isHat = b => b.classList.contains('gw-hat-block') || /^when_/.test(kind(b)) || kind(b) === 'define_custom';
    const all = [], nodes = [], P = [], F = { keys: new Set(), sprites: people.filter(s => !s.isStage && !s.stageProxy).length, scripts: stacks.length };
    const n = {}, used = new Set(), changed = new Map(), start = new Set(), sent = new Map(), heard = new Map(), bySprite = new Map();
    const eat = (o, b) => { if (!o || typeof o !== 'object') return; if (o.type) { nodes.push(o); n[o.type] = (n[o.type] || 0) + 1; if (o.type === 'key_pressed') F.keys.add(KEY(o.key)); for (const k of ['name', 'list', 'var', 'variable']) if (typeof o[k] === 'string') used.add(o[k]); } for (const v of Object.values(o)) if (v && typeof v === 'object') eat(v, b); };
    const at = b => ({ el: b, sprite: who(b.closest('.block-stack')) });
    for (const st of stacks) {
      const first = st.querySelector(':scope > .scratch-block'), w = who(st), blocks = [...st.querySelectorAll('.scratch-block')]; bySprite.set(w, (bySprite.get(w) || 0) + blocks.length);
      const flag = kind(first) === 'when_flag';
      if (!isHat(first)) { const round = first.matches('.gw-reporter-block,.gw-boolean-block,.gw-bool-block'); P.push({ bad: round ? 1 : 2, ...at(first), what: round ? 'A round or pointy block lies loose, so it does nothing.' : `A script with ${plural(blocks.length, 'block')} has no start block, so it never runs.`, fix: round ? 'Drag it into a gap in another block, or delete it.' : 'Put “when green flag clicked” or another start block on top.' }); }
      else if (blocks.length === 1 && kind(first) !== 'define_custom') P.push({ bad: 1, ...at(first), what: 'A start block has nothing under it.', fix: 'Add blocks under it, or delete it.' });
      if (blocks.length > 120) P.push({ bad: 1, ...at(first), what: `One script has ${blocks.length} blocks, which is hard to read.`, fix: 'Split it into parts with My Blocks.' });
      for (const b of blocks) {
        const t = kind(b); all.push(b); n[t] = (n[t] || 0) + 1;
        for (const s of own(b, '[data-expr]')) { try { eat(JSON.parse(s.dataset.expr), b); } catch {} }
        for (const s of own(b, '[data-gw9-menu-expr]')) { try { eat(JSON.parse(s.getAttribute('data-gw9-menu-expr')), b); } catch {} }
        if (t === 'when_key') F.keys.add(KEY(name(b)));
        if (/^(set_var|change_var)$/.test(t)) { const v = name(b); if (!changed.has(v)) changed.set(v, b); if (t === 'set_var') start.add(v); }
        else if (/_var$|^list_/.test(t)) used.add(name(b));
        if (/^broadcast/.test(t) && !own(b, '[data-gw9-menu-expr],[data-expr]').length) { const m = name(b); if (!sent.has(m)) sent.set(m, b); }
        if (t === 'when_broadcast') { const m = name(b); if (!heard.has(m)) heard.set(m, b); }
        if (/^(if|if_else|wait_until|repeat_until)$/.test(t) && own(b, '.gw-input-slot[data-slot-kind="boolean"]').some(s => !s.dataset.expr && !s.dataset.reporter)) P.push({ bad: 2, ...at(b), what: `An “${t.replace('_', ' ')}” block has an empty question gap${t === 'wait_until' ? ', so the script waits there forever' : t === 'repeat_until' ? ', so it never stops' : ', so what is inside it never runs'}.`, fix: 'Drag a pointy block into the gap, like “touching” or “key pressed”.' });
        if (b.classList.contains('block-c-shape') && t !== 'define_custom') { const m = b.querySelector(':scope > .block-c-body'); if (m && !m.querySelector(':scope > .scratch-block')) P.push({ bad: 1, ...at(b), what: `${/^i/.test(t) ? 'An' : 'A'} “${t.replace(/_/g, ' ') || 'loop'}” block is empty inside.`, fix: 'Put the blocks it should run inside it, or delete it.' }); }
        if (/^(forever|delete_clone)$/.test(t) && b.nextElementSibling?.classList.contains('scratch-block')) P.push({ bad: 2, ...at(b.nextElementSibling), what: `The blocks under “${t === 'forever' ? 'forever' : 'delete this clone'}” never run, because the script never gets past it.`, fix: 'Move them above it, or into a script of their own.' });
        if (t === 'forever' && !flag && kind(first) === 'when_key') P.push({ bad: 1, ...at(b), what: 'A “forever” starts with a key press, so it keeps going after the key is let go.', fix: 'Start it with the green flag and use “if key pressed” inside the forever.' });
      }
    }
    for (const [m, b] of sent) if (m && !heard.has(m)) P.push({ bad: 2, ...at(b), what: `The message “${m}” is sent, but nothing listens for it.`, fix: `Add “when I receive ${m}”, or pick another message.` });
    for (const [m, b] of heard) if (m && !sent.has(m) && !nodes.some(o => /broadcast/.test(o.type)) && !all.some(x => /^broadcast/.test(kind(x)) && own(x, '[data-gw9-menu-expr],[data-expr]').length)) P.push({ bad: 2, ...at(b), what: `A script waits for the message “${m}”, but nothing sends it.`, fix: `Add “broadcast ${m}” where it should start.` });
    for (const [v, b] of changed) if (v && !start.has(v)) P.push({ bad: 2, ...at(b), what: `“${v}” is changed but never set at the start, so it keeps its old number the next time you play.`, fix: `Put “set ${v} to 0” under the green flag.` });
    const idle = Object.keys(E.variables || {}).filter(v => v !== 'my variable' && !changed.has(v) && !used.has(v)); if (idle.length) P.push({ bad: 0, what: `No block uses ${plural(idle.length, 'variable')}: ${idle.slice(0, 4).join(', ')}.`, fix: 'Delete what you do not need, so the list stays short.' });
    if (n.create_clone && !n.delete_clone) P.push({ bad: 2, ...at(all.find(b => kind(b) === 'create_clone')), what: 'Clones are made but never deleted. After a while the project gets slow and no new clones appear.', fix: 'Add “delete this clone” when a clone is finished.' });
    if (n.hide && !n.show) P.push({ bad: 1, ...at(all.find(b => kind(b) === 'hide')), what: 'Something is hidden but never shown again, so it can stay gone the next time you play.', fix: 'Put “show” under the green flag.' });
    for (const s of people) if (!s.isStage && !s.stageProxy && stacks.length && !bySprite.has(s.name || 'a sprite')) P.push({ bad: 0, what: `The sprite “${s.name}” has no blocks.`, fix: 'Fine for decoration. Otherwise give it something to do.' });
    const same = new Map(); for (const st of stacks) { const s = who(st) + '|' + [...st.querySelectorAll('.scratch-block')].map(b => kind(b) + ':' + own(b, 'input.block-input:not([data-slot-proxy]),select,[data-expr]').map(x => x.dataset.expr || x.value || '').join(',')).join('>'); if (same.has(s) && st.querySelectorAll('.scratch-block').length > 1) P.push({ bad: 1, ...at(st.querySelector('.scratch-block')), what: 'The same script is there twice, so everything in it happens double.', fix: 'Delete one of the two.' }); same.set(s, 1); }
    P.sort((a, b) => b.bad - a.bad);
    F.blocks = all.length; F.ai = all.filter(b => b.dataset.gwAi).length; F.n = n; F.vars = [...changed.keys()].filter(Boolean); F.sounds = people.reduce((x, s) => x + (s.sounds?.length || 0), 0); F.busiest = [...bySprite].sort((a, b) => b[1] - a[1])[0]; F.costumes = Math.max(0, ...people.map(s => s.costumes?.length || 0)); F.problems = P; F.messages = sent.size;
    return F;
  }
  function parts(F) {
    const n = F.n, has = (...t) => t.some(x => n[x]), score = F.vars.find(v => /score|points?|coins?|clicks?/i.test(v)), lives = F.vars.find(v => /li(fe|ves)|health|hp/i.test(v));
    const does = []; const arrows = [...F.keys].filter(k => /arrow/.test(k)).length;
    if (arrows > 1) does.push('you play with the arrow keys' + ([...F.keys].filter(k => !/arrow/.test(k)).length ? ' and ' + list([...F.keys].filter(k => !/arrow/.test(k)).slice(0, 3)) : '')); else if (F.keys.size) does.push('you play with ' + list([...F.keys].slice(0, 4)) + (F.keys.size > 4 ? ' and more keys' : ''));
    if (has('when_clicked', 'when_stage_clicked', 'mouse_down')) does.push('you click things'); if (has('mouse_x', 'mouse_y', 'touching_pointer')) does.push('it follows the mouse');
    if (score) does.push(`it counts “${score}”`); if (lives) does.push(`it keeps track of “${lives}”`); if (n.create_clone) does.push('it makes clones'); if (n.ask) does.push('it asks questions'); if (has('cam_move', 'cam_goto', 'cam_set_xy', 'cam_change_x', 'cam_set_x')) does.push('the camera moves');
    const good = [];
    if (n.when_flag) good.push('The green flag starts it, so anyone knows how to play.');
    if (n.define_custom) good.push('You use My Blocks, which keeps big code tidy.');
    if (F.messages && !F.problems.some(p => /message/.test(p.what))) good.push('Your sprites talk with messages, and every message arrives.');
    if (n.create_clone && n.delete_clone) good.push('Clones are cleaned up when they are finished, so it stays fast.');
    if (has('if', 'if_else') && has('touching_sprite', 'touching_color', 'touching_pointer', 'color_touching')) good.push('Things react when they touch, so it feels like a real game.');
    if (F.costumes > 1 && has('next_costume', 'switch_costume')) good.push('Costumes change, so it looks alive.');
    if (has('play_sound', 'start_sound')) good.push('It has sound.');
    if (F.vars.length && F.vars.every(v => !F.problems.some(p => p.what.startsWith(`“${v}”`)))) good.push('Your variables are set at the start, so every round begins fresh.');
    if (!F.problems.some(p => p.bad === 2)) good.push('I found nothing broken.');
    let next = F.blocks < 5 ? 'Give your sprite one thing to do when the green flag is clicked, then build on that.' : !has('play_sound', 'start_sound') ? 'Add a sound when something important happens. It makes the biggest difference for the least work.' : score && !lives ? 'Add a way to lose, like lives or a timer. Then the score means something.' : !has('next_costume', 'switch_costume') ? 'Give your main sprite a second costume and switch between them while it moves.' : !score ? 'Add a score or a goal, so players know when they did well.' : 'Let a friend play it without explaining anything. What they get stuck on is what to fix next.';
    if (F.problems.some(p => p.bad === 2)) next = 'Fix the first problem on the list before you add anything new.';
    const bad = F.problems.filter(p => p.bad === 2).length, word = F.blocks < 5 ? 'It is only just started.' : bad > 3 ? 'The idea is there, but several parts do not work yet.' : bad ? `It is on its way. ${bad === 1 ? 'One thing really needs' : bad + ' things really need'} fixing.` : F.problems.length ? 'It is in good shape, with a few small things to tidy up.' : 'It is in great shape.';
    const size = `${plural(F.sprites, 'sprite')}, ${plural(F.scripts, 'script')}, ${plural(F.blocks, 'block')}`;
    return { word, about: `${size}.` + (does.length ? ` From your blocks I can tell that ${list(does.slice(0, 5))}.` : ' I cannot tell yet what it is meant to be.') + (F.busiest && F.sprites > 1 ? ` Most of the code is in ${F.busiest[0]}.` : ''), good: good.slice(0, 5), next };
  }
  function show(box) {
    if (!box) return; const F = look();
    if (!F.blocks) { box.dataset.kind = ''; box.innerHTML = '<b>There are no blocks to review yet.</b><br>Add some, then ask me again.'; return; }
    const R = parts(F), P = F.problems.slice(0, 8), more = F.problems.length - P.length;
    box.dataset.kind = '';
    box.innerHTML = `<div class="gwrv"><p><b>${esc(R.word)}</b> ${esc(R.about)}</p>` + (R.good.length ? `<h5>What is good</h5><ul>${R.good.map(g => `<li>${esc(g)}</li>`).join('')}</ul>` : '') +
      (P.length ? `<h5>What to fix</h5><ul>${P.map((p, i) => `<li>${p.sprite ? `<b>${esc(p.sprite)}:</b> ` : ''}${esc(p.what)} ${esc(p.fix)}${p.el ? ` <button type="button" data-rv="${i}">Show me</button>` : ''}</li>`).join('')}</ul>${more > 0 ? `<p>And ${plural(more, 'smaller thing')} more. Fix these first, then ask again.</p>` : ''}` : '') + `<h5>What I would do next</h5><p>${esc(R.next)}</p></div>`;
    box.scrollTop = 0; box.querySelectorAll('[data-rv]').forEach(b => { b.onclick = e => { e.stopPropagation(); go(P[+b.dataset.rv].el); }; });
  }
  function go(el) { // open the right sprite, scroll to the block and light it up
    const st = el?.closest?.('.block-stack'); if (!st) return; const E = window.Engine, i = window.GW?.stackOwner ? window.GW.stackOwner(st) : Number(st.dataset.owner || 0);
    if (E?.sprites?.[i] && i !== E.activeSpriteIndex) { E.activeSpriteIndex = i; try { window.renderSpritesGrid?.(); window.updatePropertyInputs?.(); window.GW?.showSpriteScripts?.(i); } catch {} }
    by('gwMainTabCode')?.click();
    setTimeout(() => { try { el.scrollIntoView({ block: 'center', inline: 'center' }); } catch {} el.animate?.([{ outline: '3px solid #facc15', outlineOffset: '3px' }, { outline: '3px solid #facc1500', outlineOffset: '8px' }], { duration: 900, iterations: 3 }); }, 120);
  }
  function text() { const F = look(), R = parts(F); return [R.word + ' ' + R.about, 'Good: ' + R.good.join(' '), 'Problems: ' + (F.problems.slice(0, 12).map(p => (p.sprite ? p.sprite + ': ' : '') + p.what + ' ' + p.fix).join(' | ') || 'none found'), 'Next: ' + R.next].join('\n'); }
  const st = document.createElement('style'); st.textContent = '#gwSparkBar .gwsb-out:has(.gwrv){max-height:min(46vh,400px);color:#d9dbf0;font-size:13px}.gwrv p{margin:0 0 8px}.gwrv h5{margin:10px 0 4px;font:800 13px system-ui,sans-serif;color:inherit}.gwrv ul{margin:0;padding-left:18px;list-style:disc}.gwrv li{margin:0 0 6px}'; document.head.append(st);
  window.GW_SPARK_REVIEW = { wants, look, show, text };
})();
