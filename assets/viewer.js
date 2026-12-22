/* Interactive EEG viewer: real montage arithmetic, filters, sensitivity, timebase and scalp map. */
(function () {
'use strict';
const E = window.EEG, MM = 3.78;
const opt = (list, v) => list.map(o => `<option value="${o[0]}"${String(o[0]) === String(v) ? ' selected' : ''}>${o[1]}</option>`).join('');
class Viewer {
  /* o: {pattern, seed, quiz, marks, compact, mont} */
  constructor(el, o) {
    this.el = el; el._v = this; this.o = o; const p = this.p = o.pattern;
    this.rec = new E.Rec(o.seed || 7, p.dur || 10); p.gen(this.rec);
    this.s = { mont: o.mont || p.mont || 'long', lff: 1, hff: 70, notch: 0, sens: p.sens || 7, tb: p.tb || 10, page: 0, marks: o.quiz ? false : o.marks !== false, t: null };
    el.classList.add('viewer');
    el.innerHTML = `<div class="vbar">
      <label>Montage<select data-k="mont">${opt(Object.entries(E.MONT).map(m => [m[0], m[1].name]), this.s.mont)}</select></label>
      <label>Low filter<select data-k="lff">${opt([[.1, '0.1 Hz'], [.5, '0.5 Hz'], [1, '1 Hz'], [5, '5 Hz']], 1)}</select></label>
      <label>High filter<select data-k="hff">${opt([[15, '15 Hz'], [35, '35 Hz'], [70, '70 Hz'], [99, 'Off']], 70)}</select></label>
      <label>Notch<select data-k="notch">${opt([[0, 'Off'], [50, '50 Hz'], [60, '60 Hz']], 0)}</select></label>
      <label>Sensitivity<select data-k="sens">${opt([2, 3, 5, 7, 10, 15, 20, 30].map(v => [v, v + ' µV/mm']), this.s.sens)}</select></label>
      <label>Page<select data-k="tb">${opt([5, 10, 15, 20, 30].map(v => [v, v + ' s']), this.s.tb)}</select></label>
      ${o.quiz ? '' : '<label class="chk"><input type="checkbox" data-k="marks" checked>Annotations</label>'}
    </div><div class="vmain"><div class="vcv"><canvas tabindex="0" role="img" aria-label="${o.quiz ? 'Unlabelled EEG page' : 'Synthesised EEG: ' + p.name}"></canvas></div>
    <div class="vmap"><canvas width="10" height="10"></canvas><p class="vread"></p></div></div>
    <div class="vpage"><button type="button" class="btn sm" data-p="-1">Previous page</button><span></span><button type="button" class="btn sm" data-p="1">Next page</button></div>`;
    this.cv = el.querySelector('.vcv canvas'); this.mp = el.querySelector('.vmap canvas'); this.rd = el.querySelector('.vread');
    el.querySelectorAll('[data-k]').forEach(n => n.addEventListener('change', () => { const k = n.dataset.k; this.s[k] = n.type === 'checkbox' ? n.checked : k === 'mont' ? n.value : +n.value; if (k === 'tb') this.s.page = Math.min(this.s.page, this.pages() - 1); this.cache = null; this.draw(); }));
    el.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { this.s.page = Math.max(0, Math.min(this.pages() - 1, this.s.page + +b.dataset.p)); this.draw(); }));
    this.cv.addEventListener('click', e => { const r = this.cv.getBoundingClientRect(), x = e.clientX - r.left - this.lx; if (x >= 0) { this.s.t = Math.min(this.rec.dur - .01, this.s.page * this.s.tb + x / this.pw * this.s.tb); this.draw(); } });
    this.cv.addEventListener('keydown', e => { const d = { ArrowLeft: -.02, ArrowRight: .02 }[e.key]; if (d) { e.preventDefault(); this.s.t = Math.max(0, Math.min(this.rec.dur - .01, (this.s.t || 0) + d)); this.draw(); } });
    this.s.t = this.peak(); this.draw();
  }
  pages() { return Math.max(1, Math.ceil(this.rec.dur / this.s.tb - 1e-6)); }
  peak() { const m = this.rec.marks[0]; if (!m || this.o.quiz) return null; const f = this.rec.fs; let b = -1, bt = (m.t0 + m.t1) / 2; const ch = m.ch.filter(c => this.rec.V[c]); for (let i = Math.max(0, m.t0 * f | 0); i < Math.min(this.rec.n, m.t1 * f); i++) { let s = 0; for (const c of ch) { let a = 0; for (const e of E.SCALP) a += this.rec.V[e][i]; s = Math.max(s, Math.abs(this.rec.V[c][i] - a / 19)); } if (s > b) { b = s; bt = i / f; } } return bt; }
  signals() {
    if (this.cache) return this.cache; const s = this.s, fs = this.rec.fs, q = [E.biquad('hp', s.lff, fs)]; if (s.hff < 99) q.push(E.biquad('lp', s.hff, fs)); if (s.notch) q.push(E.biquad('notch', s.notch, fs, 8));
    return this.cache = E.MONT[s.mont].ch.map(c => E.filt(E.derive(this.rec.V, c[0], c[1]), q, true));
  }
  draw() {
    if (!this.cv.isConnected) return; const s = this.s, M = E.MONT[s.mont], sig = this.signals(), ex = Object.entries(this.rec.extra), narrow = this.cv.parentElement.clientWidth < 560;
    const row = narrow ? 21 : 25, gap = 9, H = M.ch.length * row + M.gaps.length * gap + ex.length * 30 + 44, { c, w, h } = E.fit(this.cv, H);
    const lx = this.lx = narrow ? 48 : 64, pw = this.pw = w - lx - 6, t0 = s.page * s.tb, fs = this.rec.fs, X = t => lx + (t - t0) / s.tb * pw, px = MM / s.sens;
    c.font = (narrow ? 10 : 11.5) + 'px ' + E.css('--mono');
    for (let t = 0; t <= s.tb; t++) { c.strokeStyle = E.css('--grid'); c.lineWidth = 1; c.beginPath(); c.moveTo(X(t0 + t), 8); c.lineTo(X(t0 + t), h - 24); c.stroke(); }
    const ys = []; let y = 24; M.ch.forEach((ch, i) => { if (M.gaps.includes(i)) y += gap; ys.push(y); y += row; });
    const cl = E.css('--eeg-l'), cr = E.css('--eeg-r'), cm = E.css('--eeg-m'), side = ch => { const q = E.POS[ch[0]][0] + (E.POS[ch[1]] ? E.POS[ch[1]][0] : E.POS[ch[0]][0]); return q < -.05 ? cl : q > .05 ? cr : cm; };
    if (s.marks) this.rec.marks.forEach((m, k) => { const a = Math.max(X(m.t0), lx), b = Math.min(X(m.t1), lx + pw); if (b <= a) return; let lo = 1e9, hi = 0; M.ch.forEach((ch, i) => { if (m.ch.includes(ch[0]) || m.ch.includes(ch[1])) { c.fillStyle = E.css('--mark'); c.fillRect(a, ys[i] - row / 2, b - a, row); lo = Math.min(lo, ys[i]); hi = Math.max(hi, ys[i]); } }); });
    c.textAlign = 'left'; c.textBaseline = 'middle';
    const i0 = Math.floor(t0 * fs), i1 = Math.min(this.rec.n, Math.ceil((t0 + s.tb) * fs));
    c.save(); c.beginPath(); c.rect(lx, 0, pw, h); c.clip();
    M.ch.forEach((ch, i) => { const v = sig[i], L = row * 3.2; c.strokeStyle = side(ch); c.lineWidth = 1.05; c.beginPath(); for (let k = i0; k < i1; k++) { const yy = ys[i] + Math.max(-L, Math.min(L, v[k] * px)), xx = X(k / fs); k === i0 ? c.moveTo(xx, yy) : c.lineTo(xx, yy); } c.stroke(); });
    let ey = y + 14; ex.forEach(q => { c.strokeStyle = E.css('--muted'); c.lineWidth = 1; c.beginPath(); for (let k = i0; k < i1; k++) { const xx = X(k / fs), yy = ey - q[1][k] * 15; k === i0 ? c.moveTo(xx, yy) : c.lineTo(xx, yy); } c.stroke(); q.y = ey; ey += 30; });
    c.restore();
    c.fillStyle = E.css('--muted'); M.ch.forEach((ch, i) => c.fillText(ch[1] === 'Avg' || ch[1] === 'Lap' ? ch[0] : ch.join('-'), 0, ys[i])); ex.forEach(q => c.fillText(q[0], 0, q.y));
    if (s.marks) { c.font = '600 11px ' + E.css('--sans'); this.rec.marks.forEach(m => { const a = Math.max(X(m.t0), lx), b = Math.min(X(m.t1), lx + pw); if (b <= a) return; let lo = 1e9; M.ch.forEach((ch, i) => { if (m.ch.includes(ch[0]) || m.ch.includes(ch[1])) lo = Math.min(lo, ys[i]); }); if (lo > 1e8) return; const tw = c.measureText(m.text).width + 10, bx = Math.min(a, lx + pw - tw), by = Math.max(1, lo - row / 2 - 15); c.fillStyle = E.css('--mark-ink'); c.beginPath(); c.roundRect(bx, by, tw, 16, 3); c.fill(); c.fillStyle = E.css('--bg'); c.fillText(m.text, bx + 5, by + 8.5); }); }
    if (s.t !== null && s.t >= t0 && s.t <= t0 + s.tb) { c.strokeStyle = E.css('--accent'); c.lineWidth = 1.5; c.beginPath(); c.moveTo(X(s.t), 6); c.lineTo(X(s.t), h - 24); c.stroke(); }
    /* calibration: 50 uV (or sens-appropriate) and 1 s */
    const cal = s.sens >= 15 ? 200 : s.sens <= 3 ? 20 : 50; c.strokeStyle = E.css('--text'); c.lineWidth = 1.5; const bx = lx + pw - pw / s.tb - 4, by = h - 6; c.beginPath(); c.moveTo(bx, by - Math.min(cal * px, 40)); c.lineTo(bx, by); c.lineTo(bx + pw / s.tb, by); c.stroke(); c.fillStyle = E.css('--muted'); c.textAlign = 'right'; c.font = '11px ' + E.css('--mono'); c.fillText(`${cal} µV, 1 s`, bx - 6, by - 6); c.textAlign = 'left'; c.fillText(`${t0}–${t0 + s.tb} s · negative up`, lx, by - 6);
    const vp = this.el.querySelector('.vpage'), n = this.pages(); vp.hidden = n < 2; vp.querySelector('span').textContent = `Page ${s.page + 1} of ${n}`; vp.querySelector('[data-p="-1"]').disabled = s.page === 0; vp.querySelector('[data-p="1"]').disabled = s.page === n - 1;
    this.map();
  }
  map() {
    const box = this.el.querySelector('.vmap'), s = this.s; if (s.t === null) { box.classList.add('empty'); this.rd.textContent = 'Click the trace to map the voltage across the scalp at that instant.'; const q = E.fit(this.mp, 10); return; }
    box.classList.remove('empty'); const i = Math.min(this.rec.n - 1, Math.round(s.t * this.rec.fs)); let m = 0; E.SCALP.forEach(e => { m += this.rec.V[e][i] / 19; }); const v = {}; let mx = 0, hi = null, lo = null; E.SCALP.forEach(e => { v[e] = this.rec.V[e][i] - m; mx = Math.max(mx, Math.abs(v[e])); if (!hi || v[e] > v[hi]) hi = e; if (!lo || v[e] < v[lo]) lo = e; });
    E.topomap(this.mp, v, Math.max(mx, 8), 168);
    this.rd.innerHTML = `<b>${s.t.toFixed(2)} s</b>, average reference<br><span class="neg">Most negative: ${lo} ${v[lo].toFixed(0)} µV</span><br><span class="pos">Most positive: ${hi} +${v[hi].toFixed(0)} µV</span>`;
  }
}
E.Viewer = Viewer;
/* interpolated scalp map. v: {electrode: value} */
E.topomap = function (cv, v, mx, H, names) {
  const { c, w, h } = E.fit(cv, H), R = Math.min(w, h - 14) / 2 - 8, cx = w / 2, cy = h / 2 + 5, N = 72, dark = document.documentElement.dataset.theme !== 'light', el = Object.keys(v), pos = names || E.POS;
  c.strokeStyle = E.css('--muted'); c.lineWidth = 1.5; c.beginPath(); c.moveTo(cx - 8, cy - R + 1); c.lineTo(cx, cy - R - 9); c.lineTo(cx + 8, cy - R + 1); c.stroke();
  [-1, 1].forEach(s => { c.beginPath(); c.ellipse(cx + s * (R + 3), cy, 4, 12, 0, 0, 7); c.stroke(); });
  E.image(c, cx - R, cy - R, 2 * R, 2 * R, N, N, (i, j) => { const x = (i + .5) / N * 2 - 1, y = 1 - (j + .5) / N * 2, r = x * x + y * y; if (r > 1) return [0, 0, 0, 0]; let a = 0, b = 0; for (const e of el) { const p = pos[e], d = (p[0] - x) ** 2 + (p[1] - y) ** 2 + .004, g = 1 / (d * d); a += g * v[e]; b += g; } const k = a / b / mx, q = E.div(k, dark); return Math.abs((Math.abs(k) * 5) % 1) < .06 && Math.abs(k) > .1 ? q.map(z => z * .8) : q; });
  c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke(); c.fillStyle = E.css('--text'); el.forEach(e => { c.beginPath(); c.arc(cx + pos[e][0] * R, cy - pos[e][1] * R, 1.6, 0, 7); c.fill(); });
  return { cx, cy, R };
};
})();
