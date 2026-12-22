/* Signal engine: random numbers, DSP, linear algebra, canvas helpers, EEG synthesiser. No dependencies. */
(function (root) {
'use strict';
const E = root.EEG = root.EEG || {};
const TAU = Math.PI * 2;

/* ---------- random ---------- */
E.rng = function (seed) {
  let a = seed >>> 0;
  const u = function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  u.n = function () { let x = 0, y = 0; while (x === 0) x = u(); y = u(); return Math.sqrt(-2 * Math.log(x)) * Math.cos(TAU * y); };
  u.r = function (lo, hi) { return lo + (hi - lo) * u(); };
  return u;
};

/* ---------- Fourier ---------- */
E.fft = function (re, im, inverse) {
  const n = re.length;
  if (n & (n - 1)) throw new Error('fft length must be a power of 2');
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit;
    if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = TAU / len * (inverse ? 1 : -1), h = len >> 1;
    for (let k = 0; k < h; k++) {
      const c = Math.cos(ang * k), s = Math.sin(ang * k);
      for (let i = k; i < n; i += len) {
        const j = i + h, xr = re[j] * c - im[j] * s, xi = re[j] * s + im[j] * c;
        re[j] = re[i] - xr; im[j] = im[i] - xi; re[i] += xr; im[i] += xi;
      }
    }
  }
  if (inverse) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
};
E.pow2 = n => { let p = 1; while (p < n) p <<= 1; return p; };
E.windows = {
  rect: () => 1,
  hann: (i, n) => 0.5 - 0.5 * Math.cos(TAU * i / (n - 1)),
  hamming: (i, n) => 0.54 - 0.46 * Math.cos(TAU * i / (n - 1)),
  blackman: (i, n) => 0.42 - 0.5 * Math.cos(TAU * i / (n - 1)) + 0.08 * Math.cos(2 * TAU * i / (n - 1))
};
/* one-sided power spectral density, units^2/Hz */
E.psd = function (x, fs, win, nfft) {
  const n = x.length, N = nfft || E.pow2(n), re = new Float64Array(N), im = new Float64Array(N), w = E.windows[win || 'hann'];
  let mean = 0, U = 0; for (let i = 0; i < n; i++) mean += x[i] / n;
  for (let i = 0; i < n; i++) { const g = w(i, n); re[i] = (x[i] - mean) * g; U += g * g; }
  E.fft(re, im);
  const h = N / 2 + 1, p = new Float64Array(h), f = new Float64Array(h);
  for (let k = 0; k < h; k++) { p[k] = (re[k] * re[k] + im[k] * im[k]) / (fs * U) * (k === 0 || k === N / 2 ? 1 : 2); f[k] = k * fs / N; }
  return { f, p };
};
E.welch = function (x, fs, segLen, overlap, win) {
  const L = Math.min(segLen, x.length), step = Math.max(1, Math.floor(L * (1 - overlap))), N = E.pow2(L);
  let acc = null, c = 0, f = null;
  for (let s = 0; s + L <= x.length; s += step) {
    const r = E.psd(x.slice(s, s + L), fs, win || 'hann', N); f = r.f;
    if (!acc) acc = r.p; else for (let k = 0; k < acc.length; k++) acc[k] += r.p[k]; c++;
  }
  for (let k = 0; k < acc.length; k++) acc[k] /= c;
  return { f, p: acc, segments: c };
};
/* complex Morlet wavelet transform at one frequency, via FFT. Returns {re, im} */
E.morlet = function (x, fs, f0, cycles) {
  const n = x.length, N = E.pow2(n * 2), re = new Float64Array(N), im = new Float64Array(N);
  for (let i = 0; i < n; i++) re[i] = x[i];
  E.fft(re, im);
  const s = cycles / (TAU * f0), sf = 1 / (TAU * s);
  for (let k = 0; k < N; k++) {
    const f = k <= N / 2 ? k * fs / N : (k - N) * fs / N;
    const g = f <= 0 ? 0 : 2 * Math.exp(-0.5 * Math.pow((f - f0) / sf, 2));
    re[k] *= g; im[k] *= g;
  }
  E.fft(re, im, true);
  return { re: re.slice(0, n), im: im.slice(0, n) };
};
/* analytic signal of a band-passed copy: Gaussian band */
E.analytic = function (x, fs, f0, bw) {
  return E.morlet(x, fs, f0, f0 / bw);
};

/* ---------- filters (RBJ biquads) ---------- */
E.biquad = function (type, f0, fs, Q) {
  const w = TAU * f0 / fs, c = Math.cos(w), s = Math.sin(w), al = s / (2 * (Q || Math.SQRT1_2));
  let b0, b1, b2; const a0 = 1 + al, a1 = -2 * c, a2 = 1 - al;
  if (type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; }
  else if (type === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; }
  else if (type === 'notch') { b0 = 1; b1 = -2 * c; b2 = 1; }
  else { b0 = al; b1 = 0; b2 = -al; }
  return [b0 / a0, b1 / a0, b2 / a0, a1 / a0, a2 / a0];
};
E.runBiquad = function (q, x) {
  const y = new Float64Array(x.length), k = q;
  /* start in steady state for the first sample to limit the switch-on transient */
  const dc = (k[0] + k[1] + k[2]) / (1 + k[3] + k[4]);
  let x1 = x[0], x2 = x[0], y1 = x[0] * dc, y2 = y1;
  for (let i = 0; i < x.length; i++) { const v = k[0] * x[i] + k[1] * x1 + k[2] * x2 - k[3] * y1 - k[4] * y2; x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v; }
  return y;
};
E.filt = function (x, coefs, zeroPhase) {
  let y = Float64Array.from(x);
  coefs.forEach(q => { y = E.runBiquad(q, y); });
  if (zeroPhase) { y.reverse(); coefs.forEach(q => { y = E.runBiquad(q, y); }); y.reverse(); }
  return y;
};
E.gain = function (q, f, fs) {
  const w = TAU * f / fs, c = Math.cos(w), s = Math.sin(w), c2 = Math.cos(2 * w), s2 = Math.sin(2 * w);
  const nr = q[0] + q[1] * c + q[2] * c2, ni = -(q[1] * s + q[2] * s2), dr = 1 + q[3] * c + q[4] * c2, di = -(q[3] * s + q[4] * s2);
  const d = dr * dr + di * di;
  return { mag: Math.sqrt((nr * nr + ni * ni) / d), ph: Math.atan2(ni * dr - nr * di, nr * dr + ni * di) };
};

/* ---------- linear algebra (arrays of arrays) ---------- */
const M = E.M = {
  zeros: (r, c) => Array.from({ length: r }, () => new Float64Array(c)),
  t: A => { const R = M.zeros(A[0].length, A.length); for (let i = 0; i < A.length; i++) for (let j = 0; j < A[0].length; j++) R[j][i] = A[i][j]; return R; },
  mul: (A, B) => { const r = A.length, n = B.length, c = B[0].length, R = M.zeros(r, c); for (let i = 0; i < r; i++) for (let k = 0; k < n; k++) { const a = A[i][k]; if (a) for (let j = 0; j < c; j++) R[i][j] += a * B[k][j]; } return R; },
  vec: (A, v) => A.map(row => { let s = 0; for (let j = 0; j < v.length; j++) s += row[j] * v[j]; return s; }),
  inv: A => {
    const n = A.length, a = A.map((r, i) => { const v = new Float64Array(2 * n); v.set(r); v[n + i] = 1; return v; });
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(a[r][c]) > Math.abs(a[p][c])) p = r;
      const t = a[c]; a[c] = a[p]; a[p] = t; const d = a[c][c] || 1e-300;
      for (let j = 0; j < 2 * n; j++) a[c][j] /= d;
      for (let r = 0; r < n; r++) if (r !== c) { const f = a[r][c]; if (f) for (let j = c; j < 2 * n; j++) a[r][j] -= f * a[c][j]; }
    }
    return a.map(r => r.slice(n));
  },
  /* symmetric eigendecomposition (Jacobi); returns values descending and vectors as columns */
  eig: S => {
    const n = S.length, A = S.map(r => Float64Array.from(r)), V = M.zeros(n, n); for (let i = 0; i < n; i++) V[i][i] = 1;
    for (let sweep = 0; sweep < 60; sweep++) {
      let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] * A[i][j];
      if (off < 1e-18) break;
      for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-15) continue;
        const th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (let k = 0; k < n; k++) { const x = A[k][p], y = A[k][q]; A[k][p] = c * x - s * y; A[k][q] = s * x + c * y; }
        for (let k = 0; k < n; k++) { const x = A[p][k], y = A[q][k]; A[p][k] = c * x - s * y; A[q][k] = s * x + c * y; }
        for (let k = 0; k < n; k++) { const x = V[k][p], y = V[k][q]; V[k][p] = c * x - s * y; V[k][q] = s * x + c * y; }
      }
    }
    const idx = Array.from({ length: n }, (_, i) => i).sort((a, b) => A[b][b] - A[a][a]);
    return { values: idx.map(i => A[i][i]), vectors: V.map(r => Float64Array.from(idx.map(i => r[i]))) };
  }
};
/* FastICA, symmetric, tanh nonlinearity. X: channels x time. */
E.fastica = function (X, seed) {
  const m = X.length, n = X[0].length, mean = X.map(r => r.reduce((a, b) => a + b, 0) / n), Z0 = X.map((r, i) => Float64Array.from(r, v => v - mean[i]));
  const C = M.zeros(m, m); for (let i = 0; i < m; i++) for (let j = i; j < m; j++) { let s = 0; for (let t = 0; t < n; t++) s += Z0[i][t] * Z0[j][t]; C[i][j] = C[j][i] = s / n; }
  const e = M.eig(C), Wh = M.zeros(m, m); for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) Wh[i][j] = e.vectors[j][i] / Math.sqrt(Math.max(e.values[i], 1e-12));
  const Z = M.mul(Wh, Z0), R = E.rng(seed || 3); let W = M.zeros(m, m); for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) W[i][j] = R.n();
  const sym = W => { const q = M.eig(M.mul(W, M.t(W))), D = M.zeros(m, m); for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) { let s = 0; for (let k = 0; k < m; k++) s += q.vectors[i][k] * q.vectors[j][k] / Math.sqrt(q.values[k]); D[i][j] = s; } return M.mul(D, W); };
  W = sym(W); let it = 0;
  for (; it < 200; it++) {
    const N = M.zeros(m, m);
    for (let i = 0; i < m; i++) { let gp = 0; for (let t = 0; t < n; t++) { let u = 0; for (let j = 0; j < m; j++) u += W[i][j] * Z[j][t]; const g = Math.tanh(u); gp += 1 - g * g; for (let j = 0; j < m; j++) N[i][j] += Z[j][t] * g; } for (let j = 0; j < m; j++) N[i][j] = N[i][j] / n - gp / n * W[i][j]; }
    const W2 = sym(N); let d = 0; for (let i = 0; i < m; i++) { let s = 0; for (let j = 0; j < m; j++) s += W2[i][j] * W[i][j]; d = Math.max(d, Math.abs(Math.abs(s) - 1)); } W = W2; if (d < 1e-7) break;
  }
  const U = M.mul(W, Wh); return { S: M.mul(U, Z0), unmix: U, mix: M.inv(U), mean, iterations: it, whitened: Z, eig: e };
};

/* ---------- canvas ---------- */
E.css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
E.fit = function (cv, h) {
  const w = Math.max(240, cv.parentElement.clientWidth), d = Math.min(root.devicePixelRatio || 1, 2);
  cv.style.width = '100%'; cv.style.height = h + 'px';
  if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
  const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
  c.font = '12px ' + E.css('--mono'); c.lineJoin = 'round';
  return { c, w, h };
};
/* A plot area with axes. spec: {x,y,w,h,x0,x1,y0,y1,xl,yl,xt,yt} */
E.sup = n => String(n).replace(/[-0-9]/g, d => d === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
E.sci = v => { const e = Math.floor(Math.log10(v)); return e < 4 ? Math.round(v).toLocaleString() : (v / 10 ** e).toFixed(1) + ' × 10' + E.sup(e); };
E.axes = function (c, s) {
  const X = v => s.x + (v - s.x0) / (s.x1 - s.x0) * s.w, Y = v => s.y + s.h - (v - s.y0) / (s.y1 - s.y0) * s.h;
  c.save(); c.lineWidth = 1; c.fillStyle = E.css('--muted'); c.strokeStyle = E.css('--grid');
  c.textAlign = 'center'; c.textBaseline = 'top';
  (s.xt || []).forEach(v => { const x = X(v); c.beginPath(); c.moveTo(x, s.y); c.lineTo(x, s.y + s.h); c.stroke(); const l = String(s.xf ? s.xf(v) : v), over = x + c.measureText(l).width / 2 - (c.canvas.clientWidth || 1e9) + 2; c.fillText(l, over > 0 ? x - over : x, s.y + s.h + 4); });
  c.textAlign = 'right'; c.textBaseline = 'middle';
  (s.yt || []).forEach(v => { const y = Y(v); c.beginPath(); c.moveTo(s.x, y); c.lineTo(s.x + s.w, y); c.stroke(); c.fillText(s.yf ? s.yf(v) : v, s.x - 5, y); });
  c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  if (s.title) { c.fillStyle = E.css('--text'); c.fillText(s.title, s.x, s.y - 7); }
  if (s.xl) { c.fillStyle = E.css('--muted'); c.textAlign = 'right'; c.fillText(s.xl, s.x + s.w, s.y + s.h + 30); }
  c.restore();
  return { X, Y, s };
};
E.line = function (c, ax, xs, ys, color, width) {
  c.save(); c.beginPath(); c.rect(ax.s.x, ax.s.y - 1, ax.s.w, ax.s.h + 2); c.clip(); c.beginPath();
  for (let i = 0; i < ys.length; i++) { const px = ax.X(typeof xs === 'function' ? xs(i) : xs[i]), py = ax.Y(ys[i]); i ? c.lineTo(px, py) : c.moveTo(px, py); }
  c.strokeStyle = color; c.lineWidth = width || 1.5; c.stroke(); c.restore();
};
/* sequential colour map, perceptually ordered (dark blue, teal, yellow) */
const SEQ = [[13, 18, 48], [28, 62, 122], [22, 118, 142], [48, 168, 122], [160, 208, 84], [250, 232, 110]];
E.seq = v => { v = Math.min(0.9999, Math.max(0, v)) * (SEQ.length - 1); const i = Math.floor(v), f = v - i; return SEQ[i].map((a, k) => Math.round(a + (SEQ[i + 1][k] - a) * f)); };
/* diverging: blue negative, red positive, neutral centre */
E.div = (v, dark) => { v = Math.max(-1, Math.min(1, v)); const m = dark ? [26, 32, 44] : [246, 246, 244], e = v < 0 ? [54, 128, 226] : [224, 74, 74], a = Math.pow(Math.abs(v), .85); return m.map((x, k) => Math.round(x + (e[k] - x) * a)); };
E.image = function (c, x, y, w, h, cols, rows, fn) {
  const o = document.createElement('canvas'); o.width = cols; o.height = rows; const oc = o.getContext('2d'), im = oc.createImageData(cols, rows);
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const q = fn(k, r), i = 4 * (r * cols + k); im.data[i] = q[0]; im.data[i + 1] = q[1]; im.data[i + 2] = q[2]; im.data[i + 3] = q[3] === undefined ? 255 : q[3]; }
  oc.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.drawImage(o, x, y, w, h);
};

/* ---------- electrodes: unit head, nose at +y, subject's left at -x ---------- */
E.POS = { Fp1: [-.25, .77], Fp2: [.25, .77], F7: [-.66, .48], F3: [-.36, .42], Fz: [0, .4], F4: [.36, .42], F8: [.66, .48], T3: [-.81, 0], C3: [-.41, 0], Cz: [0, 0], C4: [.41, 0], T4: [.81, 0], T5: [-.66, -.48], P3: [-.36, -.42], Pz: [0, -.4], P4: [.36, -.42], T6: [.66, -.48], O1: [-.25, -.77], O2: [.25, -.77], A1: [-1.02, -.1], A2: [1.02, -.1] };
E.EL = Object.keys(E.POS); E.SCALP = E.EL.filter(e => e[0] !== 'A');
const pairs = s => s.split(' ').map(p => p.split('-'));
const LAP = {}; E.SCALP.forEach(a => { LAP[a] = E.SCALP.filter(b => b !== a).map(b => [b, Math.hypot(E.POS[a][0] - E.POS[b][0], E.POS[a][1] - E.POS[b][1])]).sort((p, q) => p[1] - q[1]).slice(0, 4).map(p => p[0]); });
const REFORD = 'Fp1 F7 T3 T5 F3 C3 P3 O1 Fz Cz Pz Fp2 F8 T4 T6 F4 C4 P4 O2'.split(' ');
E.MONT = {
  long: { name: 'Longitudinal bipolar', ch: pairs('Fp1-F7 F7-T3 T3-T5 T5-O1 Fp2-F8 F8-T4 T4-T6 T6-O2 Fp1-F3 F3-C3 C3-P3 P3-O1 Fp2-F4 F4-C4 C4-P4 P4-O2 Fz-Cz Cz-Pz'), gaps: [4, 8, 12, 16] },
  trans: { name: 'Transverse bipolar', ch: pairs('F7-Fp1 Fp1-Fp2 Fp2-F8 F7-F3 F3-Fz Fz-F4 F4-F8 A1-T3 T3-C3 C3-Cz Cz-C4 C4-T4 T4-A2 T5-P3 P3-Pz Pz-P4 P4-T6 T5-O1 O1-O2 O2-T6'), gaps: [3, 7, 13, 17] },
  avg: { name: 'Average reference', ch: REFORD.map(e => [e, 'Avg']), gaps: [8, 11] },
  ear: { name: 'Ipsilateral ear', ch: REFORD.map(e => [e, E.POS[e][0] > 0 ? 'A2' : 'A1']), gaps: [8, 11] },
  cz: { name: 'Cz reference', ch: REFORD.filter(e => e !== 'Cz').map(e => [e, 'Cz']), gaps: [8, 10] },
  lap: { name: 'Laplacian (nearest 4)', ch: REFORD.map(e => [e, 'Lap']), gaps: [8, 11] }
};
E.derive = function (V, a, b) {
  const n = V.Cz.length, o = new Float64Array(n), x = V[a];
  if (b === 'Avg') { for (let i = 0; i < n; i++) { let s = 0; for (const e of E.SCALP) s += V[e][i]; o[i] = x[i] - s / 19; } }
  else if (b === 'Lap') { const q = LAP[a]; for (let i = 0; i < n; i++) o[i] = x[i] - (V[q[0]][i] + V[q[1]][i] + V[q[2]][i] + V[q[3]][i]) / 4; }
  else { const y = V[b]; for (let i = 0; i < n; i++) o[i] = x[i] - y[i]; }
  return o;
};

/* ---------- synthesiser ---------- */
const G = (t, m, s) => Math.exp(-0.5 * (t - m) * (t - m) / (s * s));
E.G = G;
/* waveform shapes: t in seconds from the main peak; surface-negative = negative */
E.W = {
  spike: d => t => t < 0 ? -Math.exp(t / (d * .22)) : -Math.exp(-t / (d * .3)) + .25 * G(t, d * .9, d * .3),
  sw: (d, slow, r) => { const s = E.W.spike(d); return t => s(t) - (r || .7) * G(t, d * .8 + slow * .55, slow * .27); },
  psw: (k, slow) => { const s = E.W.spike(.05); return t => { let v = 0; for (let i = 0; i < k; i++) v += s(t - i * .065) * (.75 + .25 * i / k); return v - .8 * G(t, k * .065 + slow * .5, slow * .26); }; },
  tri: t => -.35 * G(t, -.13, .035) + G(t, 0, .06) - .55 * G(t, .2, .11),
  kc: t => -G(t, 0, .085) + .75 * G(t, .33, .14),
  vtx: t => .22 * G(t, -.09, .03) - G(t, 0, .042) + .35 * G(t, .12, .06),
  sharp: d => t => -G(t, 0, d * .3) + .3 * G(t, d, d * .5),
  blink: t => G(t, 0, .075) - .18 * G(t, .28, .12)
};
class Rec {
  constructor(seed, dur, fs) { this.fs = fs || 200; this.dur = dur || 10; this.n = Math.round(this.dur * this.fs); this.R = E.rng(seed); this.V = {}; E.EL.forEach(e => { this.V[e] = new Float64Array(this.n); }); this.marks = []; this.extra = {}; }
  topo(x, y, w) { const o = {}; E.EL.forEach(e => { const p = E.POS[e], d2 = (p[0] - x) ** 2 + (p[1] - y) ** 2; o[e] = Math.exp(-d2 / (2 * w * w)); }); return o; }
  at(name, w) { const p = E.POS[name]; return this.topo(p[0], p[1], w || .3); }
  all(k) { const o = {}; E.EL.forEach(e => { o[e] = k === undefined ? 1 : k; }); o.A1 *= .45; o.A2 *= .45; return o; }
  mix() { const o = {}; E.EL.forEach(e => { o[e] = 0; }); for (let i = 0; i < arguments.length; i += 2) E.EL.forEach(e => { o[e] += arguments[i] * arguments[i + 1][e]; }); return o; }
  add(w, amp, src, env) { const f = typeof src === 'function'; E.EL.forEach(e => { const g = w[e] * amp; if (Math.abs(g) < 1e-3) return; const v = this.V[e]; for (let i = 0; i < this.n; i++) { const t = i / this.fs; v[i] += g * (f ? src(t) : src[i]) * (env ? env(t) : 1); } }); return this; }
  /* place a transient waveform centred at t0 */
  hit(w, amp, t0, fn, len) { const L = len || 1.2, a = Math.max(0, Math.floor((t0 - .5) * this.fs)), b = Math.min(this.n, Math.ceil((t0 + L) * this.fs)); E.EL.forEach(e => { const g = w[e] * amp; if (Math.abs(g) < 1e-3) return; for (let i = a; i < b; i++) this.V[e][i] += g * fn(i / this.fs - t0); }); return this; }
  mark(t0, t1, ch, text) { this.marks.push({ t0, t1, ch, text }); return this; }
  /* narrow-band random process, peak amplitude about 1 */
  band(f, bw) { const o = new Float64Array(this.n + 400), r = Math.exp(-Math.PI * bw / this.fs), c = 2 * r * Math.cos(TAU * f / this.fs); let a = 0, b = 0, s = 0; for (let i = 0; i < o.length; i++) { const v = c * a - r * r * b + this.R.n(); b = a; a = v; o[i] = v; } const q = o.slice(400); for (const v of q) s += v * v; s = Math.sqrt(s / this.n) * 1.5 || 1; return q.map(v => v / s); }
  /* 1/f-like noise, RMS 1 */
  pink() { const o = new Float64Array(this.n), k = [.997, .97, .8], g = [.05, .12, .3], z = [0, 0, 0]; let s = 0, m = 0; for (let i = -600; i < this.n; i++) { let v = 0; for (let j = 0; j < 3; j++) { z[j] = k[j] * z[j] + g[j] * this.R.n(); v += z[j]; } if (i >= 0) o[i] = v; } for (const v of o) m += v / this.n; for (const v of o) s += (v - m) ** 2; s = Math.sqrt(s / this.n) || 1; return o.map(v => (v - m) / s); }
  /* spatially smooth background noise */
  base(amp) { [[-.5, .5], [.5, .5], [-.5, -.5], [.5, -.5], [0, 0], [-.8, 0], [.8, 0], [0, .7], [0, -.7]].forEach(p => this.add(this.topo(p[0], p[1], .38), amp * .75, this.pink())); E.EL.forEach(e => { const q = this.pink(), v = this.V[e]; for (let i = 0; i < this.n; i++) v[i] += q[i] * amp * .3 + this.R.n() * .5; }); return this; }
  poly(w, amp, lo, hi, env) { for (let i = 0; i < 3; i++) this.add(w, amp * .6, this.band(this.R.r(lo, hi), .7), env); return this; }
  alpha(f, amp, env, asym) { const c = this.band(f, .7), l = this.band(f, .8), r = this.band(f, .8); this.add(this.topo(-.28, -.75, .34), amp, c.map((v, i) => .75 * v + .35 * l[i]), env); this.add(this.topo(.28, -.75, .34), amp * (asym || 1.1), c.map((v, i) => .75 * v + .35 * r[i]), env); return this; }
  beta(amp, f) { this.add(this.topo(-.3, .5, .4), amp, this.band(f || 19, 5)); this.add(this.topo(.3, .5, .4), amp, this.band(f || 21, 5)); return this; }
  blink(t0, amp) { this.hit(this.mix(1, this.topo(-.25, 1, .24), 1, this.topo(.25, 1, .24)), amp || 150, t0, E.W.blink, 1); return this; }
  spindle(t0, d, amp, f) { this.add(this.topo(0, .12, .42), amp, t => Math.abs(t - t0) < d / 2 ? Math.cos(Math.PI * (t - t0) / d) ** 2 * Math.sin(TAU * (f || 13.5) * (t - t0)) : 0); return this; }
  emg(w, amp, t0, t1) { E.EL.forEach(e => { const g = w[e] * amp; if (g < .4) return; let a = 0; for (let i = Math.max(0, t0 * this.fs | 0); i < Math.min(this.n, t1 * this.fs); i++) { const z = this.R.n() * (this.R() < .35 ? 2 : .7); const v = z - .75 * a; a = z; this.V[e][i] += g * v * .8; } }); return this; }
  ecg(rate, leak) { const o = new Float64Array(this.n), s = 60 / (rate || 70); for (let t = .3; t < this.dur; t += s * this.R.r(.96, 1.04)) for (let i = 0; i < this.n; i++) { const d = i / this.fs - t; if (d > -.3 && d < .5) o[i] += .12 * G(d, -.17, .03) - .1 * G(d, -.025, .008) + G(d, 0, .011) - .22 * G(d, .028, .01) + .25 * G(d, .26, .05); } this.extra.ECG = o; if (leak) { const w = {}; E.EL.forEach(e => { w[e] = -E.POS[e][0] * .8 - .25; }); this.add(w, leak, o); } return this; }
  /* background presets */
  awake(o) { o = o || {}; this.base(o.noise || 5).alpha(o.f || 9.8, o.a === undefined ? 38 : o.a, o.env).beta(o.b || 4); this.add(this.topo(0, .2, .5), 6, this.band(6, 2)); this.ecg(68, 0); return this; }
  drowsy() { this.base(8).beta(5); this.poly(this.topo(0, 0, .6), 16, 3.5, 7); this.alpha(8.8, 10); this.ecg(62, 0); return this; }
  n2(k) { this.base(11).beta(4); this.poly(this.topo(0, .1, .65), 26 * (k || 1), 1.2, 6); this.ecg(58, 0); return this; }
  n3() { this.base(12); this.poly(this.topo(0, .35, .6), 85, .7, 1.8); this.poly(this.topo(0, 0, .8), 22, 3, 6); this.ecg(56, 0); return this; }
  slow(amp, lo, hi) { this.base(9); this.poly(this.topo(-.4, .1, .55), amp, lo, hi); this.poly(this.topo(.4, .1, .55), amp, lo, hi); this.poly(this.topo(0, .4, .5), amp * .8, lo, hi); this.ecg(82, 0); return this; }
}
E.Rec = Rec; E.TAU = TAU;
if (typeof module !== 'undefined') module.exports = E;
})(typeof window !== 'undefined' ? window : globalThis);
