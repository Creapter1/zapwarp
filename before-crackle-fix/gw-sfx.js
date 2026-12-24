/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* gw-sfx.js - the realistic sounds of the Effect maker (14 Dec 2026).
   Owner: "Effect maker needs a 100% rework: realistic effects (zombie, sword swing, door creak), pitch etc."
   Every sound is made from scratch here, sample by sample (44.1 kHz, mono), the way sound designers build them from
   physics: a door creak is a hinge that sticks and slips (a train of tiny clicks) shaking a wooden door (resonators);
   a zombie is a rough voice (pulses with jitter) through a mouth (formant filters); a sword swing is air (noise) through
   a moving band filter; metal rings with inharmonic modes; fire is crackles, hiss and a low roar.
   No recorded samples. A recipe (kind + seed + sliders) always makes the same sound, so a saved sound can be opened again.
   window.GW_SFX_REAL = { kinds, cats, render(recipe), make(kind, keep), slider info } */
(function () {
  'use strict';
  var SR = 44100, TAU = Math.PI * 2;
  function rng(seed) { var a = (seed >>> 0) || 1; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  var cl = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var N = function (sec) { return Math.max(1, Math.round(sec * SR)); };
  function buf(n) { return new Float32Array(n); }
  function add(out, x, at, g) { at = at | 0; g = g == null ? 1 : g; for (var i = 0, m = Math.min(x.length, out.length - at); i < m; i++) if (i + at >= 0) out[i + at] += x[i] * g; return out; }
  function mul(x, e) { for (var i = 0; i < x.length; i++) x[i] *= typeof e === 'number' ? e : e[i]; return x; }

  /* ---- noise ---- */
  function white(r, n) { var x = buf(n); for (var i = 0; i < n; i++) x[i] = r() * 2 - 1; return x; }
  function pink(r, n) { var x = buf(n), b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (var i = 0; i < n; i++) { var w = r() * 2 - 1; b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852; b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898; x[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926; }
    return x; }
  function brown(r, n) { var x = buf(n), y = 0; for (var i = 0; i < n; i++) { y = (y + 0.02 * (r() * 2 - 1)) / 1.02; x[i] = y * 3.5; } return x; }
  /* a smooth random curve (for wander, gusts): values -1..1, changing about `hz` times a second */
  function smooth(r, n, hz) { var x = buf(n), step = Math.max(1, Math.round(SR / Math.max(0.05, hz))), a = r() * 2 - 1, b = r() * 2 - 1;
    for (var i = 0; i < n; i++) { var k = i % step; if (k === 0 && i) { a = b; b = r() * 2 - 1; } var t = k / step, s = t * t * (3 - 2 * t); x[i] = a + (b - a) * s; } return x; }

  /* ---- filters: a state-variable filter that cannot blow up (Simper's TPT form); fc may change every sample ---- */
  function svf(x, fc, q, mode) {
    var n = x.length, y = buf(n), k = 1 / Math.max(0.05, q), s1 = 0, s2 = 0, arr = typeof fc !== 'number', g = 0, a1 = 0, a2 = 0, a3 = 0, lastF = -1;
    for (var i = 0; i < n; i++) {
      var f = cl(arr ? fc[i] : fc, 15, SR * 0.45); if (f !== lastF) { g = Math.tan(Math.PI * f / SR); a1 = 1 / (1 + g * (g + k)); a2 = g * a1; a3 = g * a2; lastF = f; }
      var v3 = x[i] - s2, v1 = a1 * s1 + a2 * v3, v2 = s2 + a2 * s1 + a3 * v3; s1 = 2 * v1 - s1; s2 = 2 * v2 - s2;
      y[i] = mode === 'lp' ? v2 : mode === 'hp' ? x[i] - k * v1 - v2 : v1 * k; /* band: unity gain at the centre */
    }
    return y;
  }
  function onepoleLP(x, fc) { var y = buf(x.length), a = Math.exp(-TAU * fc / SR), s = 0; for (var i = 0; i < x.length; i++) { s = x[i] + a * (s - x[i]); y[i] = s; } return y; }
  /* one resonance (a mode of a body): rings at f for t60 seconds when x hits it */
  function reson(x, f, t60, out, g) {
    var w = TAU * cl(f, 20, SR * 0.45) / SR, rr = Math.exp(-6.91 / (Math.max(0.002, t60) * SR)), c1 = 2 * rr * Math.cos(w), c2 = -rr * rr, y1 = 0, y2 = 0, gn = Math.sin(w) * (g == null ? 1 : g) * 0.5; /* a hit of 1 rings at about g, however long the mode rings */
    for (var i = 0; i < x.length; i++) { var y = x[i] * gn + c1 * y1 + c2 * y2; y2 = y1; y1 = y; out[i] += y; }
    return out;
  }
  function modal(x, modes) { var out = buf(x.length); for (var m = 0; m < modes.length; m++) reson(x, modes[m][0], modes[m][1], out, modes[m][2]); return out; }
  /* a ringing tone written straight into out (a shard, a coin): cheaper than a filter for short pings */
  function ping(out, t0, f, t60, amp, ph) { var s = N(t0), len = Math.min(N(t60 * 1.1), out.length - s), w = TAU * f / SR, d = Math.exp(-6.91 / (t60 * SR)), a = amp, p = ph || 0;
    for (var i = 0; i < len; i++) { if (s + i >= 0) out[s + i] += Math.sin(p + w * i) * a * Math.min(1, i / 22); a *= d; } }
  function drive(x, amt) { if (amt <= 0) return x; var k = 1 + amt * 6, nrm = 1 / Math.tanh(k); for (var i = 0; i < x.length; i++) x[i] = Math.tanh(x[i] * k) * nrm; return x; }

  /* ---- envelopes ---- */
  /* pts: [[seconds, level], ...] joined by straight lines (a level after the last point stays) */
  function line(n, pts) { var e = buf(n), j = 0; for (var i = 0; i < n; i++) { var t = i / SR; while (j < pts.length - 2 && t > pts[j + 1][0]) j++;
      var p = pts[j], q = pts[Math.min(j + 1, pts.length - 1)], u = q[0] > p[0] ? cl((t - p[0]) / (q[0] - p[0]), 0, 1) : 1; e[i] = p[1] + (q[1] - p[1]) * u; } return e; }
  function decay(n, att, t60) { var e = buf(n), na = Math.max(1, N(att)), d = Math.exp(-6.91 / (Math.max(0.003, t60) * SR)), a = 1; for (var i = 0; i < n; i++) { if (i < na) e[i] = i / na; else { e[i] = a; a *= d; } } return e; }
  function bell(n, peak, pw) { var e = buf(n); for (var i = 0; i < n; i++) { var t = i / n, u = t < peak ? t / peak : (1 - t) / (1 - peak); e[i] = Math.pow(Math.sin(u * Math.PI / 2), pw || 2); } return e; }

  /* ---- sources ---- */
  var blep = function (t, dt) { if (t < dt) { var x = t / dt; return x + x - x * x - 1; } if (t > 1 - dt) { var y = (t - 1) / dt; return y * y + y + y + 1; } return 0; };
  /* a rough voice: saw pulses at f0 with jitter (period wobble), shimmer (loudness wobble) and a subharmonic (every other
     pulse softer = the growl). Returns { x, ph } where ph is the pulse phase (for breath that comes with each pulse). */
  function voice(r, f0, jit, shim, sub) {
    var n = f0.length, x = buf(n), ph = buf(n), p = r(), per = 0, amp = 1, fj = 1, odd = false;
    for (var i = 0; i < n; i++) {
      var f = f0[i] * fj, dt = f / SR; p += dt;
      if (p >= 1) { p -= 1; per++; odd = !odd; fj = 1 + (r() * 2 - 1) * jit; amp = (1 - shim * r()) * (odd ? 1 - sub : 1); }
      x[i] = (2 * p - 1 - blep(p, dt)) * amp; ph[i] = p;
    }
    return { x: x, ph: ph };
  }
  function osc(f, shape, ph0) { var n = f.length, x = buf(n), p = ph0 || 0; for (var i = 0; i < n; i++) { var dt = f[i] / SR; p += dt; if (p >= 1) p -= 1;
      x[i] = shape === 'tri' ? 1 - 4 * Math.abs(p - 0.5) : shape === 'saw' ? 2 * p - 1 - blep(p, dt) : Math.sin(TAU * p); } return x; }
  var curve = function (n, fn) { var e = buf(n); for (var i = 0; i < n; i++) e[i] = fn(i / SR, i / n); return e; };
  /* vowels (F1, F2, F3 in Hz) for a mouth that opens: uu -> oh -> aa */
  var VOW = [[300, 870, 2240], [500, 900, 2400], [730, 1090, 2440]];
  function mouth(src, open, scale, bw) { /* open: 0..1 per sample */
    var n = src.length, out = buf(n), G = [1, 0.5, 0.25];
    for (var k = 0; k < 3; k++) { var fc = buf(n);
      for (var i = 0; i < n; i++) { var o = cl(open[i], 0, 1) * 2, j = Math.min(1, Math.floor(o)), u = o - j; fc[i] = (VOW[j][k] + (VOW[j + 1][k] - VOW[j][k]) * u) * scale; }
      var y = svf(src, fc, (VOW[1][k] * scale) / (70 * bw * (1 + k * 0.4)), 'bp'); add(out, y, 0, G[k]); } /* Q = centre / bandwidth in Hz */
    return out;
  }
  /* a hit: a short burst that excites a body */
  function burst(r, n, ms, bright) { var x = buf(n), m = Math.min(n, N(ms / 1000)); for (var i = 0; i < m; i++) x[i] = (r() * 2 - 1) * Math.pow(1 - i / m, 2); return bright >= 1 ? x : svf(x, 600 + bright * 9000, 0.7, 'lp'); }

  /* ---- after every sound: tone, distance, room (reverb), clean ends ---- */
  function verb(x, wet, size, damp) { /* Freeverb-style: 8 combs + 4 all-passes, with a tail */
    if (wet <= 0.001) return x;
    var tail = N(0.4 + size * 2.6), n = x.length + tail, out = buf(n), fb = 0.7 + size * 0.26, dm = damp, pre = N(0.008 + size * 0.03);
    var CL = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617], AL = [556, 441, 341, 225], sc = 0.55 + size * 0.75;
    var cb = CL.map(function (l) { return { b: buf(Math.round(l * sc)), i: 0, f: 0 }; }), ab = AL.map(function (l) { return { b: buf(l), i: 0 }; });
    for (var i = 0; i < n; i++) {
      var inp = i - pre >= 0 && i - pre < x.length ? x[i - pre] * 0.12 : 0, s = 0;
      for (var c = 0; c < 8; c++) { var C = cb[c], y = C.b[C.i]; C.f = y * (1 - dm) + C.f * dm; C.b[C.i] = inp + C.f * fb; if (++C.i >= C.b.length) C.i = 0; s += y; }
      for (var a = 0; a < 4; a++) { var A = ab[a], bo = A.b[A.i]; A.b[A.i] = s + bo * 0.5; if (++A.i >= A.b.length) A.i = 0; s = bo - s; }
      out[i] = (i < x.length ? x[i] : 0) + s * wet;
    }
    return out;
  }
  function finish(x, p, kroom) {
    var pre = N(0.004), y0 = buf(x.length + pre); y0.set(x, pre); x = y0; /* 4 ms of silence first: the first hit stays sharp */
    var n = x.length, pk = 0, i;
    for (i = 0; i < n; i++) pk = Math.max(pk, Math.abs(x[i])); if (pk > 0) mul(x, 1 / pk);
    var tone = (p.tone - 0.5) * 2, dist = p.dist;
    if (tone < 0) x = svf(x, 20000 * Math.pow(2, tone * 4), 0.6, 'lp');
    else if (tone > 0) { var hi = svf(x, 2500, 0.6, 'hp'); add(x, hi, 0, tone * 1.2); }
    if (dist > 0.01) x = svf(x, 18000 * Math.pow(2, -dist * 3.3), 0.6, 'lp');
    var room = cl(p.room + kroom, 0, 1);
    x = verb(x, room * 0.55 + dist * 0.35, cl(0.25 + room * 0.7 + dist * 0.2, 0, 1), 0.25 + dist * 0.35);
    var m = 0, y = 0, dc = 0; n = x.length;
    for (i = 0; i < n; i++) { dc += (x[i] - dc) * 0.0004; y = x[i] - dc; x[i] = y; m = Math.max(m, Math.abs(y)); }
    var end = n; while (end > N(0.05) && Math.abs(x[end - 1]) < m * 0.0015) end--; x = x.subarray(0, Math.min(n, end + N(0.02)));
    var g = m > 0 ? 0.89 * p.vol * (1 - 0.55 * dist) / m : 0, fi = N(0.002), fo = Math.min(N(0.03), x.length >> 2);
    for (i = 0; i < x.length; i++) { var v = x[i] * g; if (i < fi) v *= i / fi; if (i > x.length - fo) v *= (x.length - i) / fo; x[i] = v; }
    return Float32Array.from(x);
  }

  /* ---------------- the kinds ----------------
     each: [category, label, icon, character sliders [label, readout?], render(c)]. c = { r, R, P (pitch), T (time), a, b, c } */
  var pc = function (v) { return Math.round(v * 100) + '%'; };
  var cnt = function (lo, hi, one, many) { return function (v) { var k = Math.round(lo + v * (hi - lo)); return k + ' ' + (k === 1 ? one : many); }; };
  var K = {};
  function creature(c, o) { /* zombie, monster */
    var dur = o.dur * c.T, n = N(dur), r = c.r, R = c.R;
    var base = o.f0 * c.P, wander = smooth(r, n, 3), f0 = curve(n, function (t, u) { return base * (1 + o.arc * Math.sin(Math.PI * u) - o.fall * u + 0.05 * wander[Math.min(n - 1, Math.round(u * (n - 1)))]); });
    var v = voice(r, f0, o.jit, o.shim, o.sub), src = svf(v.x, 3200 * Math.sqrt(c.P), 0.7, 'lp');
    var openW = smooth(r, n, 2.5), open = curve(n, function (t, u) { return o.open * Math.pow(Math.sin(Math.PI * u), 0.6) + 0.12 * openW[Math.min(n - 1, Math.round(u * (n - 1)))]; });
    var voc = mouth(src, open, o.fs * Math.pow(c.P, 0.7), o.bw);
    var nz = white(r, n), br = buf(n); for (var i = 0; i < n; i++) { var q = v.ph[i]; br[i] = nz[i] * (0.25 + 0.75 * Math.exp(-q * 6)); }
    var rasp = svf(br, 1800 * Math.pow(c.P, 0.5), 0.9, 'bp'); add(voc, rasp, 0, o.rasp);
    if (o.subOsc) add(voc, osc(curve(n, function (t, u) { return f0[Math.min(n - 1, Math.round(u * (n - 1)))] / 2; }), 'sine'), 0, o.subOsc);
    var trem = smooth(r, n, 6), env = line(n, [[0, 0], [o.att * c.T, 1], [dur * 0.62, 0.85], [dur, 0]]);
    for (i = 0; i < n; i++) voc[i] *= env[i] * (1 - o.trem * 0.5 * (1 + trem[i]));
    return svf(drive(voc, o.drive), o.lp * Math.sqrt(c.P), 0.7, 'lp');
  }
  K.zombie = ['Creatures', 'Zombie', 'fa-skull', [['Growl'], ['Rasp'], ['Mouth', function (v) { return v < 0.33 ? 'closed (uu)' : v < 0.66 ? 'half (oh)' : 'open (aa)'; }]], function (c) {
    return creature(c, { dur: c.R(1.1, 1.9), f0: c.R(78, 102) * (1 - 0.22 * c.a), arc: c.R(0.08, 0.18), fall: c.R(0.12, 0.28), jit: 0.012 + 0.05 * c.a, shim: 0.1 + 0.25 * c.a, sub: 0.1 + 0.5 * c.a,
      open: 0.15 + 0.85 * c.c, fs: 0.92, bw: 1.6, rasp: 0.05 + 0.35 * c.b, att: c.R(0.12, 0.25), trem: 0.25, drive: 0.15 + 0.25 * c.a, lp: 3600 }); }];
  K.monster = ['Creatures', 'Monster roar', 'fa-dragon', [['Size'], ['Growl'], ['Rasp']], function (c) {
    return creature(c, { dur: c.R(1.4, 2.2), f0: c.R(58, 76) * (1 - 0.3 * c.a), arc: c.R(0.15, 0.3), fall: c.R(0.25, 0.4), jit: 0.02 + 0.07 * c.b, shim: 0.15 + 0.3 * c.b, sub: 0.25 + 0.55 * c.b,
      open: c.R(0.75, 1), fs: 0.78 - 0.22 * c.a, bw: 1.9, rasp: 0.2 + 0.6 * c.c, att: c.R(0.05, 0.1), trem: 0.15, drive: 0.45 + 0.4 * c.b, subOsc: 0.25 + 0.35 * c.a, lp: 2800 }); }];
  K.ghost = ['Creatures', 'Ghost', 'fa-ghost', [['Breath'], ['Wail'], ['Wobble']], function (c) {
    var dur = c.R(2, 3) * c.T, n = N(dur), base = c.R(330, 520) * c.P, up = (1 + 4 * c.b) * (c.r() < 0.5 ? 1 : -0.6), vib = smooth(c.r, n, 1.2);
    var f = curve(n, function (t, u) { var st = up * Math.sin(Math.PI * Math.min(1, u * 1.3)) + (0.15 + 0.5 * c.c) * Math.sin(TAU * 5.4 * t) + 0.4 * c.c * vib[Math.min(n - 1, Math.round(u * (n - 1)))]; return base * Math.pow(2, st / 12); });
    var v1 = osc(f, 'saw'), v2 = osc(curve(n, function (t, u) { return f[Math.min(n - 1, Math.round(u * (n - 1)))] * 1.006; }), 'saw', 0.3);
    add(v1, v2, 0, 0.8); var src = svf(v1, 1400, 0.7, 'lp'), voc = mouth(src, curve(n, function () { return 0.05; }), 1.1, 1.2);
    var br = svf(pink(c.r, n), curve(n, function (t, u) { return 900 + 1400 * u; }), 1.2, 'bp'); add(voc, br, 0, 0.3 + 1.6 * c.a);
    return mul(voc, line(n, [[0, 0], [0.5 * c.T, 1], [dur * 0.7, 0.8], [dur, 0]]));
  }];
  K.swing = ['Fighting', 'Sword swing', 'fa-slash', [['Weight'], ['Blade ring'], ['Swish', function (v) { return v < 0.33 ? 'soft' : v < 0.66 ? 'medium' : 'sharp'; }]], function (c) {
    var dur = c.R(0.3, 0.42) * c.T * (1 + 0.35 * c.a), n = N(dur + 0.6), m = N(dur), pk = c.R(0.4, 0.55), env = buf(n); env.set(bell(m, pk, 2.2));
    var lo = (300 - 120 * c.a) * c.P, hi = (1300 + 1700 * (1 - c.a)) * c.P * (0.7 + 0.6 * c.c), fc = buf(n), b = bell(m, pk, 1.4);
    for (var i = 0; i < n; i++) fc[i] = lo + (hi - lo) * (i < m ? b[i] : 0);
    var nz = add(white(c.r, n), pink(c.r, n), 0, 2), x = mul(svf(nz, fc, 1.2 + 1.8 * c.c, 'bp'), env);
    var edge = buf(n); for (i = 0; i < n; i++) edge[i] = fc[i] * 1.6; add(x, mul(svf(white(c.r, n), edge, 5, 'bp'), env), 0, 0.12 + 0.25 * c.c);
    if (c.b > 0.05) { var ex = mul(white(c.r, n), env), f = c.R(2100, 2600) * c.P; add(x, modal(svf(ex, 4000, 0.7, 'hp'), [[f, 0.4 + 0.5 * c.b, 1], [f * 2.71, 0.3 + 0.4 * c.b, 0.5], [f * 4.13, 0.25 + 0.3 * c.b, 0.3], [f * 1.004, 0.35 + 0.5 * c.b, 0.7]]), 0, c.b * c.b * 0.25); }
    return x;
  }];
  K.clash = ['Fighting', 'Sword clash', 'fa-khanda', [['Metal ring'], ['Scrape'], ['Hit power']], function (c) {
    var n = N(0.2 + 2.6 * (0.3 + 0.7 * c.a)), ex = burst(c.r, n, 3 + 4 * c.c, 1), x = buf(n), f = c.R(650, 1050) * c.P, RT = [1, 2.32, 3.74, 5.07, 6.6, 8.1, 9.6];
    if (c.b > 0.05) { var sn = N(c.R(0.12, 0.3)), sc = buf(n), g = smooth(c.r, n, 60); for (var i = 0; i < sn; i++) sc[i] = (c.r() * 2 - 1) * (0.4 + 0.6 * Math.abs(g[i])) * (1 - i / sn) * 0.35;
      add(ex, svf(sc, curve(n, function (t) { return 4200 - 9000 * t; }), 1.5, 'bp'), N(0.01), c.b); }
    for (var s = 0; s < 2; s++) { var fs = f * (s ? c.R(1.05, 1.12) : 1), modes = [];
      RT.forEach(function (q, k) { var d = (0.35 + 2.2 * c.a) / Math.sqrt(q), fq = fs * q * (1 + (c.r() - 0.5) * 0.03); modes.push([fq, d, 1 / (1 + k * 0.5)], [fq * 1.0031, d * 0.9, 0.6 / (1 + k * 0.5)]); });
      add(x, modal(svf(ex, 1200, 0.7, 'hp'), modes), 0, s ? 0.7 : 1); }
    add(x, ex, 0, 0.35 + 0.4 * c.c); return drive(x, 0.1 + 0.4 * c.c);
  }];
  K.punch = ['Fighting', 'Punch', 'fa-hand-fist', [['Weight'], ['Slap'], ['Crunch']], function (c) {
    var n = N(0.5), x = buf(n), w = c.a, f = curve(n, function (t) { return (55 + 95 * Math.exp(-t / 0.035)) * c.P * (1.15 - 0.35 * w); });
    add(x, mul(osc(f, 'sine'), decay(n, 0.002, 0.12 + 0.2 * w)), 0, 1);
    add(x, mul(svf(white(c.r, n), 2400 * c.P, 0.8, 'bp'), decay(n, 0.001, 0.05 + 0.03 * c.b)), 0, 0.2 + 0.8 * c.b);
    add(x, mul(svf(pink(c.r, n), 500 * c.P, 0.7, 'lp'), decay(n, 0.002, 0.09)), 0, 0.6);
    if (c.c > 0.05) for (var k = 0, m = 2 + Math.round(c.c * 5); k < m; k++) { var cr = burst(c.r, N(0.03), 0.4, 1); add(x, svf(cr, c.R(1500, 4200) * c.P, 4, 'bp'), N(c.R(0.004, 0.03)), c.c * 0.7); }
    return drive(x, 0.2 + 0.3 * w);
  }];
  K.arrow = ['Fighting', 'Arrow hit', 'fa-location-arrow', [['Whoosh'], ['Thunk'], ['Wobble']], function (c) {
    var fl = c.R(0.14, 0.22) * c.T, n = N(fl + 0.8), x = buf(n), m = N(fl), b = bell(m, 0.7, 2), fc = buf(n);
    for (var i = 0; i < n; i++) fc[i] = i < m ? (3200 - 1700 * i / m) * c.P : 1500;
    var env = buf(n); env.set(b); add(x, mul(svf(white(c.r, n), fc, 2.2, 'bp'), env), 0, 0.2 + 0.8 * c.a);
    var hit = buf(n), ex = burst(c.r, N(0.02), 2.5, 0.35), wood = modal(ex, [[c.R(170, 220) * c.P, 0.12, 1], [c.R(400, 470) * c.P, 0.09, 0.6], [c.R(720, 820) * c.P, 0.06, 0.4]]);
    add(hit, wood, 0, 1); add(hit, ex, 0, 0.5);
    if (c.c > 0.05) { var tw = N(0.5), tf = c.R(95, 140) * c.P, y = osc(curve(tw, function () { return tf; }), 'tri'), am = curve(tw, function (t) { return (0.55 + 0.45 * Math.sin(TAU * 16 * t)) * Math.exp(-t / 0.13); }); add(hit, mul(y, am), 0, c.c * 0.5); }
    return add(x, hit, m, 0.3 + 0.7 * c.b);
  }];
  K.gun = ['Fighting', 'Gunshot', 'fa-gun', [['Power'], ['Echo'], ['Crack']], function (c) {
    var n = N(1.2), x = buf(n);
    x[0] = 1; x[1] = 0.8; x[2] = -0.9; x[3] = -0.6; /* the crack (an N-shaped jump) */
    add(x, mul(svf(white(c.r, n), curve(n, function (t) { return 1500 + 5000 * (0.4 + 0.6 * c.c) * Math.exp(-t / 0.03); }), 0.7, 'lp'), decay(n, 0.0005, 0.12 + 0.12 * c.a)), 0, 0.9);
    add(x, mul(osc(curve(n, function (t) { return (42 + 90 * Math.exp(-t / 0.03)) * c.P; }), 'sine'), decay(n, 0.001, 0.2 + 0.25 * c.a)), 0, 0.5 + 0.6 * c.a);
    if (c.b > 0.05) { var dry = Float32Array.from(x), t = c.R(0.11, 0.18); for (var e = 0; e < 4; e++) { add(x, svf(dry, 2600 - e * 500, 0.6, 'lp'), N(t), c.b * 0.45 * Math.pow(0.55, e)); t += c.R(0.09, 0.24); } }
    return drive(x, 0.3 + 0.4 * c.a);
  }];
  K.boom = ['Fighting', 'Explosion', 'fa-burst', [['Size'], ['Debris'], ['Crack']], function (c) {
    var L = (1.6 + 1.8 * c.a) * c.T, n = N(L + 0.4), x = buf(n);
    add(x, mul(svf(white(c.r, n), 3000, 0.7, 'hp'), decay(n, 0.0005, 0.04 + 0.08 * c.c)), 0, 0.3 + 0.6 * c.c);
    add(x, mul(svf(brown(c.r, n), curve(n, function (t) { return (180 + 600 * Math.exp(-t / 0.15)) * c.P * (1.2 - 0.4 * c.a); }), 0.8, 'lp'), decay(n, 0.008, L)), 0, 1.4);
    add(x, mul(osc(curve(n, function (t) { return (28 + 50 * Math.exp(-t / 0.12)) * c.P; }), 'sine'), decay(n, 0.005, 0.9 + 0.8 * c.a)), 0, 0.7);
    add(x, mul(svf(pink(c.r, n), 600 * c.P, 0.8, 'bp'), decay(n, 0.004, 0.5)), 0, 0.6);
    if (c.b > 0.05) { var d = Math.round(8 + 50 * c.b); for (var k = 0; k < d; k++) { var t = 0.15 + Math.pow(c.r(), 1.8) * L * 0.8; add(x, svf(burst(c.r, N(0.03), c.R(1, 6), 1), c.R(900, 5000) * c.P, 3, 'bp'), N(t), c.b * 0.25 * Math.exp(-t / L) * c.R(0.4, 1)); } }
    return drive(x, 0.5 + 0.3 * c.a);
  }];
  K.creak = ['Doors and things', 'Door creak', 'fa-door-open', [['Creak speed', function (v) { return v < 0.33 ? 'slow' : v < 0.66 ? 'medium' : 'fast'; }], ['Squeak'], ['Wood size']], function (c) {
    /* the hinge sticks and slips: a train of tiny clicks whose rate wanders; the clicks shake the door (wood modes) */
    var dur = c.R(1, 2) * c.T, n = N(dur), x = buf(n), w = smooth(c.r, n, 2.2), w2 = smooth(c.r, n, 7), base = (22 + 150 * c.a) * Math.sqrt(c.P), p = 0, env = line(n, [[0, 0], [0.07, 1], [dur * 0.55, c.R(0.7, 1)], [dur - 0.12, 0.8], [dur, 0]]);
    var rt = buf(n), jt = 1;
    for (var i = 0; i < n; i++) { var rate = base * Math.pow(2, 1.1 * w[i] + 0.25 * w2[i]) * (0.6 + 0.8 * Math.sin(Math.PI * i / n)); rt[i] = rate; p += rate * jt / SR;
      if (p >= 1) { p -= 1; jt = 1 + (c.r() - 0.5) * 0.35; x[i] = env[i] * (0.4 + 0.6 * c.r()); if (i + 1 < n) x[i + 1] = -0.6 * x[i]; } }
    var f = (150 + 230 * (1 - c.c)) * c.P, RT = [1, 1.58, 2.37, 3.15, 4.6, 6.2, 8.4], modes = RT.map(function (q, k) { return [f * q * c.R(0.97, 1.03), 0.012 + 0.025 * (1 - k / 7), 1 / (1 + k * 0.35)]; }); /* wood is damped: wide, soft resonances */
    var y = modal(x, modes);
    if (c.b > 0.03) { var sq = c.R(1100, 2200) * c.P, sf = buf(n); for (i = 0; i < n; i++) sf[i] = sq * Math.pow(rt[i] / base, 0.35); add(y, svf(x, sf, 7, 'bp'), 0, c.b * 0.5); for (i = 0; i < n; i++) sf[i] *= 2.02; add(y, svf(x, sf, 9, 'bp'), 0, c.b * 0.2); }
    return y;
  }];
  K.slam = ['Doors and things', 'Door slam', 'fa-door-closed', [['Force'], ['Rattle'], ['Size']], function (c) {
    var n = N(1.4), x = buf(n), f = (95 + 60 * (1 - c.c)) * c.P, ex = burst(c.r, n, 6 + 6 * c.a, 0.25 + 0.5 * c.a);
    add(x, modal(ex, [1, 1.7, 2.9, 4.4, 6.1, 8.2].map(function (q, k) { return [f * q * c.R(0.97, 1.03), (0.18 + 0.3 * c.c) / (1 + k * 0.3), 1 / (1 + k * 0.4)]; })), 0, 1);
    add(x, ex, 0, 0.5);
    var lt = N(c.R(0.004, 0.02)), latch = buf(N(0.15)); latch[0] = 1; latch[1] = -1; add(x, modal(latch, [[c.R(2600, 3100) * c.P, 0.05, 1], [c.R(4000, 4400) * c.P, 0.04, 0.6], [c.R(6000, 6600) * c.P, 0.03, 0.4]]), lt, 0.5);
    if (c.b > 0.05) { var t = c.R(0.03, 0.07); for (var k = 0, m = 2 + Math.round(c.b * 6); k < m; k++) { var rb = burst(c.r, N(0.02), 1, 0.5); add(x, modal(rb, [[f * c.R(2.5, 4), 0.06, 1], [f * c.R(6, 9), 0.04, 0.5]]), N(t), c.b * 0.35 * Math.pow(0.7, k)); t += c.R(0.025, 0.06); } }
    return drive(x, 0.2 + 0.4 * c.a);
  }];
  K.knock = ['Doors and things', 'Knock', 'fa-hand', [['Knocks', cnt(1, 4, 'knock', 'knocks')], ['Force'], ['Wood size']], function (c) {
    var k = Math.round(1 + c.a * 3), gap = c.R(0.17, 0.24) * c.T, n = N(gap * k + 0.5), x = buf(n), f = (150 + 90 * (1 - c.c)) * c.P;
    var modes = [1, 1.6, 2.3, 3.4, 4.8].map(function (q, j) { return [f * q * c.R(0.97, 1.03), (0.07 + 0.12 * c.c) / (1 + j * 0.3), 1 / (1 + j * 0.45)]; });
    for (var j = 0; j < k; j++) { var ex = svf(burst(c.r, N(0.25), 2 + c.r(), 1), 500 + 2500 * c.b, 0.7, 'lp'), y = modal(ex, modes); add(y, ex, 0, 0.15); add(x, y, N(j * gap + (c.r() - 0.5) * 0.02), (0.6 + 0.4 * c.b) * (j === k - 1 && k > 2 ? 1.1 : c.R(0.8, 1))); }
    return x;
  }];
  var SURF = ['wood', 'stone', 'grass', 'gravel'];
  K.steps = ['Doors and things', 'Footsteps', 'fa-shoe-prints', [['Steps', cnt(1, 6, 'step', 'steps')], ['Weight'], ['Ground', function (v) { return SURF[Math.min(3, Math.floor(v * 4))]; }]], function (c) {
    var k = Math.round(1 + c.a * 5), gap = c.R(0.45, 0.58) * c.T, n = N(gap * k + 0.5), x = buf(n), sf = SURF[Math.min(3, Math.floor(c.c * 4))];
    for (var j = 0; j < k; j++) {
      var t0 = N(j * gap + (c.r() - 0.5) * 0.03), st = buf(N(0.4));
      [[0, 1], [c.R(0.06, 0.09), 0.55]].forEach(function (hp) { /* heel, then toe */
        var at = N(hp[0]), g = hp[1] * (0.7 + 0.6 * c.b), m = st.length - at, y;
        if (sf === 'wood') { var ex = burst(c.r, m, 4, 0.2 + 0.2 * c.b); y = modal(ex, [[c.R(110, 140) * c.P * (1.2 - 0.4 * c.b), 0.12, 1], [c.R(260, 320) * c.P, 0.08, 0.6], [c.R(520, 640) * c.P, 0.05, 0.3]]); add(y, ex, 0, 0.4); }
        else if (sf === 'stone') { var e2 = burst(c.r, m, 2, 0.55); y = svf(e2, c.R(1500, 2600) * c.P, 1.2, 'bp'); add(y, svf(e2, 180 * c.P, 0.8, 'lp'), 0, 0.8 * c.b + 0.3); }
        else { var len = sf === 'grass' ? c.R(0.09, 0.14) : c.R(0.1, 0.16), gr = buf(m), dens = sf === 'grass' ? 0.12 : 0.05;
          for (var i = 0, L = N(len); i < L && i < m; i++) if (c.r() < dens) gr[i] = (c.r() * 2 - 1) * Math.pow(1 - i / L, 1.5);
          y = sf === 'grass' ? svf(gr, 1300 * c.P, 0.6, 'lp') : svf(gr, c.R(2500, 4500) * c.P, 0.9, 'bp'); add(y, svf(burst(c.r, m, 10, 0.1), 160, 0.7, 'lp'), 0, 0.3 + 0.5 * c.b); }
        add(st, y, at, g);
      });
      add(x, st, t0, c.R(0.8, 1));
    }
    return x;
  }];
  K.glass = ['Doors and things', 'Glass break', 'fa-wine-glass', [['Size'], ['Shards'], ['Ring']], function (c) {
    var L = (0.8 + 1.2 * c.a) * c.T, n = N(L + 0.6), x = buf(n), ex = burst(c.r, n, 4, 1);
    add(x, svf(ex, 3500, 0.7, 'hp'), 0, 0.9); add(x, modal(ex, [[c.R(1100, 1700) * c.P, 0.08, 1], [c.R(2600, 3300) * c.P, 0.06, 0.7]]), 0, 0.5);
    for (var k = 0, m = Math.round(25 + 90 * c.b * (0.5 + c.a)); k < m; k++) {
      var t = Math.pow(c.r(), 2.2) * L, f = c.R(2200, 9500) * c.P, d = (0.04 + 0.35 * c.c) * c.R(0.5, 1.2), a = 0.12 * c.R(0.3, 1) * Math.exp(-t / (L * 0.6));
      ping(x, t, f, d, a, c.r() * TAU); ping(x, t, f * c.R(1.4, 2.7), d * 0.7, a * 0.5, c.r() * TAU);
      var tick = burst(c.r, N(0.004), 1, 1); add(x, svf(tick, f, 2, 'bp'), N(t), a * 0.8);
    }
    return x;
  }];
  K.coins = ['Doors and things', 'Coins', 'fa-coins', [['Coins', cnt(1, 5, 'coin', 'coins')], ['Metal ring'], ['Bounce']], function (c) {
    var k = Math.round(1 + c.a * 4), n = N(1.6 * c.T + 0.6), x = buf(n);
    for (var j = 0; j < k; j++) {
      var f = c.R(2300, 3600) * c.P, t = j ? c.R(0.02, 0.35) * c.T : 0, gap = c.R(0.09, 0.16) * c.T, a = c.R(0.6, 1), b = 1 + Math.round(c.c * 4);
      for (var h = 0; h < b && t < 1.6 * c.T; h++) {
        var d = (0.12 + 0.6 * c.b) * Math.pow(0.8, h); ping(x, t, f, d, a * 0.4, c.r() * TAU); ping(x, t, f * 2.76, d * 0.6, a * 0.25, c.r() * TAU); ping(x, t, f * 5.4, d * 0.35, a * 0.12, c.r() * TAU);
        add(x, svf(burst(c.r, N(0.006), 1, 1), 6000, 0.7, 'hp'), N(t), a * 0.3); t += gap; gap *= c.R(0.55, 0.7); a *= 0.6;
      }
    }
    return x;
  }];
  K.fire = ['Nature', 'Fire', 'fa-fire', [['Crackles'], ['Roar'], ['Hiss']], function (c) {
    var dur = c.R(2.2, 3) * c.T, n = N(dur), x = buf(n), lap = smooth(c.r, n, 4), lap2 = smooth(c.r, n, 1.3), env = line(n, [[0, 0], [0.25, 1], [dur - 0.3, 1], [dur, 0]]);
    var roar = svf(brown(c.r, n), 220 * c.P, 0.7, 'lp'), hiss = svf(pink(c.r, n), 2600, 0.7, 'hp');
    for (var i = 0; i < n; i++) { x[i] = roar[i] * (0.15 + 0.85 * c.b) * (0.55 + 0.45 * lap[i]) * 1.5 + hiss[i] * (0.05 + 0.4 * c.c) * (0.6 + 0.4 * lap2[i]); }
    var rate = 3 + 28 * c.a, t = c.R(0, 0.1);
    while (t < dur) { var m = 1 + Math.floor(c.r() * 4), f = c.R(1200, 6000) * c.P, a = c.R(0.15, 0.6) * (0.5 + c.a);
      for (var j = 0; j < m; j++) { var cr = burst(c.r, N(0.012), 0.5, 1); add(x, svf(cr, f * c.R(0.8, 1.25), 3, 'bp'), N(t + j * c.R(0.002, 0.012)), a); }
      t += -Math.log(1 - c.r() * 0.999) / rate; }
    return mul(x, env);
  }];
  K.wind = ['Nature', 'Wind', 'fa-wind', [['Gusts'], ['Howl'], ['Strength']], function (c) {
    var dur = c.R(2.6, 3.6) * c.T, n = N(dur), g = smooth(c.r, n, 0.35 + 0.9 * c.a), base = pink(c.r, n), fc = buf(n), amp = buf(n);
    for (var i = 0; i < n; i++) { var u = 0.5 + 0.5 * g[i]; fc[i] = (350 + 700 * u) * c.P; amp[i] = 0.35 + 0.65 * Math.pow(u, 1 + 2 * c.a); }
    var x = svf(base, fc, 0.8, 'bp'), hi = svf(base, 2800, 0.7, 'hp'); add(x, hi, 0, 0.08 + 0.35 * c.c);
    if (c.b > 0.04) { var hf = buf(n); for (i = 0; i < n; i++) hf[i] = fc[i] * 1.6; add(x, svf(base, hf, 10 + 14 * c.b, 'bp'), 0, c.b * 2.2); }
    mul(x, amp); return mul(x, line(n, [[0, 0], [0.45, 1], [dur - 0.5, 1], [dur, 0]]));
  }];
  K.rain = ['Nature', 'Rain', 'fa-cloud-rain', [['Heavy'], ['Big drops'], ['Puddles']], function (c) {
    var dur = c.R(2.6, 3.4) * c.T, n = N(dur), x = svf(pink(c.r, n), 4200, 0.6, 'bp');
    mul(x, 0.2 + 0.6 * c.a);
    var rate = 40 + 360 * c.a, t = 0;
    while (t < dur) { var big = c.r() < 0.1 + 0.5 * c.b, d = burst(c.r, N(0.006), big ? 3 : 1, 1); add(x, svf(d, c.R(1800, 7500), 2.2, 'bp'), N(t), big ? c.R(0.3, 0.7) : c.R(0.05, 0.25));
      if (c.r() < 0.04 + 0.4 * c.c) { var bl = N(c.R(0.015, 0.035)), f0 = c.R(700, 1900) * c.P, y = osc(curve(bl, function (q, u) { return f0 * (1 + 0.6 * u); }), 'sine'); add(x, mul(y, decay(bl, 0.001, 0.03)), N(t), c.R(0.08, 0.25)); }
      t += -Math.log(1 - c.r() * 0.999) / rate; }
    return mul(x, line(n, [[0, 0], [0.3, 1], [dur - 0.4, 1], [dur, 0]]));
  }];
  K.thunder = ['Nature', 'Thunder', 'fa-cloud-bolt', [['Crack'], ['Rumble'], ['Rolls', cnt(1, 4, 'roll', 'rolls')]], function (c) {
    var L = c.R(3, 4.6) * c.T, n = N(L), x = buf(n), rb = svf(brown(c.r, n), 160 * c.P, 0.7, 'lp'), env = buf(n), k = Math.round(1 + c.c * 3);
    for (var j = 0; j < k; j++) { var t0 = j ? c.R(0.3, L * 0.55) : c.R(0.02, 0.12), e = decay(n - N(t0), c.R(0.08, 0.3), c.R(1.5, 3) * c.T); add(env, e, N(t0), j ? c.R(0.45, 0.9) : 1); }
    for (var i = 0; i < n; i++) x[i] = rb[i] * env[i] * (0.4 + 1.2 * c.b);
    var cr = mul(svf(white(c.r, n), 1800, 0.7, 'hp'), decay(n, 0.001, c.R(0.25, 0.5)));
    for (j = 0; j < 4; j++) add(x, cr, N(c.R(0, 0.14)), (0.15 + 0.5 * c.a) * c.R(0.4, 1));
    return drive(x, 0.3);
  }];
  K.splash = ['Nature', 'Water splash', 'fa-water', [['Size'], ['Bubbles'], ['Spray']], function (c) {
    var n = N((0.9 + 0.6 * c.a) * c.T + 0.3), x = buf(n);
    add(x, mul(osc(curve(n, function (t) { return (70 + 60 * Math.exp(-t / 0.03)) * c.P; }), 'sine'), decay(n, 0.002, 0.12 + 0.1 * c.a)), 0, 0.5 + 0.4 * c.a);
    add(x, mul(svf(white(c.r, n), curve(n, function (t) { return (900 + 2200 * Math.exp(-t / 0.08)) * c.P; }), 0.9, 'bp'), decay(n, 0.003, 0.2 + 0.4 * c.a)), 0, 0.9);
    add(x, mul(svf(white(c.r, n), 5000, 0.7, 'hp'), mul(decay(n, 0.02, 0.4 + 0.5 * c.c), smooth(c.r, n, 30).map(function (v) { return 0.5 + 0.5 * v; }))), N(0.02), 0.05 + 0.45 * c.c);
    for (var k = 0, m = Math.round(4 + 26 * c.b); k < m; k++) { var t = c.R(0.03, 0.7) * c.T, bl = N(c.R(0.02, 0.06)), f0 = c.R(380, 1500) * c.P, y = osc(curve(bl, function (q, u) { return f0 * (1 + c.R(0.2, 0.6) * u); }), 'sine'); add(x, mul(y, decay(bl, 0.002, 0.04)), N(t), c.R(0.05, 0.22)); }
    return x;
  }];
  var ORDER = ['zombie', 'monster', 'ghost', 'swing', 'clash', 'punch', 'arrow', 'gun', 'boom', 'creak', 'slam', 'knock', 'steps', 'glass', 'coins', 'fire', 'wind', 'rain', 'thunder', 'splash'];
  var KROOM = { ghost: 0.45, slam: 0.12, knock: 0.08, creak: 0.06, clash: 0.08, gun: 0.1, thunder: 0.2, monster: 0.06 }; /* a little built-in space where it sounds right */
  var DEF = { pitch: 0, len: 1, vol: 0.8, tone: 0.5, room: 0.12, dist: 0 };
  function fix(p) {
    var o = {}, k; for (k in DEF) o[k] = DEF[k]; for (k in p) o[k] = p[k];
    o.kind = K[o.kind] ? o.kind : 'zombie'; o.seed = (o.seed >>> 0) || 1; o.v = 2;
    o.pitch = cl(+o.pitch || 0, -12, 12); o.len = cl(+o.len || 1, 0.5, 2); o.vol = cl(o.vol == null ? 0.8 : +o.vol, 0, 1); o.tone = cl(o.tone == null ? 0.5 : +o.tone, 0, 1); o.room = cl(+o.room || 0, 0, 1); o.dist = cl(+o.dist || 0, 0, 1);
    ['a', 'b', 'c'].forEach(function (q) { o[q] = cl(o[q] == null ? 0.5 : +o[q], 0, 1); });
    return o;
  }
  function render(p) {
    p = fix(p); var r = rng(p.seed), c = { r: r, R: function (a, b) { return a + r() * (b - a); }, P: Math.pow(2, p.pitch / 12), T: p.len, a: p.a, b: p.b, c: p.c };
    var x = K[p.kind][4](c); for (var i = 0; i < x.length; i++) if (!isFinite(x[i])) x[i] = 0;
    return finish(x, p, KROOM[p.kind] || 0);
  }
  /* a new take: a new seed and new character (keep = keep the sliders the person set) */
  function make(kind, keep) {
    var s = (Math.random() * 4294967295) >>> 1 || 7;
    if (keep) return fix(Object.assign({}, keep, { kind: kind, seed: s }));
    var r = Math.random; return fix({ kind: kind, seed: s, a: 0.2 + r() * 0.6, b: 0.2 + r() * 0.6, c: 0.2 + r() * 0.6 });
  }
  var SLIDERS = [ /* key, label, min, max, step, readout */
    ['pitch', 'Pitch', -12, 12, 0.5, function (v) { return v ? (v > 0 ? '+' : '') + v + ' notes' : 'normal'; }],
    ['len', 'Length', 0.5, 2, 0.05, function (v) { return Math.round(v * 100) + '%'; }],
    ['vol', 'Volume', 0, 1, 0.01, pc],
    ['tone', 'Tone', 0, 1, 0.01, function (v) { return v < 0.47 ? 'darker ' + Math.round((0.5 - v) * 200) + '%' : v > 0.53 ? 'brighter ' + Math.round((v - 0.5) * 200) + '%' : 'normal'; }],
    ['room', 'Room (echo)', 0, 1, 0.01, function (v) { return v < 0.04 ? 'none' : v < 0.35 ? 'small room' : v < 0.7 ? 'hall' : 'big hall'; }],
    ['dist', 'Distance', 0, 1, 0.01, function (v) { return v < 0.05 ? 'close' : v < 0.4 ? 'near' : v < 0.75 ? 'far' : 'very far'; }]
  ];
  window.GW_SFX_REAL = {
    version: '1.0.0', order: ORDER.slice(), render: render, make: make, fix: fix, sliders: SLIDERS,
    kind: function (id) { var k = K[id]; return k ? { id: id, cat: k[0], label: k[1], icon: k[2], ch: k[3].map(function (s) { return { label: s[0], fmt: s[1] || pc }; }) } : null; }
  };
})();
