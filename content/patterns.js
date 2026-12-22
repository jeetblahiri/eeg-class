/* Pattern atlas data. Every trace is synthesised; text is original, facts checked against the cited pages. */
(function () {
'use strict';
const E = window.EEG, W = E.W, G = E.G, TAU = E.TAU, L = E.PATTERNS = [];
const P = (id, name, cat, o, gen) => { o.id = id; o.name = name; o.cat = cat; o.gen = gen; L.push(o); };
E.PCATS = { wake: 'Normal waking', sleep: 'Normal sleep', act: 'Activation', variant: 'Benign variants', artifact: 'Artifacts', iid: 'Interictal discharges', ictal: 'Seizures', slow: 'Slowing and attenuation', crit: 'Coma and ICU patterns', neo: 'Neonatal' };
const seq = (r, t0, t1, gap, jit, f) => { for (let t = t0; t < t1; t += gap * r.R.r(1 - jit, 1 + jit)) f(t); };
const win = (a, b, r) => t => t < a || t > b ? 0 : Math.min(1, (t - a) / (r || .3), (b - t) / (r || .3));
const LT = 'Fp1 F7 T3 T5 O1'.split(' '), RT = 'Fp2 F8 T4 T6 O2'.split(' '), OCC = ['O1', 'O2'], FR = ['Fp1', 'Fp2', 'F3', 'F4', 'Fz'], MID = ['Fz', 'Cz', 'Pz'], CEN = ['C3', 'Cz', 'C4'];

/* ===== Normal waking ===== */
P('alpha', 'Alpha rhythm (posterior dominant rhythm)', 'wake', { aka: 'PDR', state: 'Relaxed wakefulness, eyes closed', age: 'Reaches 8 Hz by about 3 years in most children', freq: '8.5 to 13 Hz in adults', tags: 'rhythmic occipital', mont: 'long',
  look: 'A sinusoidal, waxing and waning rhythm over the back of the head. It drops out when the eyes open (here at 4 s) and returns when they close (7 s), sometimes a little faster for the first half second ("alpha squeak").',
  how: 'Always test reactivity: a posterior rhythm that never blocks with eye opening needs another explanation. Measure the frequency away from the first second after eye closure and in the most alert stretch.',
  sig: 'Normal. Slower than about 8.5 Hz in an alert adult is abnormal at any age. Amplitude is often higher on the right; suspect the low side when the difference exceeds roughly 50%.',
  mim: [['mu', 'Central, not occipital, and blocked by moving the opposite hand rather than by opening the eyes.'], ['alphacoma', 'Widespread, unreactive, and the patient is comatose.']], src: [['atlas', 44], ['atlas', 45]], ch: 'normal-waking' },
r => { r.awake({ a: 46, env: t => t < 4 ? 1 : t < 7 ? .12 : Math.min(1, .3 + (t - 7) * 2) }); r.blink(4, 130); r.blink(6.95, 110); r.mark(1.2, 3.4, OCC, 'Alpha, eyes closed').mark(4.3, 6.7, OCC, 'Blocked: eyes open'); });
P('mu', 'Mu rhythm', 'wake', { aka: 'Rolandic, arceau, comb or wicket-shaped central rhythm', state: 'Relaxed wakefulness, eyes open or closed', age: 'Clearest from adolescence', freq: '7 to 11 Hz', tags: 'rhythmic sharp central', mont: 'long',
  look: 'Comb-like central waves: one phase sharp and surface-negative, the other rounded. Comes in runs of a few seconds, on one side then the other.',
  how: 'Ask the patient to move, or only think of moving, the opposite hand: mu disappears. Eye opening does not touch it, so it is easiest to see when the alpha rhythm has gone.',
  sig: 'Normal resting rhythm of sensorimotor cortex. Its suppression with movement (event-related desynchronisation) is the signal used by motor-imagery BCIs. Persistently one-sided mu suggests a problem on the side lacking it, or a skull defect.',
  mim: [['alpha', 'Occipital and blocked by eye opening.'], ['rolandic', 'Individual sharp waves with after-going slow waves and a frontal positive pole.'], ['breach', 'Fixed over the skull defect, with extra beta.']], src: [['atlas', 66], ['nieder', 953]], ch: 'normal-waking' },
r => { r.awake({ a: 7 }); const mu = t => { const p = Math.sin(TAU * 9.4 * t); return -(Math.max(0, p) ** 2.6) + .45 * Math.max(0, -p); }; r.add(r.at('C3', .22), 62, mu, win(1.4, 4.6, .5)); r.add(r.at('C4', .22), 58, mu, win(6, 9.2, .5)); r.mark(1.6, 4.5, ['C3'], 'Left mu').mark(6.2, 9, ['C4'], 'Right mu'); });
P('beta', 'Prominent beta activity', 'wake', { aka: 'Drug-related fast activity', state: 'Wakefulness and drowsiness', age: 'Any', freq: '14 to 30 Hz, often 18 to 25', tags: 'fast frontal general', mont: 'long',
  look: 'Abundant low to medium voltage fast activity, maximal frontally and centrally, waxing and waning, symmetric.',
  how: 'Check the medication list first: benzodiazepines and barbiturates are the usual cause. Compare the two sides at the same moment, not at different ones.',
  sig: 'Usually normal or a drug effect. Focal loss of beta is one of the most reliable signs of a cortical lesion or of fluid between cortex and electrode; focal excess suggests a skull defect.',
  mim: [['emg', 'Irregular, much higher in frequency, over temporalis and frontalis, and gone in sleep.'], ['breach', 'Confined to one or two electrodes.']], src: [['atlas', 137], ['nieder', 919]], ch: 'normal-waking' },
r => { r.awake({ a: 22, b: 5 }); const e = r.band(.4, .3).map(v => .7 + .5 * Math.abs(v)); const m = (a) => a.map((v, i) => v * e[i]); r.add(r.topo(-.25, .35, .5), 24, m(r.band(20, 4))); r.add(r.topo(.25, .35, .5), 24, m(r.band(21, 4))); r.mark(2, 6, ['F3', 'F4', 'C3', 'C4'], 'Diffuse beta'); });
P('lambda', 'Lambda waves', 'wake', { state: 'Awake, eyes open, scanning a detailed scene', age: 'Mostly children and young adults', freq: 'Single waves, 150 to 300 ms', tags: 'sharp occipital positive', mont: 'long',
  look: 'Triangular, surface-positive occipital waves that follow each scanning eye movement by a fraction of a second. Usually 20 µV, rarely above 50.',
  how: 'Look for the saccade in the frontal channels just before each one. Replace the picture with a blank card and they vanish.',
  sig: 'Normal: a visual evoked response to the eye landing on something new. POSTS look the same in shape and polarity but belong to sleep.',
  mim: [['posts', 'Same shape, but only in sleep.'], ['occspike', 'Surface-negative, with a slow wave, and not locked to eye movements.']], src: [['atlas', 301]], ch: 'normal-waking' },
r => { r.awake({ a: 4 }); [1, 2.1, 2.9, 4.2, 5.4, 6.1, 7.6, 8.7].forEach((t, i) => { const s = i % 2 ? 1 : -1; r.add(r.mix(s, r.topo(.75, .75, .3), -s, r.topo(-.75, .75, .3)), 28, u => u < t ? 0 : Math.min(1, (u - t) / .03) * Math.exp(-(u - t) / .5)); r.hit(r.topo(0, -.85, .33), 38, t + .16, u => G(u, 0, .045) - .3 * G(u, .11, .05)); if (i === 1 || i === 4) r.mark(t - .05, t + .3, OCC, 'Lambda after saccade'); }); });
P('lowvolt', 'Low-voltage EEG', 'wake', { state: 'Wakefulness', age: 'Rare in children; up to about 10% of adults by mid-life', freq: 'Mixed, all under 20 µV', tags: 'flat general', mont: 'avg',
  look: 'Nothing exceeds 20 µV anywhere, yet turning up the sensitivity reveals mixed low-amplitude frequencies and some reactivity.',
  how: 'Judge amplitude on long inter-electrode distances. Short bipolar chains subtract widespread activity and look flatter than the brain really is.',
  sig: 'Commonly a normal variant when it is lifelong and generalised. Consider anxiety, scalp swelling, subdural collections (focal or one-sided) and Huntington disease.',
  mim: [['eci', 'No cerebral activity at all, even at 2 µV/mm, in a comatose patient.']], src: [['atlas', 307], ['atlas', 308]], ch: 'normal-waking' },
r => { r.base(2.2).beta(2.5); r.alpha(9.5, 3.5); r.ecg(72, 0); r.mark(3, 6, ['C3', 'Cz', 'C4'], 'Under 20 µV throughout'); });
P('midtheta', 'Midline theta (Cigánek rhythm)', 'wake', { aka: 'Frontal midline theta', state: 'Drowsiness, or concentrated mental effort', age: 'Adolescents and adults', freq: '5 to 7 Hz, usually 6', tags: 'rhythmic midline central frontal', mont: 'long',
  look: 'A smooth run of theta near Cz or Fz that swells and fades but does not change frequency.',
  how: 'Absence of evolution is the key: a seizure would change in frequency, field or shape.',
  sig: 'Nonspecific; once linked to temporal lobe epilepsy, now treated as a benign finding. The frontal midline theta of working-memory tasks is a close relative.',
  mim: [['mu', 'Lateral central, faster, and blocked by movement.'], ['sz_temp', 'Evolves and spreads.']], src: [['atlas', 423]], ch: 'normal-waking' },
r => { r.drowsy(); r.add(r.at('Cz', .24), 60, t => Math.sin(TAU * 6 * t) + .2 * Math.sin(TAU * 12 * t), t => Math.exp(-.5 * ((t - 5) / 1.5) ** 2)); r.mark(3, 7, MID, '6 Hz midline theta'); });

/* ===== Sleep ===== */
P('drowsy', 'Drowsiness (stage N1)', 'sleep', { state: 'Falling asleep', age: 'Adults', freq: 'Alpha gives way to 4 to 7 Hz', tags: 'slow general occipital', mont: 'long',
  look: 'Alpha fragments and drops out, mixed theta takes over, blinks stop, and slow roving eye movements appear as long opposite swings at F7 and F8.',
  how: 'Slow lateral eye movements are the most dependable early sign. Nothing slow should be called abnormal until drowsiness has been excluded.',
  sig: 'Normal. Drowsiness is the commonest reason a normal record is over-read as "mild slowing".',
  mim: [['diffuse', 'Persists when the patient is alerted.'], ['lateye', 'Fast, square-shouldered movements in full wakefulness.']], src: [['handbook', 47], ['nieder', 201]], ch: 'sleep' },
r => { r.base(6).beta(5); r.alpha(9.6, 42, t => t < 3 ? 1 : t < 4 ? .4 : .06); r.poly(r.topo(0, 0, .6), 22, 3.5, 6.8, t => t < 3 ? .2 : 1); r.add(r.mix(1, r.topo(-.75, .6, .28), -1, r.topo(.75, .6, .28)), 55, t => Math.sin(TAU * .32 * t), win(2, 10, 1.5)); r.ecg(60, 0); r.mark(.5, 2.8, OCC, 'Alpha').mark(4.5, 8.5, ['F7', 'F8'], 'Slow roving eye movements'); });
P('vertex', 'Vertex sharp transients', 'sleep', { aka: 'V waves', state: 'Late N1 and N2', age: 'Sharpest and largest in children', freq: 'Each under about 200 ms', tags: 'sharp midline central', mont: 'long',
  look: 'Surface-negative sharp waves that phase-reverse at Cz, symmetric on both sides, alone or in short runs.',
  how: 'Symmetry and the midline maximum. In young children they can be startlingly sharp and repetitive; they are still V waves.',
  sig: 'Normal. Consistently absent on one side suggests a lesion there.',
  mim: [['kcomplex', 'Longer than half a second, with a big slow wave, often followed by a spindle.'], ['rolandic', 'Off the midline with a frontal positive pole.']], src: [['atlas', 453]], ch: 'sleep' },
r => { r.drowsy(); [1.5, 3.8, 4.4, 5, 8].forEach(t => r.hit(r.at('Cz', .32), 95 * r.R.r(.8, 1.15), t, W.vtx, .8)); r.mark(3.6, 5.2, MID, 'V waves in a run'); });
P('posts', 'POSTS', 'sleep', { aka: 'Positive occipital sharp transients of sleep', state: 'Late N1 to N3, most in the first half hour', age: 'Mainly adolescents and young adults', freq: 'Single, or trains at 4 to 6 per second', tags: 'sharp occipital positive', mont: 'long',
  look: 'Checkmark-shaped, surface-positive waves at O1 and O2. In a longitudinal bipolar montage the last channel of each chain dips upward because O1 is the second input.',
  how: 'Work out the polarity: positive at the occiput. Epileptiform spikes are almost always negative.',
  sig: 'Normal. Amplitude asymmetry up to about 60% is common.',
  mim: [['occspike', 'Surface-negative with a slow wave.'], ['lambda', 'Same shape while awake with eyes open.']], src: [['atlas', 381]], ch: 'sleep' },
r => { r.drowsy(); const go = t => r.hit(r.topo(.05, -.85, .32), 62 * r.R.r(.7, 1.1), t, u => (u < 0 ? Math.exp(-(u * u) / .0016) : Math.exp(-(u * u) / .003)) - .28 * G(u, .12, .05), .7); [1.2, 3, 3.22, 3.45, 3.68, 6.1, 7.4, 7.63, 7.87].forEach(go); r.mark(2.85, 3.9, OCC, 'Train of POSTS'); });
P('spindle', 'Sleep spindles', 'sleep', { aka: 'Sigma activity', state: 'N2 and N3', age: 'From about 2 months after term', freq: '11 to 16 Hz, typically 12 to 14', tags: 'rhythmic fast midline central', mont: 'long',
  look: 'Bursts that grow and shrink over 0.5 to 1.5 s, central and symmetric. One steady frequency within each burst.',
  how: 'Fast spindles sit centrally; slower ones (11 to 13 Hz) appear more frontally in deeper sleep.',
  sig: 'Normal, generated by the thalamic reticular nucleus and relayed to cortex. Consistent absence on one side points to that hemisphere or its thalamus. After about age 2 they should be synchronous on both sides.',
  mim: [['beta', 'Continuous rather than in spindle-shaped bursts.'], ['gpfa', 'Higher voltage, faster, abrupt, often frontal, in a patient with epilepsy.']], src: [['atlas', 401], ['nieder', 51]], ch: 'sleep' },
r => { r.n2(); [[1.4, 1], [3.9, .9], [6.6, 1.2], [8.9, .8]].forEach(q => { r.spindle(q[0], q[1] * 1.3, 42, 13.4); }); r.mark(.8, 2, CEN, 'Spindle').mark(5.9, 7.3, CEN, 'Spindle'); });
P('kcomplex', 'K complex', 'sleep', { state: 'N2 and N3; spontaneous or after a sound', age: 'From about 5 months', freq: 'At least 0.5 s in total', tags: 'slow sharp midline frontal burst', mont: 'long',
  look: 'A large sharp negative wave, then a slower positive one, broad across the frontocentral region, often with a spindle riding on its tail.',
  how: 'A noise in the room can evoke one: technologists sometimes note the sound. Duration over half a second separates it from a V wave.',
  sig: 'Normal. A K complex or spindle defines N2. Cortically it is a single cycle of the slow oscillation: a brief synchronised "down state".',
  mim: [['vertex', 'Shorter and more focal.'], ['gsw', 'Repeats rhythmically and includes a true spike.']], src: [['atlas', 291]], ch: 'sleep' },
r => { r.n2(.9); [2, 6.8].forEach(t => { r.hit(r.topo(0, .28, .45), 145, t, W.kc, 1.4); r.spindle(t + .95, 1.1, 38, 13); r.mark(t - .25, t + 1.5, MID, 'K complex + spindle'); }); });
P('n3', 'Slow-wave sleep (stage N3)', 'sleep', { state: 'Deep NREM sleep, mostly the first third of the night', age: 'Declines steadily through adult life', freq: '0.5 to 2 Hz, over 75 µV', tags: 'slow general frontal', mont: 'long',
  look: 'High-voltage delta filling at least a fifth of each 30-second epoch, highest frontally.',
  how: 'In polysomnography the amplitude criterion is 75 µV peak to peak on a frontal derivation.',
  sig: 'Normal. Cells across the cortex alternate between depolarised "up" and silent "down" states; the scalp sees the average.',
  mim: [['diffuse', 'Occurs in a patient who cannot be woken normally, without spindles.']], src: [['handbook', 175], ['ebersole', 626]], ch: 'sleep' },
r => { r.n3(); r.spindle(3, 1, 20, 12); r.mark(4, 8, FR, 'Delta over 75 µV'); });
P('rem', 'REM sleep with saw-tooth waves', 'sleep', { state: 'REM', age: 'All', freq: 'Saw-tooth 2 to 6 Hz', tags: 'rhythmic midline central', mont: 'long',
  look: 'Low-voltage mixed background like wakefulness, sharp rapid eye movements out of phase at F7 and F8, lost chin tone, and runs of notched triangular waves near the vertex.',
  how: 'Saw-tooth runs often come just before a burst of eye movements. Without EOG and chin EMG you cannot score REM reliably.',
  sig: 'Normal. REM within 15 minutes of sleep onset in a nap study (SOREMP) supports narcolepsy.',
  mim: [['alpha', 'Occipital and awake.'], ['midtheta', 'Sinusoidal, no eye movements.']], src: [['atlas', 393], ['handbook', 51]], ch: 'sleep' },
r => { r.base(6); r.poly(r.topo(0, 0, .7), 10, 4, 8); r.ecg(66, 0); r.add(r.at('Cz', .3), 40, t => { const p = (t * 3.2) % 1; return p < .7 ? p / .7 * 2 - 1 : 1 - (p - .7) / .3 * 2; }, win(2, 4.6, .4)); [5, 5.35, 5.9, 6.6, 6.9, 8.2].forEach((t, i) => { const s = i % 2 ? 1 : -1; r.add(r.mix(s, r.topo(.8, .62, .26), -s, r.topo(-.8, .62, .26)), 75, u => u < t ? 0 : Math.min(1, (u - t) / .05) * Math.exp(-(u - t) / .22)); }); r.mark(2.1, 4.5, MID, 'Saw-tooth waves').mark(4.9, 7.2, ['F7', 'F8'], 'Rapid eye movements'); });
P('hypnagogic', 'Hypnagogic hypersynchrony', 'sleep', { state: 'Drowsiness (or arousal: hypnopompic)', age: '3 months to 12 years, peak before 2', freq: '3 to 5 Hz', tags: 'rhythmic slow general frontal', mont: 'long',
  look: 'Abrupt, high-voltage (up to 300 µV), smooth, rhythmic slowing in both hemispheres as a child falls asleep.',
  how: 'Small notches from superimposed faster activity can fake a spike. A true spike repeats with each wave.',
  sig: 'Normal in young children; very unusual after 12.',
  mim: [['gsw', 'Has consistent spikes and occurs awake, brought out by hyperventilation.']], src: [['atlas', 219]], ch: 'development' },
r => { r.drowsy(); const c = r.band(4, .4); r.add(r.topo(0, .3, .7), 150, c, win(3, 8, .35)); r.mark(3, 8, FR, 'Sudden 4 Hz burst'); });

/* ===== Activation ===== */
P('hv', 'Hyperventilation build-up', 'act', { state: 'During 3 to 5 minutes of overbreathing', age: 'Children and young adults most', freq: '2.5 to 5 Hz', tags: 'rhythmic slow general frontal', mont: 'long',
  look: 'Single slow waves that merge into continuous, bilateral, rhythmic slowing, frontal in adults and more posterior in children.',
  how: 'It should clear within about a minute of stopping. Low blood sugar exaggerates it.',
  sig: 'Normal response to low carbon dioxide and constricted vessels. Persistence beyond 90 s, clear asymmetry, or spikes are abnormal; "re-build-up" minutes later is a classic warning of moyamoya disease. Do not hyperventilate patients with recent stroke, moyamoya, or serious heart or lung disease.',
  mim: [['gsw', 'Has spikes and usually a lapse in responsiveness.']], src: [['atlas', 213], ['nieder', 233]], ch: 'variants' },
r => { r.awake({ a: 26 }); r.add(r.topo(0, .35, .65), 105, r.band(3.3, .35), t => Math.min(1, Math.max(0, (t - 1) / 5))); r.mark(5, 9.5, FR, 'Rhythmic slowing builds'); });
P('photic', 'Photic driving', 'act', { state: 'Strobe light, eyes closed or open', age: 'All; often absent in the elderly', freq: 'Same as the flash rate, or a harmonic', tags: 'rhythmic occipital sharp', mont: 'long',
  look: 'Occipital waves locked to each flash (12 Hz from 2 to 8 s here), starting and stopping with the lamp.',
  how: 'Time-lock is everything: one response per flash, 80 to 150 ms later, or an exact multiple.',
  sig: 'Normal; absence is also normal. A strongly one-sided response may be abnormal. Very large responses at under 3 Hz raise particular concern in progressive childhood disease.',
  mim: [['ppr', 'Spike-wave at its own rate, spreading beyond the occiput.'], ['photomyo', 'Frontal muscle twitches locked to flashes.']], src: [['atlas', 369], ['atlas', 370]], ch: 'variants' },
r => { r.awake({ a: 14 }); r.add(r.topo(0, -.85, .33), 44, t => { const p = Math.cos(TAU * 12 * (t - .1)); return p > 0 ? p ** 1.6 : p * .4; }, win(2.1, 8.1, .15)); r.extra.Photic = Float64Array.from({ length: r.n }, (_, i) => { const t = i / r.fs; return t > 2 && t < 8 && ((t * 12) % 1) < .15 ? 1 : 0; }); r.mark(2.2, 8, OCC, 'Driving at 12 Hz'); });
P('ppr', 'Photoparoxysmal response', 'act', { aka: 'Photoconvulsive response', state: 'Strobe at about 15 to 20 Hz', age: 'Peaks around adolescence', freq: 'Its own rate, not the flash rate', tags: 'sharp general occipital burst', mont: 'long',
  look: 'Spike-wave or polyspike-wave bursts provoked by flashes, spreading beyond the occipital region and sometimes outlasting the light.',
  how: 'Stop the strobe at once. Discharges do not follow the flash one for one.',
  sig: 'Associated with generalised epilepsies, juvenile myoclonic epilepsy above all, though some people with it never have seizures. Sensitivity rises with repeated stimulation.',
  mim: [['photic', 'Occipital only and locked to the flash.'], ['photomyo', 'Muscle, frontal, stops with eye opening.']], src: [['atlas', 376], ['nieder', 233]], ch: 'variants' },
r => { r.awake({ a: 12 }); r.add(r.topo(0, -.85, .33), 24, t => Math.cos(TAU * 15 * t), win(1.5, 5, .1)); r.extra.Photic = Float64Array.from({ length: r.n }, (_, i) => { const t = i / r.fs; return t > 1.5 && t < 5 && ((t * 15) % 1) < .15 ? 1 : 0; }); const w = r.mix(1, r.topo(0, .45, .6), .5, r.topo(0, -.6, .5)); for (let t = 3.4; t < 6; t += .34) r.hit(w, 190, t, W.psw(3, .24), .6); r.mark(3.3, 6.1, ['Fz', 'Cz', 'F3', 'F4'], 'Generalised polyspike-wave'); });
P('photomyo', 'Photomyogenic response', 'act', { aka: 'Photomyoclonic response', state: 'Strobe, eyes closed', age: 'Adults', freq: 'Flash rate', tags: 'sharp frontal fast', mont: 'long',
  look: 'Frontal muscle spikes about 50 ms after each flash, from twitching around the eyes.',
  how: 'Stops when the eyes open or the flashes stop. Very brief, needle-like, frontal only.',
  sig: 'Not epileptic. More frequent in anxiety and in alcohol or sedative withdrawal.',
  mim: [['ppr', 'Includes slow waves and involves more of the head.']], src: [['atlas', 370], ['nieder', 233]], ch: 'variants' },
r => { r.awake({ a: 14 }); const w = r.mix(1, r.topo(-.3, 1, .24), 1, r.topo(.3, 1, .24)); for (let t = 2; t < 7; t += .1) r.emg(w, 90, t + .05, t + .075); r.extra.Photic = Float64Array.from({ length: r.n }, (_, i) => { const t = i / r.fs; return t > 2 && t < 7 && ((t * 10) % 1) < .12 ? 1 : 0; }); r.mark(2.1, 7, ['Fp1', 'Fp2'], 'Muscle twitch per flash'); });

/* ===== Variants ===== */
P('bets', 'Small sharp spikes (BETS)', 'variant', { aka: 'Benign epileptiform transients of sleep, benign sporadic sleep spikes', state: 'Drowsiness and light sleep only', age: '30 to 60 years', freq: 'Isolated', tags: 'sharp temporal', mont: 'ear',
  look: 'Tiny temporal spikes (often near 60 µV and 60 ms) with an abrupt rise and steeper fall, a broad field, and little or no slow wave. They swap sides.',
  how: 'Never seen in full wakefulness, never in trains, never with focal slowing. Best seen with ear or cross-head references because the field is so broad.',
  sig: 'Benign, and among the most over-called findings in EEG.',
  mim: [['tspike', 'Bigger, focal at F7/T3, slow wave, may occur awake and with local slowing.'], ['ecgart', 'Locked to the ECG.']], src: [['atlas', 127], ['atlas', 128]], ch: 'variants' },
r => { r.n2(.55); [[1.6, -1], [4.4, 1], [7.1, -1], [9, 1]].forEach(q => { r.hit(r.mix(1, r.topo(q[0] && q[1] * .8, .05, .42), -.45, r.topo(-q[1] * .8, -.1, .4)), 62, q[0], t => (t < 0 ? -Math.exp(t / .016) : -Math.exp(-t / .009)) + .3 * G(t, .035, .013), .4); r.mark(q[0] - .1, q[0] + .15, [q[1] < 0 ? 'T3' : 'T4'], 'BETS'); }); });
P('wicket', 'Wicket spikes', 'variant', { aka: 'Wicket rhythm or fragments', state: 'Drowsiness, light sleep, also awake', age: 'Over 30', freq: '6 to 11 Hz', tags: 'rhythmic sharp temporal', mont: 'long',
  look: 'Arch-shaped temporal waves in short runs. A single stray wicket looks like a spike.',
  how: 'Find the run it came from: same shape, same frequency. No slow wave follows and the background is not disturbed.',
  sig: 'Benign, and a leading cause of misdiagnosed epilepsy.',
  mim: [['tspike', 'Breaks the background and has a slow wave.'], ['rmtd', 'Notched 5 to 7 Hz theta lasting longer.']], src: [['atlas', 72]], ch: 'variants' },
r => { r.drowsy(); const w = t => { const p = Math.sin(TAU * 8 * t); return -(Math.max(0, p) ** 2.4) + .3 * Math.max(0, -p); }; r.add(r.at('T3', .28), 105, w, win(2, 3.4, .3)); r.add(r.at('T3', .28), 90, w, win(6.02, 6.18, .04)); r.add(r.at('T4', .28), 80, w, win(8, 9, .3)); r.mark(2, 3.4, ['F7', 'T3'], 'Wicket run').mark(5.95, 6.25, ['F7', 'T3'], 'Single fragment: same shape'); });
P('fourteen6', '14 and 6 Hz positive bursts', 'variant', { aka: 'Ctenoids', state: 'Drowsiness and light sleep', age: 'Mostly 8 to 14 years', freq: '13 to 17 or 5 to 7 Hz', tags: 'rhythmic positive sharp temporal burst', mont: 'ear',
  look: 'Comb-like bursts of about half to one second with the sharp points downward (surface-positive), widest over the posterior temporal region.',
  how: 'Use a long-distance reference; short bipolar links hide it. Pointing down in a referential montage is the giveaway.',
  sig: 'Benign. Also reported in hepatic coma (Reye syndrome in children).',
  mim: [['mu', 'Sharp phase is negative and central.'], ['wicket', 'Sharp phase is negative.']], src: [['atlas', 207], ['atlas', 208]], ch: 'variants' },
r => { r.drowsy(); const c = f => t => { const p = Math.sin(TAU * f * t); return Math.max(0, p) ** 2.4 - .35 * Math.max(0, -p); }; r.add(r.at('T6', .42), 78, c(14), win(2, 2.9, .12)); r.add(r.at('T6', .42), 78, c(6), win(6, 7.1, .12)); r.add(r.at('T5', .42), 55, c(14), win(8.3, 9, .1)); r.mark(2, 2.9, ['T6', 'P4', 'O2'], '14 Hz').mark(6, 7.1, ['T6', 'P4', 'O2'], '6 Hz'); });
P('phantom', '6 Hz phantom spike-wave', 'variant', { aka: 'Miniature or larval spike-wave', state: 'Relaxed wakefulness, drowsiness', age: 'Adolescents and young adults', freq: '5 to 7 Hz', tags: 'rhythmic sharp general burst', mont: 'avg',
  look: 'One to two seconds of 6 Hz waves with a spike so small it is easily missed.',
  how: 'Disappears in deeper sleep, whereas true spike-wave gets worse.',
  sig: 'Usually benign. A memory aid: FOLD (female, occipital, low amplitude, drowsy) is benign; WHAM (waking, high amplitude, anterior, male) has a stronger link with seizures.',
  mim: [['gsw', '3 Hz, tall, with a prominent spike.']], src: [['atlas', 363], ['handbook', 57]], ch: 'variants' },
r => { r.drowsy(); for (let t = 3; t < 4.7; t += .166) r.hit(r.topo(0, -.35, .6), 40, t, u => -.6 * G(u, 0, .012) - .9 * G(u, .085, .035), .3); for (let t = 7.5; t < 8.6; t += .166) r.hit(r.topo(0, -.35, .6), 34, t, u => -.6 * G(u, 0, .012) - .9 * G(u, .085, .035), .3); r.mark(2.9, 4.8, ['Pz', 'O1', 'O2'], 'Phantom spike-wave'); });
P('rmtd', 'Rhythmic midtemporal theta of drowsiness', 'variant', { aka: 'RMTD, psychomotor variant', state: 'Drowsiness', age: 'Young and middle-aged adults', freq: '5 to 7 Hz', tags: 'rhythmic temporal', mont: 'long',
  look: 'Long runs of flat-topped or notched temporal theta, on one or both sides, starting and ending gradually.',
  how: 'Monomorphic: it does not evolve in frequency, shape or field. The patient stays normal if tested.',
  sig: 'Benign. The old name "psychomotor variant" records how often it was mistaken for a temporal lobe seizure.',
  mim: [['sz_temp', 'Evolves and is followed by slowing.'], ['wicket', 'Shorter and arch-shaped.']], src: [['handbook', 55], ['nieder', 285]], ch: 'variants' },
r => { r.drowsy(); r.add(r.at('T3', .28), 62, t => Math.sin(TAU * 5.8 * t) + .38 * Math.sin(TAU * 11.6 * t + 1.2), win(2, 8.5, 1)); r.mark(2.5, 8, ['F7', 'T3', 'T5'], 'No evolution over 6 s'); });
P('sreda', 'SREDA', 'variant', { aka: 'Subclinical rhythmic electrographic discharge of adults', state: 'Wakefulness, sometimes during hyperventilation', age: 'Usually over 50', freq: 'Sharp slow waves merging into 5 to 7 Hz', tags: 'rhythmic evolving general sharp', mont: 'long', dur: 30, tb: 30,
  look: 'Starts abruptly over both parietal and posterior temporal regions, becomes sustained sharp theta for typically 40 to 80 s, then simply stops. (Shown on a 30 s page.)',
  how: 'Talk to the patient during it: they are entirely normal. No postictal slowing.',
  sig: 'Benign and rare, but it evolves like a seizure, so it is the most convincing impostor of all.',
  mim: [['sz_temp', 'Impaired behaviour, postictal slowing, usually starts on one side.']], src: [['atlas', 411], ['atlas', 412]], ch: 'variants' },
r => { r.awake({ a: 20 }); const w = r.mix(1, r.topo(-.55, -.4, .38), 1, r.topo(.55, -.4, .38)); let ph = 0; const o = new Float64Array(r.n); for (let i = 0; i < r.n; i++) { const t = i / r.fs, f = t < 5 ? 0 : t < 10 ? 1.4 + (t - 5) * .8 : 5.6; ph += f / r.fs; const p = ph % 1; o[i] = t < 5 || t > 25 ? 0 : -(Math.exp(-(((p - .3) / .16) ** 2))) + .35; } r.add(w, 85, o, t => t > 24.5 ? Math.max(0, 25 - t) * 2 : 1); r.mark(5, 25, ['P3', 'P4', 'T5', 'T6'], 'Abrupt start, sustained, abrupt stop'); });
P('breach', 'Breach rhythm', 'variant', { aka: 'Breach effect', state: 'All', age: 'After craniotomy or skull fracture', freq: 'Normal rhythms, sharpened, with extra beta', tags: 'fast sharp central temporal', mont: 'long',
  look: 'Over a hole in the skull, activity is taller, faster-looking and spikier. It stops within an electrode or two.',
  how: 'Look for a scar and ask about surgery. To call a spike here, it must stand out from the background, be asymmetric, and have a slow wave.',
  sig: 'The brain rhythm is normal; the filter (skull) has gone. An underlying lesion may add real slowing, or real spikes.',
  mim: [['tspike', 'Discharge with field and slow wave that disrupts background.'], ['mu', 'Alternates sides and blocks with movement.']], src: [['atlas', 151], ['atlas', 152], ['ebersole', 576]], ch: 'variants' },
r => { r.awake({ a: 24 }); const w = r.at('C4', .2), mu = t => { const p = Math.sin(TAU * 8.6 * t); return -(Math.max(0, p) ** 2.6) + .4 * Math.max(0, -p); }; r.add(w, 42, r.band(20, 6)); r.add(w, 48, mu, t => .5 + .5 * Math.sin(TAU * .23 * t) ** 2); r.add(w, 26, r.band(5, 2)); r.mark(2, 8, ['C4'], 'Higher, sharper, faster at C4'); });
P('pswy', 'Posterior slow waves of youth', 'variant', { aka: 'Youth waves, polyphasic waves', state: 'Awake, eyes closed', age: '8 to 14 years, gone by about 21', freq: 'Single waves, 0.3 to 0.5 s', tags: 'slow occipital', mont: 'long',
  look: 'Single delta waves mixed into the alpha rhythm, with alpha riding on top.',
  how: 'They obey the alpha rhythm: open the eyes and both disappear.',
  sig: 'Normal in children and adolescents. Do not report as posterior slowing.',
  mim: [['focaldelta', 'Persistent and unreactive.']], src: [['atlas', 387]], ch: 'development' },
r => { r.awake({ a: 50, f: 9.2 }); [1.5, 3.4, 5.9, 8.2].forEach(t => r.hit(r.topo(.06, -.75, .36), 95, t, u => -G(u, 0, .1) + .45 * G(u, .24, .09), .8)); r.mark(3.2, 3.8, OCC, 'Youth wave').mark(5.7, 6.3, OCC, 'Youth wave'); });

/* ===== Artifacts ===== */
P('blink', 'Eye blinks', 'artifact', { state: 'Wakefulness', age: 'All', freq: 'About 200 to 400 ms', tags: 'slow frontal positive', mont: 'long',
  look: 'Large, symmetric downward swings confined to Fp1 and Fp2 and fading by F3 and F4.',
  how: 'The cornea is about 100 mV positive relative to the retina. When the lids close the eye rolls up, bringing the positive cornea nearer Fp1 and Fp2. An electrode below the eye shows the opposite polarity; frontal brain waves show the same polarity in both.',
  sig: 'Expected in wakefulness. A one-sided blink means a missing or poorly placed electrode, or an artificial eye.',
  mim: [['firda', 'Spreads further back, and an infraorbital electrode moves in the same direction.']], src: [['atlas', 115], ['handbook', 23]], ch: 'artifacts' },
r => { r.awake({ a: 8 }); [1.2, 3.5, 4.1, 6.4, 8.8].forEach(t => r.blink(t, 170 * r.R.r(.8, 1.1))); r.mark(3.3, 4.5, ['Fp1', 'Fp2'], 'Blinks'); });
P('lateye', 'Lateral eye movements', 'artifact', { state: 'Wakefulness', age: 'All', freq: 'Steps', tags: 'slow frontal temporal', mont: 'long',
  look: 'Opposite deflections at F7 and F8. Looking left brings the positive cornea toward F7, so F7 goes positive and F8 negative.',
  how: 'In the bipolar chain the F7 or F8 channels phase-reverse in opposite directions. A tiny muscle spike from the lateral rectus often starts each step.',
  sig: 'Normal. Rhythmic versions are nystagmus.',
  mim: [['focaldelta', 'Same polarity across a field, not mirror-image.'], ['drowsy', 'Slow and rounded rather than stepped.']], src: [['atlas', 115], ['handbook', 25]], ch: 'artifacts' },
r => { r.awake({ a: 6 }); const pos = [[1, 1], [2.3, 0], [4, -1], [5.4, 1], [7, 0], [8.3, -1], [9.4, 0]]; const f = t => { let v = 0, p = 0; for (const q of pos) { if (t < q[0]) break; v = p + (q[1] - p) * Math.min(1, (t - q[0]) / .05); p = q[1]; } return v; }; r.add(r.mix(1, r.topo(-.8, .62, .24), -1, r.topo(.8, .62, .24)), 95, f); pos.forEach(q => r.emg(r.mix(1, r.at('F7', .12), 1, r.at('F8', .12)), 40, q[0] - .015, q[0] + .015)); r.mark(1, 2.3, ['F7', 'F8'], 'Gaze left').mark(4, 5.4, ['F7', 'F8'], 'Gaze right'); });
P('emg', 'Muscle artifact', 'artifact', { aka: 'EMG', state: 'Tension, chewing, talking', age: 'All', freq: '20 to above 100 Hz', tags: 'fast temporal frontal sharp', mont: 'long',
  look: 'Dense, spiky, irregular fast activity over frontalis and temporalis, sparing the midline, which has no muscle beneath it.',
  how: 'Ask the patient to relax or open the mouth slightly. Do not just lower the high-frequency filter: filtered muscle looks exactly like beta or even spikes. Try it with the filter control here.',
  sig: 'Technical nuisance. It can also bury a tonic-clonic seizure.',
  mim: [['beta', 'Regular, slower, continuous into drowsiness.'], ['gpfa', 'Rhythmic, evolves, generalised including the midline.']], src: [['atlas', 107], ['handbook', 31]], ch: 'artifacts' },
r => { r.awake({ a: 24 }); r.emg(r.mix(1, r.at('T3', .27), .7, r.at('F7', .22), .6, r.at('T4', .27)), 34, 1.6, 5.2); r.emg(r.mix(1, r.at('Fp1', .2), 1, r.at('Fp2', .2)), 26, 6.5, 8.6); r.mark(1.7, 5.1, ['F7', 'T3', 'F8', 'T4'], 'Temporalis').mark(6.6, 8.5, ['Fp1', 'Fp2'], 'Frontalis'); });
P('chew', 'Chewing', 'artifact', { state: 'Eating, automatisms', age: 'All', freq: 'Bursts about once a second', tags: 'fast temporal burst periodic', mont: 'long',
  look: 'Regular bursts of muscle over both temples, often with slow swings from the tongue (glossokinetic potential).',
  how: 'Video, or simply looking at the patient, solves it. Say "la la la" to reproduce the tongue component.',
  sig: 'Usually lunch. Chewing can also be an automatism of temporal lobe seizures, so check behaviour.',
  mim: [['burstsup', 'Bursts of brain activity, including the midline, in coma.']], src: [['handbook', 31], ['atlas', 107]], ch: 'artifacts' },
r => { r.awake({ a: 12 }); seq(r, 1, 9.6, .85, .08, t => { r.emg(r.mix(1, r.at('T3', .33), 1, r.at('T4', .33)), 46, t, t + .32); r.hit(r.all(.6), 42, t + .3, u => G(u, 0, .16), .8); }); r.mark(2.6, 5.2, ['T3', 'T4'], 'Masseter bursts'); });
P('ecgart', 'ECG artifact', 'artifact', { state: 'Any; short, wide necks', age: 'All', freq: 'Heart rate', tags: 'sharp periodic temporal', mont: 'ear',
  look: 'A small sharp deflection in time with every heartbeat, largest with ear references, opposite in sign on the two sides.',
  how: 'Compare with the ECG channel. If there is none, check that the intervals are constant or exact multiples.',
  sig: 'Matters most when sensitivity is turned up, as in suspected brain death.',
  mim: [['lpd', 'Interval varies; not locked to the QRS.'], ['bets', 'Irregular and only in sleep.']], src: [['atlas', 128], ['atlas', 342]], ch: 'artifacts' },
r => { r.drowsy(); r.extra = {}; r.ecg(74, 34); r.mark(2, 6, ['T3', 'T4'], 'One per QRS'); });
P('pop', 'Electrode pop', 'artifact', { state: 'Any', age: 'All', freq: 'Instant rise, slow decay', tags: 'sharp', mont: 'long',
  look: 'A near-vertical jump at one electrode, decaying exponentially, giving a perfect mirror image in the two channels that share it (T4 here).',
  how: 'No field: neighbours show nothing. Brain signals always spread. Re-gel or replace the electrode.',
  sig: 'Junk, but repeated pops at one electrode can look like a run of focal spikes.',
  mim: [['tspike', 'Has a field over neighbouring electrodes.']], src: [['atlas', 88], ['handbook', 33]], ch: 'artifacts' },
r => { r.awake({ a: 26 }); const w = {}; E.EL.forEach(e => { w[e] = e === 'T4' ? 1 : 0; }); [1.8, 4.2, 4.9, 7.7].forEach(t => r.add(w, 160 * r.R.r(.6, 1.1), u => u < t ? 0 : -Math.exp(-(u - t) / .16))); r.mark(4, 5.6, ['T4'], 'One electrode, no field'); });
P('sweat', 'Sweat artifact', 'artifact', { state: 'Warm room, fever', age: 'All', freq: 'Under 0.5 Hz', tags: 'slow general', mont: 'long',
  look: 'Very slow, rolling baseline drift in several channels, often frontal.',
  how: 'Cool the patient. Raising the low-frequency filter from 0.5 to 1 Hz removes most of it, at a cost to genuine delta. Try the filter control.',
  sig: 'Technical: salt in sweat changes the electrode potential.',
  mim: [['focaldelta', 'Faster than 0.5 Hz and with a consistent field.']], src: [['nieder', 257]], ch: 'artifacts' },
r => { r.awake({ a: 26 }); r.add(r.topo(-.4, .7, .4), 90, t => Math.sin(TAU * .22 * t) + .5 * Math.sin(TAU * .13 * t + 1)); r.add(r.topo(.6, .3, .35), 80, t => Math.sin(TAU * .17 * t + 2)); r.mark(1, 9, ['Fp1', 'F3', 'F8'], 'Drift under 0.5 Hz'); });
P('mains', 'Mains (50/60 Hz) artifact', 'artifact', { state: 'Any', age: 'All', freq: '50 Hz (Europe, Asia) or 60 Hz (Americas)', tags: 'fast', mont: 'long',
  look: 'A thick, perfectly regular band in the channels sharing one electrode (P3 here). Zoom in to 5 s and count the cycles.',
  how: 'Nearly always a high-impedance electrode, which spoils common-mode rejection. Fix the electrode before reaching for the notch filter.',
  sig: 'Technical, and sometimes a safety hint that grounding is faulty.',
  mim: [['emg', 'Irregular in shape and frequency.']], src: [['handbook', 35], ['ebersole', 60]], ch: 'artifacts' },
r => { r.awake({ a: 26 }); const w = {}; E.EL.forEach(e => { w[e] = e === 'P3' ? 1 : .03; }); r.add(w, 38, t => Math.sin(TAU * 60 * t)); r.mark(2, 8, ['P3'], '60 Hz at one electrode'); });
P('pulse', 'Pulse artifact', 'artifact', { state: 'Any', age: 'All', freq: 'Heart rate', tags: 'slow periodic', mont: 'long',
  look: 'A smooth slow wave at a single electrode sitting over an artery, about 200 to 300 ms after each QRS.',
  how: 'Press beside the electrode, or move it a centimetre.',
  sig: 'Easily mistaken for focal delta. Check the ECG lock first.',
  mim: [['focaldelta', 'Irregular, has a field, not locked to the pulse.']], src: [['handbook', 33], ['nieder', 257]], ch: 'artifacts' },
r => { r.awake({ a: 26 }); r.extra = {}; r.ecg(66, 0); const e = r.extra.ECG, w = {}; E.EL.forEach(k => { w[k] = k === 'T5' ? 1 : 0; }); for (let i = 1; i < r.n - 1; i++) if (e[i] > .75 && e[i] >= e[i - 1] && e[i] > e[i + 1]) r.hit(w, 60, i / r.fs + .25, u => G(u, 0, .11) - .3 * G(u, .28, .1), .8); r.mark(2, 6, ['T5'], 'After each QRS'); });

/* ===== Interictal ===== */
P('tspike', 'Anterior temporal spikes', 'iid', { state: 'Any, more in NREM sleep', age: 'Adolescents and adults', freq: 'Sporadic', tags: 'sharp temporal', mont: 'long',
  look: 'Surface-negative spikes with a slow wave, phase-reversing at F7/T3. The field reaches neighbouring electrodes and the background is interrupted.',
  how: 'Four checks: sharp and asymmetric; negative; disrupts the background; has a sensible field across more than one electrode.',
  sig: 'Strongly associated with focal epilepsy, classically mesial temporal lobe epilepsy. Add temporal electrodes (T1/T2) to sample the base of the lobe.',
  mim: [['wicket', 'Part of an arch-shaped run, no slow wave.'], ['bets', 'Tiny, broad field, only in sleep.']], src: [['atlas', 259], ['handbook', 89], ['ebersole', 363]], ch: 'epileptiform' },
r => { r.n2(.5); [1.4, 3.7, 6.2, 8.5].forEach(t => { r.hit(r.topo(-.74, .28, .3), 130 * r.R.r(.75, 1.1), t, W.sw(.06, .28, .55), .9); }); r.add(r.at('T3', .3), 16, r.band(2.2, 1)); r.mark(3.55, 4.15, ['F7', 'T3'], 'Spike and slow wave').mark(6.05, 6.65, ['F7', 'T3'], 'Phase reversal at F7/T3'); });
P('rolandic', 'Centrotemporal (Rolandic) spikes', 'iid', { aka: 'BECTS, now SeLECTS', state: 'Greatly increased by sleep', age: '3 to 13 years', freq: 'Clusters at 1.5 to 3 Hz', tags: 'sharp central temporal', mont: 'avg',
  look: 'High (130 to 200 µV), blunt, triphasic sharp waves at C3/T3 or C4/T4 with a simultaneous positive pole in the frontal region: a horizontal dipole.',
  how: 'Use an average reference and click a spike to see the map: negative centrotemporal, positive frontal.',
  sig: 'Self-limited epilepsy with centrotemporal spikes: brief night-time face or hand seizures, normally outgrown by mid-teens. Many children with these spikes never have a seizure.',
  mim: [['vertex', 'Midline and symmetric.'], ['tspike', 'More anterior, no frontal positivity.']], src: [['atlas', 260], ['handbook', 93], ['ebersole', 298]], ch: 'epileptiform' },
r => { r.n2(.5); const w = r.mix(1, r.topo(-.6, -.02, .26), -.5, r.topo(-.1, .55, .3)); [1.2, 1.7, 2.3, 4.6, 5.1, 8, 8.5].forEach(t => r.hit(w, 165 * r.R.r(.8, 1.1), t, u => .2 * G(u, -.05, .015) - G(u, 0, .025) + .5 * G(u, .07, .035) - .3 * G(u, .25, .08), .8)); r.mark(1, 2.6, ['C3', 'T3'], 'Cluster at C3/T3').mark(4.4, 5.4, ['Fz', 'F3'], 'Positive at the front'); });
P('occspike', 'Occipital spikes', 'iid', { state: 'Eyes closed, sleep', age: 'Mostly children', freq: 'Runs at 1 to 3 Hz', tags: 'sharp occipital', mont: 'long',
  look: 'Surface-negative occipital spike-waves in runs that appear on eye closure and stop when the child opens the eyes and fixates.',
  how: 'Determine polarity: negative, unlike lambda or POSTS. Test fixation-off sensitivity.',
  sig: 'Childhood occipital epilepsies, occipital lesions; "needle spikes" occur in children blind from early life without epilepsy.',
  mim: [['posts', 'Positive, sleep only.'], ['lambda', 'Positive, eyes open.']], src: [['atlas', 321], ['ebersole', 298]], ch: 'epileptiform' },
r => { r.awake({ a: 16 }); [1, 1.5, 2, 2.6, 5, 5.5, 6, 6.5, 7].forEach(t => r.hit(r.topo(.2, -.85, .32), 120 * r.R.r(.8, 1.1), t, W.sw(.05, .26, .6), .7)); r.mark(4.8, 7.4, OCC, 'Occipital spike-wave run'); });
P('gsw', '3 Hz spike-and-wave', 'iid', { aka: 'Typical absence pattern', state: 'Wakefulness; provoked by hyperventilation', age: '4 to 10 years at onset for childhood absence', freq: '3 Hz, starting near 4 and ending near 2.5', tags: 'rhythmic sharp general frontal evolving', mont: 'long',
  look: 'Sudden, synchronous, symmetric spike-wave from an otherwise normal background, maximal at the frontal midline, ending as suddenly. No postictal slowing.',
  how: 'Give the child a word to remember during the burst; missing it shows the discharge is a seizure. Bursts beyond about 3 s are usually clinical.',
  sig: 'Childhood and juvenile absence epilepsy. A thalamocortical loop runs away, with cortex providing the trigger. In sleep it fragments and may gain polyspikes.',
  mim: [['phantom', '6 Hz, tiny, brief.'], ['ssw', '1.5 to 2.5 Hz with abnormal background.'], ['hypnagogic', 'No true spikes.']], src: [['atlas', 248], ['handbook', 113], ['nieder', 497]], ch: 'epileptiform' },
r => { r.awake({ a: 34, env: t => t < 2.4 || t > 8.1 ? 1 : .1 }); let t = 2.5, g = .27; const w = r.mix(1, r.topo(0, .4, .52), .35, r.topo(0, -.4, .6)); while (t < 8) { r.hit(w, 260, t, u => -.65 * G(u, 0, .016) + .2 * G(u, .035, .014) - .85 * G(u, .16, .058), .5); t += g; g += .0035; } r.mark(2.4, 8.1, ['Fz', 'F3', 'F4', 'Cz'], '3 Hz spike-wave: absence'); });
P('psw', 'Fast polyspike-and-wave', 'iid', { state: 'Often on waking; photic stimulation', age: 'Adolescence onward', freq: '4 to 6 Hz', tags: 'sharp general burst frontal', mont: 'long',
  look: 'Brief generalised bursts of several spikes followed by a slow wave, faster and less regular than absence.',
  how: 'Watch for a jerk with the burst. Bursts may look lateralised in any one page; look at many.',
  sig: 'Juvenile myoclonic epilepsy: morning jerks, tonic-clonic seizures, sleep-deprivation sensitivity. Sodium-channel drugs such as carbamazepine can make it worse.',
  mim: [['gsw', 'Regular 3 Hz with single spikes.'], ['photomyo', 'Muscle only.']], src: [['handbook', 103], ['atlas', 276]], ch: 'epileptiform' },
r => { r.awake({ a: 30 }); const w = r.mix(1, r.topo(0, .42, .5), .3, r.topo(0, -.4, .6)); [[1.6, 4], [5.2, 6], [8.6, 3]].forEach(q => { for (let i = 0; i < q[1]; i++) r.hit(w, 185, q[0] + i * .23, W.psw(2 + (r.R() * 3 | 0), .16), .45); }); r.mark(5, 6.7, ['Fz', 'F3', 'F4'], 'Polyspike-wave burst'); });
P('ssw', 'Slow spike-and-wave', 'iid', { aka: 'Lennox-Gastaut pattern', state: 'Wakefulness and NREM sleep', age: '2 to 8 years at onset', freq: '1.5 to 2.5 Hz', tags: 'rhythmic slow sharp general frontal', mont: 'long',
  look: 'Long runs of blunt sharp-and-slow-wave complexes on a slow background. Often no visible change in the child.',
  how: 'Rate under 2.5 Hz and a disorganised background separate it from absence. Look for bursts of fast activity in sleep.',
  sig: 'With several seizure types (tonic, atypical absence, drop attacks) and cognitive impairment it defines Lennox-Gastaut syndrome.',
  mim: [['gsw', '3 Hz, crisp, normal background.'], ['gpd', 'Periodic, in an acutely ill patient.']], src: [['handbook', 101], ['ebersole', 298]], ch: 'epileptiform' },
r => { r.slow(24, 2, 6); for (let t = 1.2; t < 9.2; t += .52 * r.R.r(.95, 1.06)) r.hit(r.topo(0, .4, .6), 200, t, W.sw(.11, .38, .85), .8); r.mark(1.2, 9, ['Fz', 'F3', 'F4'], '2 Hz sharp-slow complexes'); });
P('hyps', 'Hypsarrhythmia', 'iid', { state: 'Best in NREM sleep', age: '3 to 12 months', freq: 'Chaotic', tags: 'slow sharp general', mont: 'long', sens: 20,
  look: 'Very high voltage, disorganised slow waves with spikes from many places at different times. No recognisable background. (Sensitivity preset to 20 µV/mm.)',
  how: 'The spasm itself usually appears as the opposite: a sudden flattening of everything.',
  sig: 'Infantile epileptic spasms syndrome. An emergency: earlier treatment (hormonal therapy or vigabatrin) gives better developmental outcomes.',
  mim: [['n3', 'Organised, frontal, with spindles.']], src: [['atlas', 276], ['handbook', 105]], ch: 'epileptiform' },
r => { r.base(28); E.SCALP.forEach(e => r.add(r.at(e, .2), 130, r.band(r.R.r(1, 2.8), 1))); for (let i = 0; i < 34; i++) r.hit(r.at(E.SCALP[r.R() * 19 | 0], .24), 260 * r.R.r(.6, 1.2), r.R.r(.3, 9.5), W.sw(.07, .3, .8), .9); r.mark(2, 8, ['C3', 'Cz', 'C4'], 'Chaotic, multifocal, over 200 µV'); });
P('gpfa', 'Generalised paroxysmal fast activity', 'iid', { aka: 'GPFA', state: 'NREM sleep', age: 'Children and adults with severe epilepsy', freq: '10 to 25 Hz', tags: 'fast general frontal burst', mont: 'long',
  look: 'Abrupt bursts of high-voltage, rhythmic fast activity, maximal frontally, lasting seconds.',
  how: 'Too fast, too tall and too frontal for spindles.',
  sig: 'Typical of Lennox-Gastaut syndrome. Longer runs are often the EEG of tonic seizures: check for stiffening.',
  mim: [['spindle', 'Central, 12 to 14 Hz, lower amplitude.'], ['emg', 'Spares the midline.']], src: [['atlas', 327], ['handbook', 107]], ch: 'epileptiform' },
r => { r.n2(.9); const w = r.topo(0, .38, .55), c = r.band(17, 1.4); r.add(w, 95, c, win(2.2, 4.6, .15)); r.add(w, 85, c, win(7.4, 8.8, .15)); r.mark(2.2, 4.6, ['Fz', 'F3', 'F4'], '17 Hz burst'); });

/* ===== Seizures ===== */
const evolve = (r, t0, t1, f0, f1, shape) => { const o = new Float64Array(r.n); let ph = 0; for (let i = 0; i < r.n; i++) { const t = i / r.fs, u = (t - t0) / (t1 - t0); if (u < 0 || u > 1) continue; ph += (f0 + (f1 - f0) * u) / r.fs; const p = ph % 1; o[i] = shape === 'sharp' ? -Math.exp(-(((p - .25) / .1) ** 2)) + .45 * Math.exp(-(((p - .6) / .18) ** 2)) : Math.sin(TAU * p); } return o; };
P('sz_temp', 'Focal seizure: temporal lobe onset', 'ictal', { state: 'Any', age: 'Adolescents and adults', freq: 'Rhythmic 5 to 7 Hz, slowing to 2 to 3', tags: 'rhythmic evolving temporal sharp', mont: 'long', dur: 40, tb: 20,
  look: 'After brief flattening, rhythmic left temporal theta builds, sharpens, spreads to the parasagittal chain and the other side, then slows and stops, leaving left temporal delta. Use the page arrows to follow it.',
  how: 'Evolution in frequency, field and shape is what makes it a seizure. Rhythmic temporal theta within 30 s of onset lateralises mesial temporal seizures well.',
  sig: 'Postictal slowing on one side supports onset there. Scalp onset may lag the true hippocampal onset by many seconds: about 10 cm² of cortex must join in first.',
  mim: [['rmtd', 'Stays the same from start to finish.'], ['sreda', 'Bilateral at onset, patient normal.']], src: [['atlas', 227], ['handbook', 121], ['ebersole', 330]], ch: 'seizures' },
r => { r.awake({ a: 26, env: t => t < 6 ? 1 : t < 30 ? .35 : .5 }); const w = r.topo(-.76, .15, .3); r.add(w, 1, t => 0); r.add(w, 105, evolve(r, 7, 28, 6.4, 2.6, 'sharp'), t => Math.min(1, Math.max(.12, (t - 7) / 8))); r.add(r.topo(-.35, 0, .35), 70, evolve(r, 14, 28, 5.4, 2.6, 'sharp'), t => Math.min(1, Math.max(0, (t - 14) / 5))); r.add(r.topo(.7, .1, .34), 55, evolve(r, 18, 28, 4.8, 2.6, 'sharp'), t => Math.min(1, Math.max(0, (t - 18) / 5))); r.poly(r.topo(-.65, 0, .4), 60, .8, 2.2, t => t < 28 ? 0 : Math.min(1, (t - 28) / .6)); r.mark(7, 12, ['F7', 'T3', 'T5'], 'Onset: rhythmic theta').mark(18, 28, ['T4', 'C3'], 'Spread and slowing').mark(28.5, 38, ['T3', 'T5'], 'Postictal delta'); });
P('sz_gtc', 'Generalised tonic-clonic seizure', 'ictal', { state: 'Any', age: 'Any', freq: '10 Hz recruiting, then clonic bursts', tags: 'evolving general fast sharp', mont: 'long', dur: 40, tb: 20, sens: 15,
  look: 'Fast low-voltage activity grows into 10 Hz spikes (tonic phase), breaks into spike bursts separated by pauses that lengthen (clonic phase), then goes flat, then slow. Muscle covers most of it in real life.',
  how: 'Clonic pauses get longer until it stops; the amplitude does not fade gradually as in non-epileptic shaking, which also keeps a steady rhythm and leaves normal alpha immediately afterwards.',
  sig: 'Longer than 5 minutes is convulsive status epilepticus.',
  mim: [['emg', 'Voluntary movement does not evolve and leaves no postictal suppression.']], src: [['handbook', 111], ['atlas', 249], ['nieder', 581]], ch: 'seizures' },
r => { r.awake({ a: 28, env: t => t < 4 ? 1 : 0 }); const w = r.mix(1, r.topo(0, .35, .6), .5, r.topo(0, -.4, .6)); r.add(w, 190, evolve(r, 4, 15, 17, 8.5, 'sharp'), t => Math.min(1, Math.max(.05, (t - 4) / 7))); let t = 15, g = .32; while (t < 27) { r.hit(w, 250, t, W.psw(3, .25), .6); t += g; g *= 1.13; } r.emg(r.all(1), 34, 6, 15); for (let v of [16, 17.2, 18.6, 20.2, 22, 24.2]) r.emg(r.all(1), 34, v, v + .25); r.poly(r.all(1), 75, .7, 2, u => u < 31 ? 0 : Math.min(1, (u - 31) / 5)); r.mark(4, 15, ['Fz', 'C3', 'C4'], 'Tonic: recruiting rhythm').mark(15, 27, ['Fz', 'C3', 'C4'], 'Clonic: pauses lengthen').mark(27.5, 31, ['Cz'], 'Postictal suppression'); });
P('sz_decr', 'Epileptic spasm: electrodecrement', 'ictal', { aka: 'Electrodecremental response', state: 'Often on waking, in clusters', age: 'Infants', freq: 'Flattening with low fast activity', tags: 'flat general fast', mont: 'long', sens: 20,
  look: 'A high-voltage slow wave, then abrupt flattening of the chaotic background with faint fast activity, then chaos resumes.',
  how: 'Match with video: a sudden flexion or extension lasting about a second.',
  sig: 'The ictal pattern of infantile spasms; also seen with tonic and some frontal lobe seizures.',
  mim: [['burstsup', 'Repeats regularly.']], src: [['handbook', 117], ['handbook', 127]], ch: 'seizures' },
r => { const env = t => t < 3.6 || t > 6.8 ? 1 : .06; r.base(9); E.SCALP.forEach(e => r.add(r.at(e, .2), 115, r.band(r.R.r(1, 2.8), 1), env)); for (let i = 0; i < 20; i++) { const t = r.R.r(.3, 9.5); if (env(t) === 1) r.hit(r.at(E.SCALP[r.R() * 19 | 0], .24), 220, t, W.sw(.07, .3, .8), .7); } r.hit(r.all(1), 300, 3.55, u => .4 * G(u, -.1, .06) - G(u, .1, .1), .8); r.add(r.topo(0, .3, .6), 16, r.band(19, 3), win(3.9, 6.6, .3)); r.mark(3.4, 6.8, ['C3', 'Cz', 'C4', 'Fz'], 'Spasm: sudden attenuation'); });
P('sz_neo', 'Neonatal seizure', 'ictal', { state: 'Any; often no visible movement', age: 'Term newborn', freq: '0.5 to 3 Hz rhythmic', tags: 'rhythmic evolving central temporal slow', mont: 'long', dur: 30, tb: 20,
  look: 'A focal, rhythmic, slowly evolving discharge that stays in one region. By convention it must last at least 10 s.',
  how: 'Most are electrographic only: treatment often stops the movements but not the discharge ("uncoupling"), so EEG is needed to judge success.',
  sig: 'Commonly hypoxic-ischaemic injury, stroke, haemorrhage, infection or metabolic disease. Diagnosis needs EEG because clinical signs are unreliable.',
  mim: [['pulse', 'Locked to the heart; single electrode.']], src: [['nieder', 483], ['ebersole', 140]], ch: 'development' },
r => { r.base(9); r.poly(r.all(1), 22, .8, 4); r.ecg(135, 0); r.add(r.at('C4', .26), 90, evolve(r, 5, 25, 2.2, .9, 'sharp'), t => Math.min(1, Math.max(.2, (t - 5) / 6))); r.mark(5, 25, ['C4', 'T4'], 'Focal at C4, slowing from 2 to 1 Hz'); });

/* ===== Slowing ===== */
P('diffuse', 'Diffuse slowing', 'slow', { aka: 'Generalised background slowing', state: 'Encephalopathy', age: 'Any', freq: 'Theta and delta', tags: 'slow general', mont: 'long',
  look: 'The normal posterior rhythm is lost; irregular theta and delta fill all regions.',
  how: 'Stimulate the patient (voice, then touch, then pain) and note any change. Reactivity carries more prognostic weight than frequency.',
  sig: 'Sensitive but not specific: metabolic, toxic, infectious, degenerative, postictal. Degree of slowing roughly tracks degree of impairment.',
  mim: [['drowsy', 'Clears when alerted.'], ['n3', 'Has spindles; patient can be woken.']], src: [['handbook', 65], ['ebersole', 228], ['nieder', 413]], ch: 'encephalopathy' },
r => { r.slow(48, 1.2, 5.5); r.mark(2, 8, CEN, 'Mixed theta and delta'); });
P('focaldelta', 'Focal polymorphic delta', 'slow', { aka: 'Focal arrhythmic delta', state: 'Persists through wake and sleep', age: 'Any', freq: '0.5 to 3 Hz, irregular', tags: 'slow temporal', mont: 'long',
  look: 'Irregular, unreactive delta in one region (right temporal here), with loss of faster rhythms in the same place.',
  how: 'Continuous and unreactive suggests a structural lesion of white matter below; intermittent and reactive is less specific. Loss of overlying fast activity adds cortical involvement.',
  sig: 'Stroke, tumour, abscess, contusion, or transiently after a focal seizure or migraine. The next step is imaging.',
  mim: [['lateye', 'Mirror-image at F7 and F8.'], ['pulse', 'Time-locked to QRS.'], ['tirda', 'Rhythmic, not irregular.']], src: [['handbook', 75], ['atlas', 179], ['ebersole', 253]], ch: 'encephalopathy' },
r => { r.awake({ a: 30 }); r.poly(r.topo(.75, .05, .3), 95, .7, 2.4); r.mark(2, 8.5, ['F8', 'T4', 'T6'], 'Irregular right temporal delta'); });
P('tirda', 'Temporal intermittent rhythmic delta', 'slow', { aka: 'TIRDA', state: 'Drowsiness and light sleep', age: 'Adults', freq: '1 to 3.5 Hz', tags: 'rhythmic slow temporal', mont: 'long',
  look: 'Short trains of regular, sinusoidal delta confined to one temporal region.',
  how: 'Distinguish regular from irregular: rhythmicity changes the meaning.',
  sig: 'Unlike frontal rhythmic delta, TIRDA behaves like a temporal spike: strongly associated with temporal lobe epilepsy.',
  mim: [['focaldelta', 'Irregular; means a lesion rather than epilepsy.'], ['rmtd', 'Theta, benign.']], src: [['atlas', 190], ['handbook', 71]], ch: 'encephalopathy' },
r => { r.drowsy(); r.add(r.topo(-.75, .15, .3), 85, t => Math.sin(TAU * 2.3 * t), win(1.5, 4.6, .5)); r.add(r.topo(-.75, .15, .3), 85, t => Math.sin(TAU * 2.4 * t), win(7, 9.4, .5)); r.mark(1.5, 4.6, ['F7', 'T3'], 'Rhythmic delta'); });
P('firda', 'Frontal intermittent rhythmic delta', 'slow', { aka: 'FIRDA; GRDA with frontal predominance', state: 'Wakefulness, drowsiness', age: 'Adults (occipital in children: OIRDA)', freq: '2 to 3 Hz', tags: 'rhythmic slow frontal', mont: 'long',
  look: 'Trains of monomorphic, bilateral, synchronous delta, highest frontally.',
  how: 'Exclude blinks with an electrode below the eye. Attenuates with alerting.',
  sig: 'Nonspecific sign of a mild to moderate encephalopathy, usually metabolic or toxic, less often raised pressure or deep midline lesions. OIRDA in children is linked with absence epilepsy.',
  mim: [['blink', 'Confined to Fp1/Fp2 and positive.'], ['triphasic', 'Each wave has three phases.']], src: [['atlas', 190], ['handbook', 71], ['atlas', 444]], ch: 'encephalopathy' },
r => { r.slow(16, 3, 7); r.alpha(8, 18); const w = r.mix(1, r.topo(-.2, .75, .4), 1, r.topo(.2, .75, .4)); r.add(w, 62, t => Math.sin(TAU * 2.4 * t), win(2, 5, .5)); r.add(w, 62, t => Math.sin(TAU * 2.4 * t), win(7.2, 9.4, .5)); r.mark(2, 5, FR, 'Rhythmic frontal delta'); });
P('asym', 'Hemispheric attenuation', 'slow', { state: 'All', age: 'Any', freq: 'Reduced amplitude on one side', tags: 'flat lateral temporal', mont: 'long',
  look: 'The whole left side is lower in voltage, including alpha and beta.',
  how: 'First check electrode distances and salt bridges. Then ask: is one side low, or the other high (breach)?',
  sig: 'Reduced cortical output (large infarct, atrophy, postictal) or increased distance and resistance (subdural haematoma, scalp swelling).',
  mim: [['breach', 'The other side is abnormally high, focally.']], src: [['atlas', 308], ['handbook', 79], ['ebersole', 253]], ch: 'encephalopathy' },
r => { r.awake({ a: 46 }); r.add(r.topo(.3, 0, .5), 16, r.band(19, 5)); E.EL.forEach(e => { const x = E.POS[e][0]; if (x < -.05) for (let i = 0; i < r.n; i++) r.V[e][i] *= .22; }); r.mark(2, 8, ['C3', 'P3', 'O1', 'T3'], 'Attenuated left hemisphere'); });

/* ===== Coma / ICU ===== */
P('triphasic', 'Triphasic waves', 'crit', { aka: 'GPDs with triphasic morphology (ACNS)', state: 'Reduced alertness', age: 'Adults, rarely under 20', freq: '1.5 to 2.5 Hz runs', tags: 'periodic general frontal sharp positive', mont: 'avg',
  look: 'Runs of blunt three-phase waves: small negative, large positive, slow negative. Maximal frontally, often reaching the back of the head slightly later (anterior-posterior lag).',
  how: 'A benzodiazepine trial can abolish them whether metabolic or ictal, so improvement counts as evidence of seizure only if the patient also wakes up.',
  sig: 'Classically hepatic encephalopathy, also uraemia, sepsis, hypoxia, and drug toxicity (cefepime, lithium, baclofen).',
  mim: [['gpd', 'Sharper, more evenly spaced, no lag.'], ['firda', 'Single-phase waves.']], src: [['atlas', 443], ['atlas', 444], ['nieder', 456]], ch: 'encephalopathy' },
r => { r.slow(20, 2, 6); const go = t => [['Fp1', 'Fp2', 'F7', 'F8', 'F3', 'F4', 'Fz'], ['T3', 'C3', 'Cz', 'C4', 'T4'], ['T5', 'P3', 'Pz', 'P4', 'T6', 'O1', 'O2']].forEach((row, k) => { const w = {}; E.EL.forEach(e => { w[e] = row.indexOf(e) >= 0 ? [1, .72, .45][k] : 0; }); r.hit(w, 150, t + k * .045, W.tri, .7); }); for (let t = 1; t < 5; t += .56) go(t); for (let t = 7; t < 9.4; t += .56) go(t); r.mark(1, 5, FR, 'Run of triphasic waves'); });
P('lpd', 'Lateralised periodic discharges', 'crit', { aka: 'LPDs (formerly PLEDs)', state: 'Acutely ill, impaired', age: 'Any', freq: '0.5 to 2 Hz', tags: 'periodic sharp temporal', mont: 'long',
  look: 'Stereotyped sharp complexes over one hemisphere at near-regular intervals with a flatter background between them.',
  how: 'Watch the rate: above about 2 Hz, evolution, or added fast activity ("plus" features) push toward seizure.',
  sig: 'Acute focal injury: stroke, herpes encephalitis, tumour, abscess. In one series 70% had seizures acutely. Usually fades over days to weeks.',
  mim: [['ecgart', 'Locked to heartbeat.'], ['tspike', 'Irregular timing.']], src: [['atlas', 341], ['atlas', 342], ['ebersole', 573]], ch: 'icu' },
r => { r.slow(22, 1.5, 6); seq(r, .8, 9.6, 1.05, .07, t => r.hit(r.topo(-.62, -.05, .42), 170, t, u => .25 * G(u, -.06, .02) - G(u, 0, .032) + .4 * G(u, .08, .04) - .35 * G(u, .26, .09), .8)); r.mark(1.6, 6.4, ['T3', 'C3', 'T5'], 'About 1 per second'); });
P('bipd', 'Bilateral independent periodic discharges', 'crit', { aka: 'BIPDs (formerly BIPLEDs)', state: 'Usually coma', age: 'Any', freq: 'Different rates on each side', tags: 'periodic sharp temporal lateral', mont: 'long',
  look: 'Two sets of periodic discharges, one per hemisphere, each with its own rate and shape.',
  how: 'Show they are not synchronous: mark a few on each side and compare intervals.',
  sig: 'Bilateral injury (herpes encephalitis, anoxia). Deeper coma and higher mortality than LPDs.',
  mim: [['gpd', 'Synchronous on both sides.']], src: [['atlas', 352], ['ebersole', 573]], ch: 'icu' },
r => { r.slow(20, 1.5, 5); seq(r, .6, 9.6, 1.3, .06, t => r.hit(r.topo(-.62, 0, .36), 150, t, W.sharp(.09), .8)); seq(r, 1, 9.6, .92, .06, t => r.hit(r.topo(.62, -.1, .36), 130, t, W.sw(.08, .24, .5), .8)); r.mark(1.5, 6, ['T3'], 'Left: every 1.3 s').mark(1.5, 6, ['T4'], 'Right: every 0.9 s'); });
P('gpd', 'Generalised periodic discharges', 'crit', { aka: 'GPDs (formerly GPEDs, BiPEDs)', state: 'Coma or severe encephalopathy', age: 'Any', freq: '0.5 to 2 Hz', tags: 'periodic sharp general frontal', mont: 'long',
  look: 'Synchronous, symmetric complexes across the head at regular intervals.',
  how: 'Interval helps with cause: about 1 s in Creutzfeldt-Jakob disease, many seconds in SSPE.',
  sig: 'Anoxia, late status epilepticus, Creutzfeldt-Jakob disease, toxic-metabolic states. Strongly associated with nonconvulsive seizures, so continuous monitoring is warranted.',
  mim: [['triphasic', 'Blunter, with lag.'], ['burstsup', 'Bursts last over half a second with more than three phases.'], ['ssw', 'Chronic, in a child with epilepsy.']], src: [['atlas', 354], ['atlas', 355], ['handbook', 149]], ch: 'icu' },
r => { r.base(6); r.poly(r.all(1), 9, 1.5, 5); r.ecg(88, 0); seq(r, .7, 9.6, .95, .04, t => r.hit(r.mix(1, r.topo(0, .4, .6), .5, r.topo(0, -.4, .6)), 160, t, W.sw(.09, .22, .4), .8)); r.mark(1.5, 6.5, ['Fz', 'Cz', 'F3', 'F4'], 'Every 0.95 s, both sides together'); });
P('sspe', 'SSPE periodic complexes', 'crit', { aka: 'Radermecker complexes', state: 'All', age: 'Children and young adults, years after measles', freq: 'One every 3 to 20 s', tags: 'periodic slow general', mont: 'long', dur: 40, tb: 30, sens: 20,
  look: 'Giant (average 500 µV) stereotyped slow complexes many seconds apart. Use a 30 s page to see the pattern.',
  how: 'Each complex often accompanies a slow jerk. On a 10 s page you may see only one and miss the diagnosis.',
  sig: 'With this interval and size, close to diagnostic of subacute sclerosing panencephalitis.',
  mim: [['burstsup', 'Suppressed background between bursts.'], ['gpd', 'Interval near 1 s.']], src: [['atlas', 354], ['nieder', 459]], ch: 'icu' },
r => { r.slow(26, 2, 7); for (let t = 3; t < 39; t += 7.2) { r.hit(r.all(1), 420, t, u => .35 * G(u, -.2, .09) - G(u, .05, .12) + .8 * G(u, .4, .17) - .5 * G(u, .85, .22), 1.6); } r.mark(2.6, 4.4, ['Fz', 'Cz', 'Pz'], 'Complex').mark(9.8, 11.6, ['Fz', 'Cz', 'Pz'], '7 s later'); });
P('lrda', 'Lateralised rhythmic delta', 'crit', { aka: 'LRDA', state: 'Critically ill', age: 'Any', freq: '1 to 3 Hz', tags: 'rhythmic slow temporal lateral', mont: 'long',
  look: 'Sustained, monomorphic delta over one hemisphere.',
  how: 'Look for evolution. If it changes in frequency or location in steps, it is a seizure.',
  sig: 'Carries a seizure risk similar to LPDs and is read the same way. Its generalised cousin, GRDA, carries little added risk.',
  mim: [['focaldelta', 'Irregular.'], ['firda', 'Bilateral.']], src: [['ebersole', 570]], ch: 'icu' },
r => { r.slow(18, 2, 7); r.add(r.topo(.62, .1, .38), 80, t => Math.sin(TAU * 1.9 * t) + .15 * Math.sin(TAU * 3.8 * t), win(1, 9.5, .6)); r.mark(1.5, 9, ['F8', 'T4', 'C4'], '1.9 Hz, right'); });
P('burstsup', 'Burst suppression', 'crit', { state: 'Coma or deep anaesthesia', age: 'Any', freq: 'Bursts of 1 to 3 s', tags: 'burst flat general', mont: 'long', dur: 30, tb: 20,
  look: 'Bursts of mixed sharp and slow activity alternating with near-flat periods.',
  how: 'State how much is suppressed (burst suppression means over half the record), burst length, and whether bursts are identical and highly epileptiform.',
  sig: 'Depends entirely on cause. Reversible with anaesthesia, sedative overdose and deep hypothermia; ominous after cardiac arrest without sedation, particularly with identical bursts.',
  mim: [['tracealt', 'Normal in a term newborn in quiet sleep.'], ['gpd', 'Discharges are brief.']], src: [['atlas', 161], ['atlas', 162], ['nieder', 465]], ch: 'encephalopathy' },
r => { r.base(1.8); r.ecg(84, 0); const b = [[1, 2.4], [6.5, 1.7], [12, 2.8], [18.5, 2], [24, 2.6]]; b.forEach(q => { const e = win(q[0], q[0] + q[1], .15); r.poly(r.all(1), 85, 1.2, 5, e); r.add(r.topo(0, .3, .7), 40, r.band(13, 6), e); r.hit(r.topo(0, .3, .6), 140, q[0] + .3, W.sw(.08, .3, .7), 1); }); r.mark(6.4, 8.3, CEN, 'Burst').mark(8.6, 11.8, CEN, 'Suppression'); });
P('eci', 'Electrocerebral inactivity', 'crit', { aka: 'Electrocerebral silence', state: 'Coma', age: 'Any', freq: 'No cerebral activity over 2 µV', tags: 'flat general', mont: 'trans', sens: 2,
  look: 'At 2 µV/mm only heartbeat and noise remain. (Sensitivity is preset high: raise it to 7 and the page is blank.)',
  how: 'Technical standard: at least 8 scalp electrodes over 10 cm apart, impedances 100 Ω to 10 kΩ, sensitivity 2 µV/mm, 30 minutes, low filter at or below 1 Hz, high filter at or above 30 Hz, test every electrode, stimulate the patient.',
  sig: 'Supports, but does not by itself establish, death by neurological criteria. Exclude hypothermia, sedatives and shock. National rules differ.',
  mim: [['lowvolt', 'Cerebral rhythms visible at high gain.']], src: [['atlas', 307], ['nieder', 453]], ch: 'encephalopathy' },
r => { E.EL.forEach(e => { const v = r.V[e]; for (let i = 0; i < r.n; i++) v[i] = r.R.n() * .55; }); r.ecg(92, 7); r.mark(2, 6, ['T3', 'T4'], 'ECG only'); });
P('alphacoma', 'Alpha coma', 'crit', { state: 'Coma', age: 'Adults', freq: '8 to 13 Hz', tags: 'rhythmic general frontal', mont: 'long',
  look: 'Monotonous alpha-frequency activity spread over the whole head, often frontal.',
  how: 'Stimulate: true alpha blocks, alpha coma usually does not. Then look at the patient.',
  sig: 'After cardiac arrest usually a poor sign; with sedative intoxication the outlook can be good. If posterior and reactive in an "unresponsive" patient, consider locked-in syndrome.',
  mim: [['alpha', 'Posterior and reactive in an awake person.'], ['spindlecoma', 'Comes in spindles like N2.']], src: [['nieder', 453], ['ebersole', 228]], ch: 'encephalopathy' },
r => { r.base(3); r.ecg(90, 0); r.add(r.topo(0, .4, .75), 36, r.band(9.2, .6)); r.add(r.all(.6), 14, r.band(9.6, .8)); r.mark(2, 8, ['F3', 'Fz', 'F4'], 'Frontal, unvarying alpha'); });
P('spindlecoma', 'Spindle coma', 'crit', { state: 'Coma', age: 'Any', freq: '11 to 14 Hz bursts', tags: 'rhythmic fast central midline', mont: 'long',
  look: 'What looks like normal stage N2 sleep in someone who cannot be woken.',
  how: 'Vigorous stimulation fails to produce waking patterns.',
  sig: 'Brainstem lesion below the thalamus with preserved hemispheres, commonly trauma or intoxication. Prognosis is relatively favourable, more so if reactive.',
  mim: [['spindle', 'Patient wakes normally.']], src: [['nieder', 453]], ch: 'encephalopathy' },
r => { r.n2(1.1); [1, 3, 4.8, 7, 9].forEach(t => r.spindle(t, 1.6, 46, 12.5)); r.hit(r.topo(0, .2, .45), 110, 6, W.kc, 1.4); r.mark(2.2, 5.6, CEN, 'Spindles in coma'); });
P('edb', 'Extreme delta brush', 'crit', { state: 'Encephalopathy, often with abnormal movements', age: 'Young adults, women more often', freq: '1 to 3 Hz delta with 20 to 30 Hz bursts', tags: 'slow fast general frontal rhythmic', mont: 'long',
  look: 'Each rhythmic delta wave carries a burst of beta.',
  how: 'Named for its likeness to the delta brushes of premature babies.',
  sig: 'Described in anti-NMDA-receptor encephalitis: suggestive, not proof. Look for an ovarian teratoma. Not covered in detail by the books here; added from the later literature.',
  mim: [['brushes', 'Premature newborn.'], ['beta', 'Not locked to delta.']], src: [['nieder', 349]], ch: 'icu' },
r => { r.slow(12, 2, 5); const w = r.topo(0, .35, .6), b = r.band(24, 3); r.add(w, 75, t => Math.sin(TAU * 1.8 * t)); r.add(w, 34, b, t => Math.max(0, Math.sin(TAU * 1.8 * t - .5)) ** 2); r.mark(2, 7, FR, 'Beta riding on delta'); });

/* ===== Neonatal ===== */
P('tracedis', 'Tracé discontinu', 'neo', { state: 'All states in very preterm babies', age: 'Under about 30 weeks conceptional age', freq: 'Bursts with long gaps', tags: 'burst flat general', mont: 'long', dur: 30, tb: 20,
  look: 'High-voltage mixed bursts separated by near-flat intervals (under about 30 µV).',
  how: 'Compare the longest gap with the norm for age: gaps shrink each week. In healthy 24 to 26 week infants they should not exceed about 60 s.',
  sig: 'Normal at this age. The same page in an adult would be burst suppression, which is why conceptional age must be on every neonatal report.',
  mim: [['burstsup', 'Same look, wrong age, and unreactive.']], src: [['nieder', 173], ['nieder', 174]], ch: 'development' },
r => { r.base(3); r.ecg(150, 0); [[1.5, 3], [10, 2.6], [17, 3.4], [26, 2.5]].forEach(q => { const e = win(q[0], q[0] + q[1], .3), e2 = win(q[0] + .5, q[0] + q[1] + .5, .3); r.poly(r.topo(-.4, 0, .6), 120, .5, 1.6, e); r.poly(r.topo(.4, 0, .6), 120, .5, 1.6, e2); r.add(r.topo(-.4, -.1, .4), 24, r.band(18, 5), e); r.add(r.topo(.4, -.1, .4), 24, r.band(18, 5), e2); }); r.mark(4.6, 9.8, CEN, 'Interburst interval').mark(10, 12.8, CEN, 'Burst'); });
P('brushes', 'Delta brushes', 'neo', { aka: 'Beta-delta complexes, ripples of prematurity', state: 'REM early, NREM after about 33 weeks', age: 'About 26 to 38 weeks', freq: '0.3 to 1.5 Hz with 8 to 22 Hz on top', tags: 'slow fast central occipital temporal', mont: 'long',
  look: 'A slow wave of 50 to 250 µV with a burst of fast activity riding on it. Central first, later occipital and temporal.',
  how: 'Their number, position and state preference help date the brain.',
  sig: 'The main landmark of prematurity. Gone from wakefulness by 36 to 37 weeks and rare at term.',
  mim: [['edb', 'Adult encephalitis.']], src: [['nieder', 175], ['nieder', 176]], ch: 'development' },
r => { r.base(6); r.ecg(145, 0); r.poly(r.all(1), 14, .5, 2); [[1.6, 'O1'], [3.6, 'C4'], [5.6, 'T5'], [7.8, 'O2']].forEach(q => { const w = r.at(q[1], .28), b = r.band(18, 3); r.hit(w, 150, q[0], u => -G(u, 0, .3) + .3 * G(u, .7, .25), 1.6); r.add(w, 42, b, t => G(t, q[0], .32)); r.mark(q[0] - .6, q[0] + .6, [q[1]], 'Brush'); }); });
P('tracealt', 'Tracé alternant', 'neo', { state: 'Quiet (NREM) sleep', age: 'About 36 to 44 weeks', freq: 'Alternating every 4 to 8 s', tags: 'burst general slow', mont: 'long', dur: 30, tb: 20,
  look: 'Higher-voltage bursts alternate with lower-voltage, but not flat, stretches. Frontal sharp transients (enchoches frontales) may be mixed in.',
  how: 'Between bursts there is still activity. That separates it from tracé discontinu and burst suppression.',
  sig: 'Normal in term newborns; replaced by continuous slow-wave sleep by about 44 weeks.',
  mim: [['burstsup', 'Flat between bursts; does not vary with state.'], ['tracedis', 'Flatter and longer gaps, younger baby.']], src: [['nieder', 178], ['nieder', 176]], ch: 'development' },
r => { r.base(8); r.ecg(135, 0); r.poly(r.all(1), 22, 2, 6); for (let t = 1; t < 29; t += 7) { const e = win(t, t + 3.4, .7); r.poly(r.all(1), 85, .8, 3, e); r.add(r.all(.6), 12, r.band(18, 6), e); } [3, 17.5].forEach(t => r.hit(r.mix(1, r.at('Fp1', .3), 1, r.at('Fp2', .3)), 90, t, u => -G(u, 0, .07) + .8 * G(u, .22, .11), 1)); r.mark(8, 11.4, CEN, 'High-voltage').mark(11.6, 14.8, CEN, 'Lower, not flat').mark(2.8, 3.5, ['Fp1', 'Fp2'], 'Frontal sharp transients'); });
E.pattern = id => L.find(p => p.id === id);
})();
