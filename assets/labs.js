/* Interactive labs, part 1: physics, neurons, recording. Each lab computes its result from the stated model. */
(function () {
'use strict';
const E = window.EEG, TAU = Math.PI * 2, G = E.G; E.LABS = [];
const esc = s => String(s);
/* lab definition: id, title, group, blurb, things to try, setup(u) -> draw() */
E.lab = (id, title, group, blurb, tries, setup) => E.LABS.push({ id, title, group, blurb, tries, setup });
E.mountLab = function (el, id) {
  const L = E.LABS.find(l => l.id === id); if (!L) { el.textContent = 'Missing lab ' + id; return; }
  el.className = 'lab'; el.innerHTML = `<header><h3>${L.title}</h3><p>${L.blurb}</p></header><div class="lab-ctl"></div><div class="lab-view"></div><dl class="lab-out"></dl><details class="lab-try" open><summary>Try this</summary><ol>${L.tries.map(t => `<li>${t}</li>`).join('')}</ol></details>`;
  const ctl = el.querySelector('.lab-ctl'), view = el.querySelector('.lab-view'), out = el.querySelector('.lab-out'), v = {}; let draw = null, q = 0;
  const go = () => { if (q) return; q = requestAnimationFrame(() => { q = 0; if (el.isConnected && draw) draw(); }); };
  const u = {
    v, go, el: view,
    s(k, label, min, max, step, val, fmt) { v[k] = val; const f = typeof fmt === 'function' ? fmt : x => x + (fmt ? ' ' + fmt : ''); const d = document.createElement('label'); d.className = 'ctl'; d.innerHTML = `<span>${label}<output>${f(val)}</output></span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}">`; const i = d.querySelector('input'); i.addEventListener('input', () => { v[k] = +i.value; d.querySelector('output').textContent = f(v[k]); go(); }); ctl.append(d); return x => { i.value = x; v[k] = x; d.querySelector('output').textContent = f(x); go(); }; },
    c(k, label, opts, val, cb) { v[k] = val; const d = document.createElement('fieldset'); d.className = 'ctl seg'; d.innerHTML = `<legend>${label}</legend><div>${opts.map(o => `<button type="button" aria-pressed="${o[0] === val}" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>`; d.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const o = opts.find(o => String(o[0]) === b.dataset.v); v[k] = o[0]; d.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); if (cb) cb(o[0]); go(); }); ctl.append(d); },
    b(label, fn) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = label; b.addEventListener('click', () => { fn(); go(); }); ctl.append(b); return b; },
    cv(h, aria) { const d = document.createElement('div'); d.className = 'cvw'; const c = document.createElement('canvas'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', aria || L.title); d.append(c); view.append(d); return { el: c, get: hh => E.fit(c, hh || h) }; },
    r(label) { const d = document.createElement('div'); d.innerHTML = `<dt>${label}</dt><dd></dd>`; out.append(d); const x = d.querySelector('dd'); return t => { x.innerHTML = t; }; },
    div(cls) { const d = document.createElement('div'); d.className = cls || ''; view.append(d); return d; }
  };
  draw = L.setup(u); el._redraw = go; go();
};
const C = n => E.css('--c' + n), rnd = (x, d) => (+x).toFixed(d === undefined ? 1 : d);
const ticks = (a, b, n) => { const o = []; for (let i = 0; i <= n; i++) o.push(+(a + (b - a) * i / n).toFixed(6)); return o; };
const lab = E.lab;

/* ---- head model: 3 concentric shells, radii relative to scalp ---- */
const F1 = .87, F2 = .92, cn = (n, xi) => { const a = (n + 1) * xi + n, d = a * (n * xi / (n + 1) + 1) + (1 - xi) * a * (Math.pow(F1, 2 * n + 1) - Math.pow(F2, 2 * n + 1)) - n * (1 - xi) * (1 - xi) * Math.pow(F1 / F2, 2 * n + 1); return xi * Math.pow(2 * n + 1, 3) / (n * (n + 1) * d); };
/* scalp potential of a unit dipole at radius f (R=1, sigma=1): angle g from dipole axis position, ph azimuth from tangential direction */
E.shellV = function (f, xi, mr, mt, cg, cph) { let p0 = 1, p1 = cg, q1 = Math.sqrt(1 - cg * cg), q0 = 0, s = 0, fp = 1; for (let n = 1; n < 60; n++) { s += cn(n, xi) * fp * (n * mr * p1 + mt * cph * q1); const p2 = ((2 * n + 1) * cg * p1 - n * p0) / (n + 1), q2 = ((2 * n + 1) * cg * q1 - (n + 1) * q0) / n; p0 = p1; p1 = p2; q0 = q1; q1 = q2; fp *= f; if (fp < 1e-7) break; } return s / (4 * Math.PI); };

lab('synchrony', 'Why synchrony beats numbers', 'Physics and neurons', 'A scalp electrode adds up the currents of about 10⁸ neurons. Out-of-step sources mostly cancel and grow as √N; in-step sources add as N.',
  ['Set 1% synchronous with 10⁷ neurons. That 1% dominates the other 99%.', 'Shorten each potential to 1 ms, the width of an action potential, and watch the sum collapse with even a little jitter.', 'Set jitter to 0, then 20 ms: this is what "loss of synchrony" does to an evoked response.'],
  u => {
    u.s('n', 'Neurons', 2, 8, 1, 7, x => '10' + E.sup(x)); u.s('p', 'Synchronous share', 0, 20, .5, 1, '%'); u.s('w', 'Width of each potential', 1, 60, 1, 20, 'ms'); u.s('j', 'Timing jitter of the synchronous group', 0, 40, 1, 4, 'ms');
    const cv = u.cv(300), a = u.r('Synchronous group'), b = u.r('Unsynchronised rest'), d = u.r('Ratio');
    return () => {
      const v = u.v, N = 10 ** v.n, R = E.rng(5), { c, w, h } = cv.get(), narrow = w < 560, W1 = narrow ? w - 60 : w * .46 - 40;
      const ax = E.axes(c, { x: 40, y: 24, w: W1, h: narrow ? 100 : h - 60, x0: -100, x1: 150, y0: -1.2, y1: 1.6, xt: [-100, 0, 100], title: '40 synchronous neurons and their mean' });
      const sum = new Float64Array(250), sh = (t) => G(t, 0, v.w / 2.4);
      for (let k = 0; k < 40; k++) { const o = R.n() * v.j, y = Float64Array.from({ length: 250 }, (_, i) => sh(i - 100 - o)); y.forEach((q, i) => { sum[i] += q / 40; }); if (k < 14) E.line(c, ax, i => i - 100, y.map(q => q * .5 - 1), E.css('--faint'), 1); }
      E.line(c, ax, i => i - 100, sum, C(1), 2.5); const eff = Math.max(...sum);
      const s = N * v.p / 100 * eff, r = Math.sqrt(N * (1 - v.p / 100));
      a(s < 1 ? '0' : E.sci(s) + ' units'); b(E.sci(r) + ' units'); d(s < 1 ? '0' : '<b>' + (s / r < 10 ? rnd(s / r) : Math.round(s / r).toLocaleString()) + ' : 1</b>');
      const bx = narrow ? 40 : w * .54, by = narrow ? 170 : 24, a2 = E.axes(c, { x: bx, y: by, w: w - bx - 12, h: h - by - 36, x0: 2, x1: 8, y0: 0, y1: 8, xt: [2, 4, 6, 8], yt: [0, 4, 8], xf: x => '10' + E.sup(x), yf: x => '10' + E.sup(x), title: 'Summed signal vs number of neurons' });
      const xs = ticks(2, 8, 30); E.line(c, a2, xs, xs.map(x => Math.max(0, Math.log10(10 ** x * v.p / 100 * eff + 1e-9))), C(1), 2.5); E.line(c, a2, xs, xs.map(x => x / 2), C(4), 2); c.fillStyle = C(1); c.fillText('in step (N)', a2.X(2.2), a2.Y(6.9)); c.fillStyle = C(4); c.fillText('out of step (√N)', a2.X(5), a2.Y(1.3));
      [[s, 1], [r, 4]].forEach(q => { c.fillStyle = C(q[1]); c.beginPath(); c.arc(a2.X(v.n), a2.Y(Math.max(0, Math.log10(q[0] + 1e-9))), 5, 0, 7); c.fill(); });
    };
  });

lab('neuron', 'Build a spiking neuron', 'Physics and neurons', 'The Izhikevich model: two equations and four numbers reproduce most cortical firing patterns. Red marks are spikes. The lower trace is the slow synaptic current the scalp would favour.',
  ['Switch between regular-spiking and fast-spiking cells at the same input: fast-spiking basket cells pace gamma rhythms.', 'Choose "Thalamic burst" with low input. Rebound bursting like this drives spindles.', 'Raise the input slowly from 0 and find each cell\'s threshold.'],
  u => {
    const K = { rs: [.02, .2, -65, 8], ib: [.02, .2, -55, 4], ch: [.02, .2, -50, 2], fs: [.1, .2, -65, 2], tc: [.02, .25, -65, .05] };
    u.c('k', 'Cell type', [['rs', 'Regular spiking'], ['ib', 'Intrinsic bursting'], ['ch', 'Chattering'], ['fs', 'Fast spiking'], ['tc', 'Thalamic']], 'rs'); u.s('i', 'Input current', 0, 20, .5, 10); u.s('n', 'Input noise', 0, 10, .5, 1);
    const cv = u.cv(280), a = u.r('Firing rate'), b = u.r('Parameters a, b, c, d');
    return () => {
      const [A, B, Cc, D] = K[u.v.k], R = E.rng(2), T = 1000, dt = .25; let v = -65, z = B * v, sp = []; const V = [], S = []; let syn = 0;
      for (let i = 0; i < T / dt; i++) { const t = i * dt, I = t < 100 ? 0 : u.v.i + R.n() * u.v.n; v += dt * (.04 * v * v + 5 * v + 140 - z + I); z += dt * A * (B * v - z); let o = v; syn *= Math.exp(-dt / 12); if (v >= 30) { o = 30; v = Cc; z += D; sp.push(t); syn += 1; } V.push(o); S.push(syn); }
      const { c, w, h } = cv.get(), ax = E.axes(c, { x: 44, y: 24, w: w - 56, h: 150, x0: 0, x1: T, y0: -90, y1: 40, xt: ticks(0, 1000, 5), yt: [-65, 0, 30], title: 'Membrane potential (mV)' }); E.line(c, ax, i => i * dt, V, C(1), 1.4); c.fillStyle = C(5); sp.forEach(t => c.fillRect(ax.X(t) - .5, 20, 1.5, 7));
      const m = Math.max(1, ...S), a2 = E.axes(c, { x: 44, y: 212, w: w - 56, h: 36, x0: 0, x1: T, y0: 0, y1: m, title: 'Postsynaptic current it causes downstream', xl: 'time (ms)' }); E.line(c, a2, i => i * dt, S, C(3), 1.6);
      a(`<b>${rnd(sp.length / .9, 0)} per second</b>`); b(K[u.v.k].join(', '));
    };
  });

lab('volume', 'One dipole, two views: EEG and MEG', 'Physics and neurons', 'A current dipole inside a three-shell head (brain, skull, scalp), solved with the exact series solution. Maps are seen from above, nose up. Blue is negative, red positive.',
  ['Tilt from 0° (radial, crown of a gyrus) to 90° (tangential, wall of a sulcus). MEG is silent at 0° and strongest at 90°.', 'At 90° look directly above the source: the EEG there is zero. The maxima sit to either side.', 'Move the source deeper. Both maps spread and shrink, MEG faster.', 'Change skull conductivity: EEG blurs, MEG does not move at all.'],
  u => {
    u.s('a', 'Tilt from radial', 0, 90, 5, 40, '°'); u.s('f', 'Depth below scalp', 13, 70, 1, 18, x => rnd(x * .092, 1) + ' cm'); u.s('k', 'Brain-to-skull conductivity ratio', 1, 100, 1, 40, x => x + ' : 1'); u.s('o', 'Direction of tilt', 0, 180, 15, 0, '°');
    const g = u.div('duo'), mk = t => { const d = document.createElement('figure'); d.innerHTML = `<div class="cvw"><canvas role="img" aria-label="${t} map"></canvas></div><figcaption>${t}</figcaption>`; g.append(d); return d.querySelector('canvas'); }, c1 = mk('EEG: scalp potential'), c2 = mk('MEG: radial field'), r1 = u.r('EEG peak to peak, 20 nA·m'), r2 = u.r('MEG peak to peak, 20 nA·m'), r3 = u.r('EEG centre of the map');
    return () => {
      const v = u.v, f = 1 - v.f / 100, xi = 1 / v.k, th = v.a * Math.PI / 180, R = .092, Q = 20e-9, sig = .33, az = v.o * Math.PI / 180;
      /* source on an axis 25 degrees left of vertex */
      const tilt = .5, ax = [-Math.sin(tilt), 0, Math.cos(tilt)], e1 = [Math.cos(tilt), 0, Math.sin(tilt)], e2 = [0, 1, 0], tv = e1.map((q, i) => q * Math.cos(az) + e2[i] * Math.sin(az)), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      const N = 46, dirs = []; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = (i + .5) / N * 2 - 1, y = 1 - (j + .5) / N * 2, r = Math.hypot(x, y); if (r > 1) { dirs.push(null); continue; } const p = r * 1.75; dirs.push([r ? Math.sin(p) * x / r : 0, r ? Math.sin(p) * y / r : 0, Math.cos(p)]); }
      const ev = d => { const cg = Math.max(-1, Math.min(1, dot(d, ax))), s = Math.sqrt(1 - cg * cg) || 1e-9; return E.shellV(f, xi, Math.cos(th), Math.sin(th), cg, (dot(d, tv)) / s) * Q / (sig * R * R) * 1e6; };
      const mv = d => { const rs = 1.2, r = d.map(q => q * rs), r0 = ax.map(q => q * f), dl = r.map((q, i) => q - r0[i]), L = Math.hypot(dl[0], dl[1], dl[2]) ** 3, q = ax.map((k, i) => k * Math.cos(th) + tv[i] * Math.sin(th)), cr = [q[1] * dl[2] - q[2] * dl[1], q[2] * dl[0] - q[0] * dl[2], q[0] * dl[1] - q[1] * dl[0]]; return 1e-7 * Q * dot(cr, d) / L / (R * R) * 1e15; };
      const dr = (cv, fn, unit, scale) => { const val = dirs.map(d => d ? fn(d) : 0), hi = Math.max(...val), lo = Math.min(...val), mx = Math.max(scale, hi, -lo), { c, w, h } = E.fit(cv, 230), rr = Math.min(w / 2 - 12, h / 2 - 12), cx = w / 2, cy = h / 2 + 5, dk = document.documentElement.dataset.theme !== 'light'; E.image(c, cx - rr, cy - rr, 2 * rr, 2 * rr, N, N, (i, j) => { const k = j * N + i; return dirs[k] ? E.div(val[k] / mx, dk) : [0, 0, 0, 0]; }); c.strokeStyle = E.css('--muted'); c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, rr, 0, 7); c.moveTo(cx - 7, cy - rr); c.lineTo(cx, cy - rr - 9); c.lineTo(cx + 7, cy - rr); c.stroke(); const px = -tilt / 1.75 * rr; c.strokeStyle = E.css('--text'); c.lineWidth = 2; c.beginPath(); c.moveTo(cx + px, cy); c.lineTo(cx + px + Math.cos(az) * 26 * Math.sin(th), cy - Math.sin(az) * 26 * Math.sin(th)); c.stroke(); c.fillStyle = E.css('--text'); c.beginPath(); c.arc(cx + px, cy, 4, 0, 7); c.fill(); return [hi - lo, val]; };
      const e = dr(c1, ev, 'µV', 1e-3), m = dr(c2, mv, 'fT', 1); r1(`<b>${rnd(e[0], 2)} µV</b>`); r2(`<b>${rnd(m[0], 0)} fT</b>`); r3(v.a > 70 ? 'Between two poles, over neither' : v.a < 20 ? 'One main pole above the source' : 'Shifted away from the source');
    };
  });

lab('patch', 'How much cortex must fire to be seen?', 'Physics and neurons', 'A patch of superficial cortex becomes active with a set voltage across its layers. The model integrates a dipole layer over the patch and passes it through skull and scalp.',
  ['Start at 1 cm² with a 300 µV spike. It is lost in the background.', 'Grow the patch until it clears the noise. Published simultaneous recordings put this at roughly 6 to 20 cm².', 'Make the skull less conductive: small patches suffer far more than big ones.'],
  u => {
    u.s('l', 'Active area', 0, 2, .05, .4, x => rnd(10 ** x, x < 1 ? 1 : 0) + ' cm²'); u.s('v', 'Voltage across cortex', 50, 1000, 50, 300, 'µV'); u.s('k', 'Brain-to-skull conductivity ratio', 10, 100, 5, 40, x => x + ' : 1'); u.s('b', 'Background EEG', 5, 40, 5, 15, 'µV');
    const cv = u.cv(270), a = u.r('Peak at the scalp'), b = u.r('Reduction from cortex'), d = u.r('Visible in raw EEG?');
    const R = 9.2, f = .85, calc = (area, xi) => { const rr = f * R, x = Math.max(-1, 1 - area / (TAU * rr * rr)); let p0 = 1, p1 = x, s = 0, fp = 1; for (let n = 1; n < 90; n++) { const p2 = ((2 * n + 1) * x * p1 - n * p0) / (n + 1); s += cn(n, xi) * n * fp * (p0 - p2) / (2 * n + 1); p0 = p1; p1 = p2; fp *= f; } return s * f * f / 2; };
    return () => {
      const v = u.v, A = 10 ** v.l, xi = 1 / v.k, y = calc(A, xi) * v.v, { c, w } = cv.get(), xs = ticks(-.3, 2.3, 60), ys = xs.map(x => calc(10 ** x, xi) * v.v), top = Math.max(60, ...ys) * 1.1;
      const ax = E.axes(c, { x: 48, y: 26, w: w - 62, h: 190, x0: -.3, x1: 2.3, y0: 0, y1: top, xt: [0, .477, 1, 1.301, 1.699, 2], xf: x => Math.round(10 ** x), yt: ticks(0, Math.ceil(top / 20) * 20, 4).filter(q => q <= top).map(q => Math.round(q)), title: 'Scalp amplitude (µV) against active area', xl: 'area of cortex, cm² (log scale)' });
      c.fillStyle = E.css('--mark'); c.fillRect(ax.X(Math.log10(6)), 26, ax.X(Math.log10(20)) - ax.X(Math.log10(6)), 190); c.fillStyle = E.css('--muted'); c.fillText('6–20 cm²', ax.X(Math.log10(6)) + 4, 40);
      E.line(c, ax, xs, ys, C(1), 2.5); c.setLineDash([5, 4]); E.line(c, ax, [-.3, 2.3], [v.b * 2, v.b * 2], C(5), 1.5); c.setLineDash([]); c.fillStyle = C(5); c.fillText('2 × background', ax.X(-.25), ax.Y(v.b * 2) - 6); c.fillStyle = C(1); c.beginPath(); c.arc(ax.X(v.l), ax.Y(y), 6, 0, 7); c.fill();
      a(`<b>${rnd(y)} µV</b>`); b(y > .01 ? rnd(v.v / y, 0) + ' times smaller' : 'over 10,000 times'); d(y > 2 * v.b ? 'Yes' : y > v.b ? 'Borderline' : 'No: average many, or use intracranial electrodes');
    };
  });

lab('standing', 'Is alpha a standing wave?', 'Physics and neurons', 'Nunez\'s global model: signals travel around the cortex on long fibres, interfere, and only certain wavelengths survive. The result is a set of brain-sized resonances.',
  ['The default values are the worked example in Electric Fields of the Brain and give 10.5 Hz for mode 2.', 'Shrink the loop length (a smaller head). Frequencies rise. Slower conduction (less myelin, as in infants) lowers them.', 'Raise excitability B: modes slow down, then stop oscillating.'],
  u => {
    u.s('v', 'Conduction speed of long fibres', 300, 1000, 25, 750, x => x / 100 + ' m/s'); u.s('L', 'Loop length around one hemisphere', 40, 90, 1, 80, 'cm'); u.s('B', 'Excitability B', 0, 3, .1, 1.3); u.s('n', 'Mode shown', 1, 5, 1, 2); u.s('t', 'Phase of the cycle', 0, 360, 15, 0, '°');
    const cv = u.cv(270), out = u.r('Mode frequencies'), o2 = u.r('Dominant oscillation');
    const f = (n, v) => { const q = (TAU * n / v.L) ** 2 - (v.B * .1) ** 2; return q <= 0 ? 0 : v.v / TAU * Math.sqrt(q); };
    return () => {
      const v = u.v, { c, w } = cv.get(), fs = [1, 2, 3, 4, 5].map(n => f(n, v)); out(fs.map((x, i) => `${i + 1}: ${x ? rnd(x) + ' Hz' : 'no oscillation'}`).join(' · ')); const d = fs.find(x => x > 0); o2(d ? `<b>${rnd(d)} Hz</b>` : 'none');
      const nw = w < 560, cx = nw ? w / 2 : w * .24, cy = nw ? 74 : 140, r0 = nw ? 46 : 80, ph = v.t * Math.PI / 180; c.strokeStyle = E.css('--grid'); c.beginPath(); c.arc(cx, cy, r0, 0, 7); c.stroke(); c.lineWidth = 3; for (let i = 0; i < 240; i++) { const a = i / 240 * TAU, b = (i + 1.4) / 240 * TAU, z = q => r0 + r0 * .26 * Math.cos(v.n * q) * Math.cos(ph); c.strokeStyle = Math.cos(v.n * a) * Math.cos(ph) > 0 ? C(5) : C(1); c.beginPath(); c.moveTo(cx + Math.cos(a) * z(a), cy - Math.sin(a) * z(a)); c.lineTo(cx + Math.cos(b) * z(b), cy - Math.sin(b) * z(b)); c.stroke(); } c.fillStyle = E.css('--muted'); c.textAlign = 'center'; c.fillText('mode ' + v.n, cx, cy + 4); c.textAlign = 'left';
      const x = nw ? 36 : w * .5, y = nw ? 164 : 26, ax = E.axes(c, { x, y, w: w - x - 12, h: 270 - y - 40, x0: 0, x1: 45, y0: 0, y1: 1.1, xt: [0, 10, 20, 30, 40], xl: 'frequency (Hz)', title: 'Predicted resonances' }); c.fillStyle = E.css('--mark'); c.fillRect(ax.X(8), ax.s.y, ax.X(13) - ax.X(8), ax.s.h); fs.forEach((q, i) => { if (!q || q > 45) return; c.fillStyle = i + 1 === v.n ? C(1) : E.css('--faint'); const hh = 1 / (1 + i * .45); c.fillRect(ax.X(q) - 4, ax.Y(hh), 8, ax.Y(0) - ax.Y(hh)); c.fillText(i + 1, ax.X(q) - 3, ax.Y(hh) - 5); });
    };
  });

lab('kuramoto', 'How rhythms emerge from coupling', 'Physics and neurons', 'One hundred oscillators with slightly different natural frequencies (around 10 Hz) pull on each other. Past a critical coupling they lock and the summed signal appears.',
  ['Increase coupling slowly from 0. Synchrony does not grow evenly: it switches on.', 'Widen the spread of natural frequencies and find the new threshold.'],
  u => {
    u.s('k', 'Coupling strength', 0, 12, .25, 2); u.s('s', 'Spread of natural frequency', .2, 3, .1, .8, 'Hz'); const cv = u.cv(270), a = u.r('Order (0 to 1)'), b = u.r('Theoretical threshold');
    return () => {
      const v = u.v, R = E.rng(8), N = 100, dt = .005, th = [], om = []; for (let i = 0; i < N; i++) { th.push(R() * TAU); om.push(TAU * (10 + v.s * R.n())); } const sig = []; let or = 0;
      for (let s = 0; s < 1000; s++) { let x = 0, y = 0; th.forEach(t => { x += Math.cos(t) / N; y += Math.sin(t) / N; }); const r = Math.hypot(x, y), p = Math.atan2(y, x); for (let i = 0; i < N; i++) th[i] += dt * (om[i] + v.k * TAU / 2 * r * Math.sin(p - th[i])); if (s >= 600) { sig.push(x); or += r / 400; } }
      const { c, w } = cv.get(), nw = w < 560, r0 = nw ? 44 : 82, cx = r0 + 24, cy = nw ? 60 : 135; c.strokeStyle = E.css('--grid'); c.lineWidth = 1; c.beginPath(); c.arc(cx, cy, r0, 0, 7); c.stroke(); c.fillStyle = C(1); let x = 0, y = 0; th.forEach(t => { c.beginPath(); c.arc(cx + Math.cos(t) * r0, cy - Math.sin(t) * r0, 3, 0, 7); c.fill(); x += Math.cos(t) / N; y += Math.sin(t) / N; }); c.strokeStyle = C(5); c.lineWidth = 3; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + x * r0, cy - y * r0); c.stroke();
      const X = nw ? 40 : r0 * 2 + 80, Y = nw ? 146 : 26, ax = E.axes(c, { x: X, y: Y, w: w - X - 12, h: 270 - Y - 40, x0: 0, x1: 2, y0: -1, y1: 1, xt: [0, 1, 2], yt: [-1, 0, 1], title: 'Summed signal', xl: 'time (s)' }); E.line(c, ax, i => i * dt, sig, C(1), 1.6); a(`<b>${rnd(or, 2)}</b>`); b(rnd(2 * 2 / (Math.PI * (1 / (v.s * Math.sqrt(TAU)))) , 1));
    };
  });

lab('jansen', 'A cortical column in three equations', 'Physics and neurons', 'The Jansen-Rit neural mass model: pyramidal cells, excitatory interneurons and inhibitory interneurons in a loop. The same column makes noise, alpha or spike-like discharges.',
  ['At the default gains it produces alpha near 10 Hz.', 'Raise the excitatory gain A past about 4: rhythmic spike-like waves appear, a one-knob model of ictogenesis.', 'Raise the inhibitory gain B, as a benzodiazepine would, to calm it.'],
  u => {
    u.s('A', 'Excitatory gain A', 2, 6, .05, 3.25, 'mV'); u.s('B', 'Inhibitory gain B', 10, 40, .5, 22, 'mV'); u.s('C', 'Connectivity C', 60, 200, 5, 135); u.s('p', 'Mean input', 60, 320, 10, 200, '/s'); const cv = u.cv(330), a = u.r('Dominant frequency'), b = u.r('Amplitude');
    return () => {
      const { A, B, C: K, p } = u.v, a0 = 100, b0 = 50, S = v => 5 / (1 + Math.exp(.56 * (6 - v))), R = E.rng(4), y = [0, 0, 0, 0, 0, 0], dt = .001, o = [];
      for (let i = 0; i < 6096; i++) { const I = p + 22 * R.n() * 3.2, d = y => [y[3], y[4], y[5], A * a0 * S(y[1] - y[2]) - 2 * a0 * y[3] - a0 * a0 * y[0], A * a0 * (I + .8 * K * S(K * y[0])) - 2 * a0 * y[4] - a0 * a0 * y[1], B * b0 * .25 * K * S(.25 * K * y[0]) - 2 * b0 * y[5] - b0 * b0 * y[2]]; const k1 = d(y), k2 = d(y.map((q, j) => q + dt * k1[j])); for (let j = 0; j < 6; j++) y[j] += dt * (k1[j] + k2[j]) / 2; if (i >= 2000) o.push(y[1] - y[2]); }
      const { c, w } = cv.get(), mn = Math.min(...o), mx = Math.max(...o), pad = Math.max(1, (mx - mn) * .1), ax = E.axes(c, { x: 44, y: 26, w: w - 56, h: 130, x0: 0, x1: 4, y0: mn - pad, y1: mx + pad, xt: [0, 1, 2, 3, 4], yt: [Math.round(mn), Math.round(mx)], title: 'Pyramidal cell potential, the model EEG (mV)' }); E.line(c, ax, i => i * dt, o, C(1), 1.5);
      const P = E.welch(Float64Array.from(o), 1000, 2048, .5), nk = P.f.findIndex(f => f > 32), pp = P.p.slice(0, nk), k = pp.indexOf(Math.max(...pp.slice(3))), top = Math.max(...pp.slice(2)), a2 = E.axes(c, { x: 44, y: 208, w: w - 56, h: 80, x0: 0, x1: 30, y0: 0, y1: top * 1.1, xt: [0, 5, 10, 15, 20, 25, 30], xl: 'frequency (Hz)', title: 'Power spectrum' }); E.line(c, a2, P.f.slice(0, nk), pp, C(3), 2); a(`<b>${rnd(P.f[k])} Hz</b>`); b(rnd(mx - mn) + ' mV');
    };
  });

/* ---------- Recording ---------- */
lab('montage', 'Polarity and phase reversal', 'Recording', 'Click anywhere on the head to place a source. The same discharge is shown in four montages at once. Negative is up.',
  ['Place it on T3 and find the phase reversal in the bipolar chain: the electrode shared by the two channels pointing at each other.', 'Place it at the very front (Fp1). The end of the chain has no phase reversal: an easy way to miss a spike.', 'Widen the field. The bipolar channels shrink (neighbours cancel) while the average reference still shows it.', 'Put it on Cz and compare the ear and average reference.', 'Flip to a horizontal dipole: two maxima, one of each sign.'],
  u => {
    let src = [-.81, 0]; u.s('w', 'Width of the field', 15, 70, 5, 30, x => rnd(x * .11, 1) + ' cm'); u.c('p', 'Polarity', [[-1, 'Negative'], [1, 'Positive'], [0, 'Horizontal dipole']], -1);
    const g = u.div('mont'), hv = document.createElement('div'); hv.className = 'cvw'; hv.innerHTML = '<canvas role="img" aria-label="Head map, click to move source" style="cursor:crosshair"></canvas>'; g.append(hv); const hc = hv.firstChild, tv = document.createElement('div'); tv.className = 'cvw'; tv.innerHTML = '<canvas role="img" aria-label="Montage traces"></canvas>'; g.append(tv); const tc = tv.firstChild, a = u.r('Phase reversal at'), b = u.r('Largest in average reference'); let geo = null;
    hc.addEventListener('click', e => { const r = hc.getBoundingClientRect(), x = (e.clientX - r.left - geo.cx) / geo.R, y = -(e.clientY - r.top - geo.cy) / geo.R; if (Math.hypot(x, y) < 1.05) { src = [x, y]; u.go(); } });
    return () => {
      const v = {}, w = u.v.w / 100; E.EL.forEach(e => { const q = E.POS[e], d = (x, y) => Math.exp(-((q[0] - x) ** 2 + (q[1] - y) ** 2) / (2 * w * w)); v[e] = u.v.p === 0 ? 100 * (-d(src[0], src[1]) + .8 * d(src[0] + .55 * (src[0] > 0 ? -1 : 1), src[1] + .35)) : 100 * u.v.p * d(src[0], src[1]); });
      const sc = {}; E.SCALP.forEach(e => { sc[e] = v[e]; }); geo = E.topomap(hc, sc, 100, 250); const c0 = hc.getContext('2d'); c0.strokeStyle = E.css('--text'); c0.lineWidth = 2; c0.beginPath(); c0.arc(geo.cx + src[0] * geo.R, geo.cy - src[1] * geo.R, 8, 0, 7); c0.stroke(); c0.fillStyle = E.css('--muted'); c0.font = '10px ' + E.css('--mono'); c0.textAlign = 'center'; E.SCALP.forEach(e => c0.fillText(e, geo.cx + E.POS[e][0] * geo.R, geo.cy - E.POS[e][1] * geo.R - 5));
      const { c, w: W, h } = E.fit(tc, 330), left = src[0] <= 0.02, B = (left ? 'Fp1 F7 T3 T5 O1' : 'Fp2 F8 T4 T6 O2').split(' '), B2 = (left ? 'Fp1 F3 C3 P3 O1' : 'Fp2 F4 C4 P4 O2').split(' '); let m = 0; E.SCALP.forEach(e => { m += v[e] / 19; });
      const useT = Math.abs(src[0]) > .58 || (Math.abs(src[0]) > .3 && Math.abs(src[1]) > .6), ch = useT ? B : B2, bi = [0, 1, 2, 3].map(i => [ch[i] + '-' + ch[i + 1], v[ch[i]] - v[ch[i + 1]]]), ear = left ? 'A1' : 'A2', re = ch.map(e => [e + '-' + ear, v[e] - v[ear]]), av = ch.map(e => [e + '-Avg', v[e] - m]), la = ch.map(e => { const n = E.SCALP.filter(q => q !== e).sort((p, q) => Math.hypot(E.POS[e][0] - E.POS[p][0], E.POS[e][1] - E.POS[p][1]) - Math.hypot(E.POS[e][0] - E.POS[q][0], E.POS[e][1] - E.POS[q][1])).slice(0, 4); return [e + '-Lap', v[e] - n.reduce((s, q) => s + v[q] / 4, 0)]; });
      const col = [['Bipolar chain', bi], ['Ear reference', re], ['Average reference', av], ['Laplacian', la]], nc = W < 460 ? 2 : 4, cw = W / nc; col.forEach((k, i) => { const x = (i % nc) * cw, y0 = Math.floor(i / nc) * 165, rh = nc === 2 ? 27 : 56; c.fillStyle = E.css('--text'); c.font = '600 12px ' + E.css('--sans'); c.fillText(k[0], x + 4, y0 + 14); c.font = '11px ' + E.css('--mono'); k[1].forEach((q, j) => { const y = y0 + 36 + j * rh; c.fillStyle = E.css('--muted'); c.fillText(q[0], x + 4, y - (nc === 2 ? 2 : 8)); c.strokeStyle = C(1); c.lineWidth = 1.6; c.beginPath(); for (let t = 0; t <= 60; t++) { const yy = y + 4 + q[1] * .24 * (nc === 2 ? .5 : 1) * (G(t, 24, 2.6) - .28 * G(t, 36, 6)); const xx = x + 4 + (nc === 2 ? 52 : 0) + t / 60 * (cw - (nc === 2 ? 66 : 14)); t ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); }); });
      const pr = [0, 1, 2].filter(i => bi[i][1] * bi[i + 1][1] < 0 && Math.min(Math.abs(bi[i][1]), Math.abs(bi[i + 1][1])) > 3).sort((p, q) => Math.min(Math.abs(bi[q][1]), Math.abs(bi[q + 1][1])) - Math.min(Math.abs(bi[p][1]), Math.abs(bi[p + 1][1]))); a(pr.length ? `<b>${ch[pr[0] + 1]}</b>` : 'None: the maximum is at the end of the chain or too broad'); const mx = E.SCALP.slice().sort((p, q) => Math.abs(v[q] - m) - Math.abs(v[p] - m))[0]; b(`${mx}, ${rnd(v[mx] - m, 0)} µV`);
    };
  });

lab('adc', 'Sampling and digitising', 'Recording', 'The grey curve is the real signal. Dots are samples. The line joining them is all the computer will ever know.',
  ['Set 60 Hz mains noise and sample at 100 Hz: it returns as a convincing 40 Hz rhythm.', 'Now sample at 65 Hz: the same noise becomes 5 Hz "theta". Nothing after digitising can undo that, so analogue filtering must come first.', 'Drop to 6 bits on a ±5 mV range. The steps swallow the EEG.'],
  u => {
    u.s('f', 'Signal frequency', 1, 120, 1, 60, 'Hz'); u.s('s', 'Sampling rate', 50, 512, 1, 100, 'Hz'); u.s('b', 'Bits', 6, 24, 1, 16); u.s('r', 'Input range', .5, 200, .5, 5, x => '±' + x + ' mV'); u.s('a', 'Signal amplitude', 10, 200, 10, 50, 'µV'); const cv = u.cv(250), a = u.r('Appears as'), b = u.r('Nyquist limit'), d = u.r('Smallest step');
    return () => {
      const v = u.v, { c, w } = cv.get(), T = .25, ax = E.axes(c, { x: 48, y: 24, w: w - 60, h: 176, x0: 0, x1: 250, y0: -1.3 * v.a, y1: 1.3 * v.a, xt: [0, 50, 100, 150, 200, 250], yt: [-v.a, 0, v.a], title: 'Amplitude (µV)', xl: 'time (ms)' }), xs = ticks(0, 250, 1500); E.line(c, ax, xs, xs.map(t => v.a * Math.sin(TAU * v.f * t / 1000 + .4)), E.css('--faint'), 1.5);
      const lsb = 2 * v.r * 1000 / 2 ** v.b, sx = [], sy = []; for (let k = 0; k / v.s <= T; k++) { sx.push(k / v.s * 1000); sy.push(Math.round(v.a * Math.sin(TAU * v.f * k / v.s + .4) / lsb) * lsb); } const al = Math.abs(v.f - Math.round(v.f / v.s) * v.s), bad = v.f > v.s / 2; E.line(c, ax, sx, sy, C(bad ? 5 : 1), 2); c.fillStyle = C(bad ? 5 : 1); sx.forEach((x, i) => { c.beginPath(); c.arc(ax.X(x), ax.Y(Math.max(-1.3 * v.a, Math.min(1.3 * v.a, sy[i]))), 3, 0, 7); c.fill(); });
      a(bad ? `<b class="bad">${al} Hz (aliased)</b>` : `<b>${v.f} Hz, correct</b>`); b(v.s / 2 + ' Hz'); d(lsb < .1 ? lsb.toPrecision(2) + ' µV' : `${lsb.toPrecision(3)} µV${lsb > 1 ? ', too coarse for EEG' : ''}`);
    };
  });

lab('cmrr', 'Why electrode impedance matters', 'Recording', 'Mains voltage couples equally onto the whole body. An ideal differential amplifier subtracts it. Mismatched electrodes turn part of it into signal.',
  ['Raise only electrode 2 to 40 kΩ with an old 10 MΩ amplifier. The common voltage leaks in.', 'Lower both to the same value. Balance matters more than low values.', 'Switch to 1 GΩ input impedance: this is why modern high-impedance caps work at all.'],
  u => {
    u.s('a', 'Electrode 1 impedance', 1, 100, 1, 5, 'kΩ'); u.s('b', 'Electrode 2 impedance', 1, 100, 1, 5, 'kΩ'); u.s('z', 'Amplifier input impedance', 6, 10, .5, 7, x => x < 9 ? Math.round(10 ** (x - 6)) + ' MΩ' : Math.round(10 ** (x - 9)) + ' GΩ'); u.s('m', 'Common-mode rejection', 60, 120, 5, 100, 'dB'); u.s('c', 'Mains on the body', 1, 100, 1, 20, 'mV'); const cv = u.cv(230), o = u.r('Mains left in the recording'), p = u.r('From the mismatch'), q = u.r('From the amplifier');
    return () => {
      const v = u.v, zi = 10 ** v.z, mis = v.c * 1000 * Math.abs(v.a - v.b) * 1000 / zi, amp = v.c * 1000 / 10 ** (v.m / 20), tot = mis + amp, r = new E.Rec(3, 2, 500); r.base(5).alpha(10, 30); const y = r.V.O1.map((x, i) => x + tot * Math.sin(TAU * 50 * i / 500)), { c, w } = cv.get(), ax = E.axes(c, { x: 44, y: 24, w: w - 56, h: 160, x0: 0, x1: 2, y0: -100, y1: 100, xt: [0, .5, 1, 1.5, 2], yt: [-100, 0, 100], title: 'Recorded channel (µV)', xl: 'time (s)' }); E.line(c, ax, i => i / 500, y, C(tot > 5 ? 5 : 1), 1.2); o(`<b class="${tot > 5 ? 'bad' : ''}">${tot.toPrecision(2)} µV</b>`); p(mis.toPrecision(2) + ' µV'); q(amp.toPrecision(2) + ' µV');
    };
  });

lab('filters', 'What filters do to a spike', 'Recording', 'A spike and slow wave with drift, muscle-like noise and mains. Faint is the clean original; bright is what you would see.',
  ['Set the low filter to 5 Hz: the slow wave vanishes and an extra false phase appears.', 'Set the high filter to 15 Hz: the spike becomes a harmless-looking bump. This is how over-filtering hides epilepsy.', 'Switch between causal and zero-phase and watch the timing of the peak.', 'With the notch on, look for ringing after the spike.'],
  u => {
    u.c('l', 'Low filter (high-pass)', [[.1, '0.1 Hz'], [.5, '0.5 Hz'], [1, '1 Hz'], [5, '5 Hz']], .5); u.c('h', 'High filter (low-pass)', [[15, '15 Hz'], [35, '35 Hz'], [70, '70 Hz'], [200, '200 Hz']], 70); u.c('n', 'Notch', [[0, 'Off'], [60, '60 Hz']], 0); u.c('z', 'Direction', [[0, 'Causal (live)'], [1, 'Zero-phase (offline)']], 0); u.s('m', 'Mains noise', 0, 40, 5, 10, 'µV');
    const cv = u.cv(350), a = u.r('Spike height'), b = u.r('Peak moved by'), d = u.r('Slow wave'); const fs = 1000;
    return () => {
      const v = u.v, n = 6000, R = E.rng(9), W = E.W.sw(.05, .3, .7), cl = Float64Array.from({ length: n }, (_, i) => 100 * W(i / fs - 3)), x = cl.map((q, i) => q + v.m * Math.sin(TAU * 60 * i / fs) + 40 * Math.sin(TAU * .15 * i / fs + .6) + R.n() * 3), Q = [E.biquad('hp', v.l, fs), E.biquad('lp', v.h, fs)]; if (v.n) Q.push(E.biquad('notch', 60, fs, 4)); const y = E.filt(x, Q, !!v.z), { c, w } = cv.get(), s0 = 2600, s1 = 4200;
      const ax = E.axes(c, { x: 48, y: 24, w: w - 60, h: 180, x0: -400, x1: 1200, y0: 110, y1: -120, xt: [0, 400, 800, 1200], yt: [-100, 0, 100], title: 'Potential (µV), negative up', xl: 'ms' }); E.line(c, ax, i => i - 400, cl.slice(s0, s1), E.css('--faint'), 2); E.line(c, ax, i => i - 400, y.slice(s0, s1), C(1), 1.8);
      let k = 2900; for (let i = 2900; i < 3150; i++) if (y[i] < y[k]) k = i; let sl = 0; for (let i = 3150; i < 3400; i++) sl = Math.max(sl, y[i]); a(`<b>${rnd(-y[k], 0)} of 100 µV</b>`); b(rnd(k - 3000, 0) + ' ms'); d(`${rnd(sl, 0)} of 70 µV`);
      const a2 = E.axes(c, { x: 48, y: 250, w: w - 60, h: 64, x0: -1, x1: 2.3, y0: 0, y1: 1.05, xt: [-1, 0, 1, 1.845, 2], xf: q => rnd(10 ** q, q < 0 ? 1 : 0), yt: [0, 1], title: 'Gain at each frequency', xl: 'Hz (log scale)' }), fx = ticks(-1, 2.3, 300); E.line(c, a2, fx, fx.map(q => Q.reduce((g, z) => g * E.gain(z, 10 ** q, fs).mag, 1) ** (v.z ? 2 : 1)), C(3), 2);
    };
  });

lab('ica', 'Unmixing with ICA', 'Recording', 'Three hidden sources are mixed into five channels. FastICA sees only the channels and must find the sources. It runs for real each time.',
  ['Tick off the blink component and compare the cleaned channels with the truth.', 'Set data length to 2 s: separation gets worse. Rule of thumb: far more samples than channels squared.', 'Make the sources Gaussian. ICA fails completely, because it works by finding non-Gaussian directions.', 'Note that component order and sign are arbitrary.'],
  u => {
    u.s('t', 'Length of data', 2, 40, 1, 20, 's'); u.c('g', 'Sources', [[0, 'Alpha, blinks, heartbeat'], [1, 'All Gaussian noise']], 0); u.s('n', 'Sensor noise', 0, 8, .5, 1, 'µV'); let off = {}; const lg = u.div('checks'), cv = u.cv(430), a = u.r('Match to true sources'), b = u.r('Error left in channels'); let key = '', st = null; lg.innerHTML = [0, 1, 2].map(i => `<label class="chk"><input type="checkbox" checked data-i="${i}">Keep component ${i + 1}</label>`).join(''); lg.addEventListener('change', e => { off[e.target.dataset.i] = !e.target.checked; u.go(); });
    const cor = (p, q) => { let a = 0, b = 0, n = p.length, x = 0, y = 0, z = 0; for (let i = 0; i < n; i++) { a += p[i] / n; b += q[i] / n; } for (let i = 0; i < n; i++) { x += (p[i] - a) * (q[i] - b); y += (p[i] - a) ** 2; z += (q[i] - b) ** 2; } return x / Math.sqrt(y * z); };
    return () => {
      const v = u.v, k = [v.t, v.g, v.n].join(), names = ['Fp1', 'F3', 'C3', 'P3', 'O1'];
      if (k !== key) { key = k; const r = new E.Rec(11, v.t, 100), n = r.n; let S; if (v.g) S = [0, 1, 2].map(() => Float64Array.from({ length: n }, () => r.R.n())); else { const bl = new Float64Array(n); for (let t = 1.1; t < v.t; t += r.R.r(1.4, 3)) for (let i = 0; i < n; i++) bl[i] += E.W.blink(i / 100 - t); r.ecg(70, 0); S = [r.band(10, .8), bl, r.extra.ECG]; } const A = [[.12, 1, .22], [.2, .42, .28], [.45, .12, .3], [.8, .03, .3], [1, .01, .32]], amp = v.g ? [25, 25, 25] : [38, 130, 40], X = A.map(row => Float64Array.from({ length: n }, (_, t) => row.reduce((s, q, j) => s + q * amp[j] * S[j][t], 0) + r.R.n() * v.n));
        /* reduce to 3 principal components, then unmix */
        const mean = X.map(q => q.reduce((s, z) => s + z, 0) / n), X0 = X.map((q, i) => q.map(z => z - mean[i])), Co = X0.map(p => Float64Array.from(X0.map(q => { let s = 0; for (let i = 0; i < n; i++) s += p[i] * q[i]; return s / n; }))), e = E.M.eig(Co), P = [0, 1, 2].map(j => Float64Array.from(e.vectors.map(r => r[j]))), Y = E.M.mul(P, X0), ic = E.fastica(Y, 2), mix = E.M.mul(E.M.t(P), ic.mix); st = { S, X: X0, ic, mix, n, A, amp }; }
      const { S, X, ic, mix, n } = st, { c, w } = cv.get(), T = Math.min(8, v.t), m = Math.min(n, T * 100), nw = w < 560, x1 = 44, W1 = w - 54, cl = X.map((q, i) => { const o = q.slice(0, m); for (let j = 0; j < 3; j++) if (off[j]) for (let t = 0; t < m; t++) o[t] -= mix[i][j] * ic.S[j][t]; return o; });
      c.fillStyle = E.css('--text'); c.fillText('Channels: recorded (faint) and cleaned (bright)', 0, 14); X.forEach((q, i) => { const y0 = 42 + i * 40, ax = { X: z => x1 + z / T * W1, Y: z => y0 - z * -.22 * 1, s: { x: x1, y: y0 - 22, w: W1, h: 44 } }; E.line(c, ax, t => t / 100, q.slice(0, m), E.css('--faint'), 1.4); E.line(c, ax, t => t / 100, cl[i], C(1), 1.3); c.fillStyle = E.css('--muted'); c.fillText(names[i], 0, y0 + 4); });
      c.fillStyle = E.css('--text'); c.fillText('Components ICA found', 0, 258); const best = []; for (let j = 0; j < 3; j++) { const y0 = 290 + j * 48, q = ic.S[j].slice(0, m), M = Math.max(...q.map(Math.abs)); E.line(c, { X: z => x1 + z / T * W1, Y: z => y0 - z / M * 19, s: { x: x1, y: y0 - 22, w: W1, h: 44 } }, t => t / 100, q, off[j] ? E.css('--faint') : C(j + 2), 1.4); c.fillStyle = E.css('--muted'); c.fillText('IC' + (j + 1), 0, y0 + 4); best.push(Math.max(...S.map(s => Math.abs(cor(s, ic.S[j]))))); }
      a('<b>' + best.map(q => rnd(q, 2)).join(' · ') + '</b> (1 is perfect)'); let err = 0; const tr = 0; if (v.g) b('not applicable'); else { for (let i = 0; i < 5; i++) for (let t = 0; t < m; t++) err += (cl[i][t] - st.A[i][0] * st.amp[0] * S[0][t]) ** 2; b(rnd(Math.sqrt(err / 5 / m)) + ' µV compared with pure brain signal'); }
    };
  });
E._u = { C, rnd, ticks, cn };
})();
