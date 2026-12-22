/* Chapters, parts 1 and 2. Light markup: see render() in app.js. {book page} opens the PDF at that page. */
(function () {
'use strict';
const A = window.EEG.CH = [], R = String.raw;
window.EEG.PARTS = [['Foundations', 'Where the signal comes from and why it looks the way it does'], ['Recording', 'From skin to screen without fooling yourself'], ['Reading EEG', 'Normal, normal-but-odd, and abnormal'], ['Clinical applications', 'Where EEG changes what happens to a patient'], ['Signal analysis', 'Turning voltage into numbers you can trust'], ['Inference and engineering', 'Sources, classifiers, interfaces and models']];
const ch = (part, id, t, sum, body, quiz) => A.push({ part, id, t, sum, body, quiz });

ch(0, 'what-is-eeg', 'What EEG is, and what it can tell you', 'A voltmeter on the scalp, reading the synchronised synaptic activity of the cortex in real time.', R`
Put two electrodes on a scalp, amplify the difference between them about ten thousand times, and you get a line that never stops moving. That line is the electroencephalogram. It is a few tens of microvolts tall, a thousand times smaller than the electrical signal of the heart measured at the chest, and it changes within milliseconds as the brain does.

One scalp electrode does not listen to one neuron or even one column. It averages synaptic activity over tissue holding roughly 100 million to 1 billion neurons {nunez 18}. That is the whole character of the method: superb in time, coarse in space, and direct. Nothing metabolic stands between the neurons and the measurement.

## A short history

- **1875**: Richard Caton in Liverpool reports electrical currents from the exposed brains of rabbits and monkeys {ilmo 23}.
- **1924 to 1929**: Hans Berger, a psychiatrist in Jena looking for the physical basis of "psychic energy", records the first human EEG and publishes in 1929. He names the alpha and beta rhythms. Few believe him until Adrian and Matthews repeat the work in 1934 {nieder 19}.
- **1935**: the 3 per second spike-and-wave of absence seizures is described. EEG becomes a clinical test.
- **1953**: REM sleep is discovered, by watching EEG and eye movements overnight {ebersole 614}.
- **1960s**: computer averaging reveals evoked potentials of a few microvolts. P300 and the contingent negative variation follow.
- **1968**: David Cohen records the brain's magnetic field; magnetoencephalography is born {ilmo 26}.
- **1990s onward**: digital recording, source imaging, continuous ICU monitoring, brain-computer interfaces.

## Compared with other methods

| Method | Measures | Time resolution | Spatial resolution | Main limit |
|---|---|---|---|---|
| EEG | Potential from synaptic currents | ~1 ms | Centimetres | Skull blurs; deep sources faint |
| MEG | Magnetic field of the same currents | ~1 ms | Better for sulcal sources | Blind to radial sources; cost |
| Intracranial EEG | Local field | ~1 ms | Millimetres | Surgery; sparse coverage |
| fMRI | Blood oxygenation | Seconds | Millimetres | Indirect and slow |
| PET | Tracer uptake | Tens of seconds and up | Several mm | Radiation; very slow |

## Three questions EEG answers well

- **When?** The order of events in perception, decision and movement.
- **What state?** Awake, drowsy, REM, anaesthetised, comatose, seizing. A naive observer can learn to tell several of these from the raw trace.
- **Is it epileptic?** Nothing else shows epileptic activity as it happens.

And one it answers badly on its own: **exactly where?** Any scalp pattern can be produced by infinitely many arrangements of sources. Chapter "The inverse problem" shows how far assumptions can take you.

<x-key>**The equation behind the whole site.** $\mathbf{Y}=\mathbf{A}\mathbf{X}+\boldsymbol\eta$: what you record (Y) is the brain's sources (X), mixed by the physics of the head (A), plus noise. Part 1 explains X and A. Part 2 keeps η small. Part 5 describes Y. Part 6 tries to get X back.</x-key>

@eeg(alpha)
`, [
['Roughly how many neurons contribute to what one scalp electrode sees?', ['About 1,000', 'About 1 million', '100 million to 1 billion', 'All of them equally'], 2, 'Current spreading through the head averages over a large volume. It is why EEG is a measure of populations, not cells.'],
['Which question is scalp EEG weakest at?', ['When did something happen?', 'Exactly where did it happen?', 'Is the person asleep?', 'Is a seizure happening now?'], 1, 'Infinitely many source arrangements can give the same scalp map. Timing and state are its strengths.'],
['Why was Berger\'s 1929 report doubted?', ['He refused to publish data', 'Such regular rhythms from a whole brain seemed implausible and could be artifact', 'He used animals only', 'He claimed to read thoughts'], 1, 'Smooth 10 Hz waves did not fit the picture of spiking neurons. Adrian and Matthews\' replication in 1934 settled it.']]);

ch(0, 'neurons', 'From neurons to scalp voltage', 'Why the scalp sees slow synaptic currents in pyramidal cells, and almost never sees action potentials.', R`
## One synapse makes a tiny battery

When glutamate opens channels on a dendrite, positive ions flow in. Seen from outside, current disappears there: a **[[sink]]**. Current must return, so it leaves passively elsewhere along the cell: a **[[source]]**. Sink and source separated by a fraction of a millimetre form a **[[current dipole]]**. Inside the cell the intended current (the *primary* current) runs one way; outside, the *return* or volume current spreads through the whole head and creates the potentials EEG measures {ebersole 44}.

$$\mathbf Q = I\,d\,\mathbf e$$

A single postsynaptic potential gives a dipole of around $20\ \text{fA·m}$. A detectable response needs about $10\ \text{nA·m}$, so on the order of a million synapses have to act together.

## Three conditions for being seen

- **Geometry.** Pyramidal cells stand side by side with their long apical dendrites pointing at the surface, so their dipoles add. This is an [[open field]]. Stellate cells and many deep nuclei are roughly spherical; their currents cancel outside (a [[closed field]]).
- **Duration.** Postsynaptic potentials last tens of milliseconds and overlap even when timing is loose. Action potentials last about 1 ms and rarely line up. They are also quadrupolar, so their field dies away faster with distance.
- **Synchrony.** Unsynchronised sources add as $\sqrt N$, synchronised sources as $N$. A small synchronous minority dominates the signal.

@lab(synchrony)

## Polarity does not tell you excitation or inhibition

Excitation near the surface makes the surface negative. Excitation deep in the cortex makes it positive. Inhibition reverses both. So a surface-negative wave could be superficial excitation or deep inhibition {ebersole 45}. In practice, epileptic spikes are surface-negative because the synchronous depolarisation reaches the superficial dendrites.

| Input | Site | Surface polarity |
|---|---|---|
| Excitatory | Superficial layers | Negative |
| Excitatory | Deep layers | Positive |
| Inhibitory | Near the cell body (deep) | Negative |
| Inhibitory | Superficial | Positive |

## How much cortex?

Simultaneous scalp and intracranial recordings show that many cortical spikes never reach the scalp. Synchronous activity over about 10 cm² is often barely visible; typical scalp-recorded spikes come from 10 to 20 cm² {ebersole 47} {ebersole 383}. The Atlas quotes a minimum of 6 to 10 cm² for some activity {atlas 13}. A normal scalp EEG therefore never excludes epilepsy.

@lab(patch)

## Beyond simple synapses

Dendrites are not passive cables. Sodium, calcium and NMDA channels amplify inputs. [[gap junction|Gap junctions]] couple inhibitory interneurons directly. Extracellular fields themselves nudge neighbouring cells ([[ephaptic coupling]]). Glia buffer potassium and shape very slow potentials. All of these contribute to the field, but synchronous synaptic current in pyramidal cells remains the main source {ebersole 16} {nieder 35}.

@lab(neuron)
`, [
['Why do action potentials contribute so little to scalp EEG?', ['They are too small inside the cell', 'They are brief, poorly aligned in time and have quickly decaying fields', 'They travel only in white matter', 'The skull blocks sodium'], 1, 'An action potential is about 100 mV inside the cell, but lasting 1 ms it seldom overlaps with its neighbours, and its quadrupolar field falls off faster than a dipole\'s.'],
['A surface-negative wave appears at C3. What can you conclude?', ['Excitation of superficial layers', 'Inhibition of deep layers', 'Either of those, among others', 'A thalamic source'], 2, 'Polarity depends on both the type of synapse and its depth, so it cannot identify either alone.'],
['1% of 10⁸ neurons fire together, the rest at random. Which group dominates?', ['The 99%, by sheer number', 'The synchronous 1%', 'They are equal', 'Neither can be seen'], 1, '10⁶ in step against √(10⁸) = 10⁴ out of step: a hundredfold advantage.'],
['A patient has a normal scalp EEG but clear seizures. The best explanation?', ['Epilepsy is excluded', 'The source may be too small, deep or badly oriented', 'The EEG machine failed', 'Seizures do not involve cortex'], 1, 'Around 10 cm² of synchronous, favourably oriented cortex is needed. Mesial temporal and interhemispheric sources are often missed.']]);

ch(0, 'rhythms', 'Where rhythms come from', 'Loops with delays oscillate. The brain has many, from local gamma circuits to thalamus and cortex talking for the whole night.', R`
Oscillation is what any system does when activity feeds back with a delay. The brain has such loops at every scale, and each scale has a preferred speed.

| Band | Range | Typical meaning | Main mechanism |
|---|---|---|---|
| Infraslow | < 0.5 Hz | Excitability drifts, preparation | Slow cortical and glial potentials; needs DC recording {nieder 759} |
| Delta | 0.5–4 Hz | Deep sleep, lesions, encephalopathy | Up/down states; disconnected cortex |
| Theta | 4–8 Hz | Drowsiness, memory, control | Hippocampal and frontal midline circuits |
| Alpha | 8–13 Hz | Relaxed wakefulness | Thalamocortical and cortico-cortical loops |
| Sigma | 11–16 Hz | N2 sleep | Thalamic reticular nucleus |
| Beta | 13–30 Hz | Motor holding, sedatives | Cortex and basal ganglia |
| Gamma | 30–80 Hz | Local processing | Interneuron-pyramidal loops |
| High gamma, HFO | 80–500 Hz | Local firing; epileptic tissue | Population spikes, fast inhibition {nieder 767} |

Boundaries are conventions, not laws. A 7.5 Hz posterior rhythm that blocks with eye opening is a slow "alpha rhythm", not theta. Function and location matter more than the number.

## The thalamus as pacemaker and gate

Thalamic relay cells have two modes. Depolarised, they fire single spikes and pass information on. Hyperpolarised, a special calcium channel (T-type) recovers and any small input triggers a **burst**. As you fall asleep, brainstem activating systems fall silent, relay cells hyperpolarise, and the inhibitory [[reticular nucleus]] starts a dialogue: it inhibits relay cells, they rebound with a burst, which re-excites the reticular nucleus. That cycle takes about 70 to 100 ms: a **sleep spindle** {nieder 53}.

Hyperpolarise further and spindles give way to delta. Underneath both runs the cortical **slow oscillation** (under 1 Hz): whole networks alternating between a depolarised [[up state]] and a silent [[down state]]. A K complex is one isolated cycle of it.

In absence epilepsy the same loop runs abnormally, at 3 Hz, with cortex as the trigger {nieder 497}.

## Gamma: inhibition keeps the beat

Fast-spiking basket cells wrap around pyramidal cell bodies and inhibit hundreds at once. When the inhibition decays (10 to 25 ms later) all those cells become free to fire together. The decay time of the GABA-A synapse sets the frequency. Lengthen it with a benzodiazepine and the rhythm slows and grows: drug-induced beta.

## Why slow waves are big and fast waves small

Synchronising a large area takes time because signals travel at a few metres per second. Large areas can only agree on slow rhythms. Small areas can agree on fast ones, but small areas make small scalp signals. This is one source of the general **1/f shape** of the EEG spectrum.

@lab(kuramoto)

@lab(jansen)

<x-trap>**Pacemaker thinking.** It is tempting to assign each rhythm to one nucleus. Alpha is seen in both thalamus and cortex and depends on both, plus long cortical fibres. Nunez lists the "pacemaker icon" among the common fallacies of EEG {nunez 108}.</x-trap>
`, [
['What sets the frequency of a sleep spindle?', ['Heart rate', 'The time for reticular inhibition and relay-cell rebound', 'The length of the optic nerve', 'Cortical temperature'], 1, 'Inhibition removes inactivation of T-type calcium channels, the relay cell rebounds with a burst, and re-excites the reticular nucleus: about 70 to 100 ms per cycle.'],
['Why do benzodiazepines increase beta activity?', ['They excite pyramidal cells', 'They prolong GABA-A inhibition, slowing and strengthening the fast loop', 'They dilate vessels', 'They raise body temperature'], 1, 'Longer inhibitory currents slow the interneuron loop from gamma toward beta and recruit more cells.'],
['An adult has a posterior rhythm at 7 Hz that blocks on eye opening. It is best described as', ['Theta activity, normal', 'A slow posterior dominant rhythm, abnormal', 'Mu rhythm', 'Drowsy alpha, always normal'], 1, 'Location and reactivity identify it as the posterior dominant rhythm. Below about 8.5 Hz in an alert adult is abnormal.']]);

ch(0, 'volume-conduction', 'Volume conduction: how the head blurs the brain', 'Current spreads instantly and passively. The skull is the great blurrer, and orientation decides what you see.', R`
## Instant, linear, passive

At EEG frequencies, tissue behaves as a resistor. There are no waves travelling through the head from source to scalp, and no delay: every electrode sees a source at the same instant, only at different strength. This is the [[quasi-static approximation]] {ilmo 40} {nunez 82}. Two consequences you will use constantly:

- **Superposition**: the scalp potential is the plain sum of what each source would give alone.
- **No phase lag from conduction**: if two electrodes show the same rhythm with a real time delay, volume conduction alone did not cause it.

In a conductor with conductivity σ, potential obeys

$$\nabla\cdot(\sigma\nabla V)=\nabla\cdot\mathbf J_p$$

and in an infinite uniform medium a dipole gives $V = \dfrac{Q\cos\theta}{4\pi\sigma r^2}$: it falls with the square of distance and is zero at right angles to the dipole.

## The skull

Brain, scalp and cerebrospinal fluid conduct well. Bone does not. For decades modellers used a brain-to-skull ratio of 80:1. Later measurements on living bone gave far lower values, and ratios of roughly 15 to 40 are now common, varying with age, thickness and region {nunez 170}. The skull acts as a spatial low-pass filter: fine detail is lost, broad patterns survive. A small patch may lose 99% of its amplitude on the way out while a large one keeps half.

An intact skull has holes too: the orbits, the foramen ovale, and any surgical defect, which let current through preferentially ([[breach rhythm]]).

## Radial and tangential

Cortex on the crown of a gyrus produces a **radial** dipole pointing straight out: a single peak above the source. Cortex in the wall of a sulcus produces a **tangential** dipole: a negative peak on one side, a positive peak on the other, and **nothing directly above the source**. Assuming the generator lies under the largest electrode is the most common error in reading EEG {ebersole 47}.

@lab(volume)

Opposite walls of a sulcus cancel when both are active. What remains is the contribution of the crown and floor.

## The temporal lobe, worked through

| Active cortex | What the scalp shows |
|---|---|
| Lateral convexity | Radial: negativity over the same temporal region |
| Base | Vertical: negativity low, positivity at the vertex |
| Tip | Horizontal: negativity frontotemporal, positivity posterior |
| Superior plane | Vertical: negativity at the vertex, positivity low |

These four fields let you guess the generator from the map alone {ebersole 53} {ebersole 363}. The vertex positivity of a basal temporal spike is often missed because no one looks there.

## Head models

- **Concentric spheres** (3 or 4 shells): exact formulas, fast, poor at the temporal base. The labs here use the exact three-shell solution.
- **Boundary element method (BEM)**: realistic surfaces from MRI, each compartment uniform.
- **Finite element method (FEM)**: every small volume has its own, even direction-dependent, conductivity. Most realistic, slowest.

Better geometry helps only if electrode positions and skull conductivity are also well known {nunez 279} {ebersole 365}.

<x-key>**Blur has a silver lining.** Because the skull removes fine spatial detail, a moderate number of electrodes (64 to 128) captures most of what reaches the scalp. More electrodes cannot recover what the skull has removed.</x-key>
`, [
['Two electrodes show the same 10 Hz rhythm exactly in phase. This could be', ['Only true neural coupling', 'Volume conduction from one source, or true zero-lag coupling', 'Only artifact', 'Proof of a thalamic source'], 1, 'Conduction is instantaneous, so a single source appears with zero lag everywhere. True synchrony can do so too, which is why zero-lag similarity is ambiguous.'],
['Where is the EEG maximum for a purely tangential source?', ['Directly above it', 'On either side, one positive and one negative', 'At the reference', 'At the vertex always'], 1, 'Directly above, the potential passes through zero.'],
['What does the skull mainly do to the scalp map?', ['Delays it', 'Changes its frequency', 'Removes fine spatial detail', 'Reverses polarity'], 2, 'It is a spatial low-pass filter. It does not act on temporal frequency at EEG rates.'],
['A spike is negative at F7 to T3 and also slightly positive at the vertex. The positivity suggests', ['Bad electrode at Cz', 'A vertical component: a source in the temporal base', 'A second epileptic focus', 'Normal V wave'], 1, 'Basal temporal cortex faces down, so the positive end of its field emerges at the top of the head.']]);

ch(0, 'global-dynamics', 'Local networks and global waves', 'Alpha may be partly a property of the whole cortex: travelling waves that interfere and resonate.', R`
There are two broad pictures of brain dynamics. In the **local** picture, rhythms come from small networks with their own time constants. In the **global** picture, finite conduction speed along long cortico-cortical fibres makes the whole cortex behave like a resonating medium. Nunez and Srinivasan argue both are needed, with the balance shifting with state {nunez 501}.

## The global model

The cortex has about $10^{10}$ cortico-cortical fibres but only around $10^{8}$ thalamocortical ones. Cortex mostly talks to itself. Signals travel at about 6 to 9 m/s. Smooth one hemisphere out and you get a closed loop about 60 to 80 cm around. Waves going round it interfere, and only wavelengths that fit survive:

$$f_n=\frac{v}{2\pi}\sqrt{\left(\frac{2\pi n}{L}\right)^2-B^2\lambda^2}$$

With $v=7.5$ m/s, $L=80$ cm, $\lambda=0.1$ cm⁻¹ and $B=1.3$ the second mode falls at 10.5 Hz and the third at 23.5 Hz {nunez 516}. The authors themselves warn not to take the exact numbers seriously; the point is that a brain of this size with fibres of this speed *should* resonate in the EEG range.

@lab(standing)

Predictions that can be checked: larger heads should have slower alpha; alpha should speed up as fibres myelinate in childhood; phase should travel across the scalp at plausible speeds. Evidence for each exists, though none is decisive.

## Scale matters

| Scale | Size | Tool |
|---|---|---|
| Microscopic | Single cells | Microelectrodes, patch clamp |
| Mesoscopic | Columns, millimetres | Local field potential, ECoG |
| Macroscopic | Centimetres | Scalp EEG, MEG |

A theory at one scale is not automatically testable at another. Widespread low-frequency coherence at the scalp coexists with intracranial recordings in which electrodes 2 cm apart look unrelated. Both are true.

## Alpha is not one thing

High-resolution recordings show at least two components: a slower, widespread, coherent one, and faster, local ones at occipital and central sites. Mental effort can raise one while lowering the other {nunez 447}. Averaging across "8 to 13 Hz" hides this.

<x-trap>**Travelling waves can be faked.** Two stationary sources with a fixed phase difference, blurred by the skull, look like one wave moving across the scalp. Moving peaks on a map are a reason to ask questions, not evidence of propagation.</x-trap>
`, [
['In the global standing-wave model, what happens to frequencies if the conduction speed falls?', ['They rise', 'They fall in proportion', 'No change', 'They become random'], 1, 'Every mode frequency is proportional to v. Slow, unmyelinated fibres in infancy fit the slow posterior rhythm at that age.'],
['Why average alpha over 8 to 13 Hz with caution?', ['The band is illegal', 'It can mix components that change in opposite directions', 'Alpha does not exist', 'It is only muscle'], 1, 'Local fast alpha and widespread slow alpha can respond differently to the same task.'],
['Roughly how do cortico-cortical and thalamocortical fibre counts compare?', ['Equal', 'Thalamocortical fibres are 100 times more numerous', 'Cortico-cortical fibres are about 100 times more numerous', 'Neither is known'], 2, 'About 10¹⁰ against 10⁸, a main argument for taking cortex-wide dynamics seriously.']]);

ch(0, 'meg', 'MEG: the same currents, seen magnetically', 'Magnetic fields pass through the skull untouched, but only tangential currents show.', R`
Every current makes a magnetic field. The brain's is about 100 femtotesla, roughly a billion times weaker than the Earth's. Measuring it took superconductors.

## What differs from EEG

| | EEG | MEG |
|---|---|---|
| Measures | Potential difference | Magnetic flux |
| Produced mainly by | Volume currents reaching the scalp | Primary (intracellular) currents |
| Skull | Blurs strongly | Nearly transparent |
| Radial sources | Visible | Silent in a sphere |
| Tangential sources | Visible | Visible, best signal |
| Deep sources | Weak | Weaker still |
| Reference | Always needed | None |
| Patient movement | Electrodes move too | Must stay still (helmet systems) |
| Head model | Matters a lot | Simple model usually enough |

In a perfectly spherical conductor a radial dipole produces no field outside at all {ilmo 60}. Real heads are close enough to spheres that sources within about 15° of radial are hard to see. Because cortex is folded, only a small part of it is that close to radial, so MEG misses less than this rule suggests.

The two methods are complementary: adding EEG to MEG improves localisation more than adding the same number of extra MEG channels.

## Sensors

- **SQUID**: a superconducting ring with two weak links, cooled by liquid helium to 4 K. Its voltage depends periodically on the flux through it {ilmo 27}. The cooling needs insulation, so sensors sit about 2 cm from the scalp.
- **Magnetometer or gradiometer coils**: a magnetometer is most sensitive but also hears lifts and trams. A gradiometer subtracts two nearby coils, cancelling distant noise. A planar gradiometer peaks directly above the source.
- **Optically pumped magnetometers (OPM)**: laser light through rubidium vapour, at body-friendly temperature, placed on the scalp. Being closer, they gain signal and can be worn while moving. They need the remaining Earth's field cancelled {ilmo 31}.

All this works in a **shielded room** of high-permeability metal and aluminium. Software removes the rest: [[SSP|signal-space projection]] discards the known patterns of external noise; signal-space separation splits fields arising inside and outside the helmet.

## What it is used for

Localising epileptic spikes before surgery, mapping sensory, motor and language cortex around tumours, and research where timing and location both matter {nieder 883}.

<x-new>OPM systems have moved from laboratory prototypes to commercial whole-head arrays since the books were written, and are in use with children who cannot sit still in a helmet.</x-new>
`, [
['Why is MEG less affected by the skull than EEG?', ['It records faster', 'Bone\'s magnetic permeability equals that of tissue, and volume-current contributions are small', 'It ignores the brain surface', 'SQUIDs sit inside the skull'], 1, 'Magnetic fields are not distorted by poor conductivity in the way potentials are.'],
['A spike is clear on EEG but absent on simultaneous MEG. A likely reason?', ['The spike is artifact', 'The source is mainly radial or deep', 'MEG has poor time resolution', 'The patient moved'], 1, 'Radial sources on gyral crowns are nearly silent to MEG; deep ones fall off faster.'],
['An advantage of optically pumped magnetometers is that they', ['Need no shielding', 'Sit directly on the scalp and allow movement', 'Measure blood flow', 'Are immune to the Earth\'s field'], 1, 'No cryogenics means closer sensors. They do still need shielding and field cancellation.']]);

/* ===================== PART 2 ===================== */
ch(1, 'electrodes', 'Electrodes, amplifiers and safety', 'A good recording is won at the skin. Everything later is damage control.', R`
## The electrode is a chemical device

Metal carries electrons; tissue carries ions. At the junction a chemical reaction converts one to the other and creates a standing voltage of up to hundreds of millivolts, thousands of times the EEG. If it stays constant it can be ignored. If the electrode moves or dries, it changes and you see artifact.

**Silver/silver-chloride** is preferred because the reaction is reversible: ions pass both ways without building up charge, so slow signals are faithful. Plain gold and tin behave more like capacitors and distort slow activity {ebersole 60}.

| Type | Preparation | Use |
|---|---|---|
| Wet cup with paste or collodion | 30 to 60 min | Clinical; collodion for days-long recordings |
| Saline sponge net | 10 min | Research, children; dries within an hour or two |
| Active electrodes | Moderate | Pre-amplifier on the electrode, tolerates high impedance |
| Dry pins | Minutes | Wearables; noisier and movement-prone |
| Subdermal needle or wire | Quick | ICU, theatre |

## Impedance

Clinical standard: under 5 kΩ (guidelines now accept 10 kΩ), and above 100 Ω, because a near-zero value means two electrodes are bridged by gel. Just as important is that electrodes **match**.

An EEG channel is the output of a [[differential amplifier]]: it subtracts input 2 from input 1 and amplifies the rest. Mains hum on the body appears equally at both and should vanish. Two things break this: the amplifier's finite [[CMRR|common-mode rejection]], and mismatched electrode impedances, which turn equal inputs into unequal ones.

@lab(cmrr)

## Ground is not reference

The **ground** connects the patient to the amplifier's common point so that both float together. The **reference** is one of the two inputs being compared. They have different jobs and should be different electrodes.

## Electrical safety

A current of a few microamperes delivered straight into the heart (through a catheter) can stop it; through intact skin it takes tens of milliamperes. Hence the rules: one ground only, isolated amplifiers, regular leakage tests, and never two mains-powered devices each grounding the patient {ebersole 81}.

<x-key>**Fix it at the source.** A 60 Hz artifact in one channel is a bad electrode, not a reason to switch on the notch filter. The filter hides the symptom, and the electrode stays bad for every other frequency too.</x-key>
`, [
['Why is Ag/AgCl preferred for slow potentials?', ['It is the cheapest', 'Its reaction is reversible, so it does not polarise', 'It has zero impedance', 'It blocks mains noise'], 1, 'Polarising metals act like capacitors and filter out slow signals.'],
['Impedance at one electrode reads 50 Ω. What is likely?', ['Excellent contact', 'A salt bridge to a neighbour', 'A broken wire', 'Dry gel'], 1, 'Below about 100 Ω suggests gel connecting two electrodes, which makes their difference zero.'],
['Mains noise in only the two channels sharing T4 means', ['The room needs shielding', 'T4 has a poor contact', 'The patient is anxious', 'The notch filter failed'], 1, 'A mismatched electrode converts common-mode voltage into a differential signal.']]);

ch(1, 'digital-eeg', 'Digital EEG: sampling, resolution, filters', 'Once digitised, some mistakes cannot be undone. Know which.', R`
## Sampling

The sampling rate must exceed twice the highest frequency *present*, not twice the highest frequency *of interest*. Anything faster folds back and masquerades as something slower: [[aliasing]].

$$f_{\text{alias}}=\left|f-k f_s\right|$$

That is why an analogue [[anti-aliasing filter]] sits before the converter, typically with a cutoff at a third of the sampling rate or lower. In practice 256 Hz is a clinical minimum, 500 to 1000 Hz comfortable, and 2000 Hz or more is needed for high-frequency oscillations {nieder 137} {ebersole 60}.

@lab(adc)

## Amplitude resolution

An *n*-bit converter splits its input range into $2^n$ steps. Early 12-bit systems needed careful gain setting. A modern 24-bit converter has such small steps that the noise of the electrode dominates, so gain no longer matters and DC offsets fit in the range.

## Display

| Setting | Usual value | Note |
|---|---|---|
| Sensitivity | 7 µV/mm | **Lower** number means **bigger** waves |
| Page | 10 to 15 s | 30 s for sleep and slow periodic patterns |
| Low filter | 0.5 to 1 Hz | Also given as time constant: $f=1/(2\pi\tau)$, so 1 Hz is 0.16 s |
| High filter | 70 Hz | Do not go below without a reason |
| Notch | Off | Turn on last |

The screen has a sampling problem as well: 10 s at 256 Hz needs 2560 pixels across. A narrower window silently drops points.

## Filters

- **High-pass** ("low-frequency filter") removes slow drift. Too high, and it erases delta, shifts peaks earlier and adds false after-swings.
- **Low-pass** ("high-frequency filter") removes muscle. Too low, and it blunts spikes and turns muscle into fake beta.
- **[[FIR]]** filters can have exactly linear phase: all frequencies are delayed equally, and shape is kept. **[[IIR]]** filters (Butterworth and friends) are short and fast but shift different frequencies by different amounts.
- **Zero-phase** filtering runs forward then backward. No shift, but the output can start *before* the cause. Do not use it for questions about onset.

@lab(filters)

<x-trap>**Filtering a sharp edge creates oscillations.** Narrow band-pass filters ring. A "burst of gamma" right after a stimulus artifact, or a "ripple" on top of a spike, may be the filter talking. See the lab on high-frequency oscillations.</x-trap>

## Records that others can read

Store the raw, unfiltered, referential data. Montages and filters can be applied later; they cannot be removed. Common formats are EDF/EDF+ (clinical and sleep), BrainVision and the BIDS folder standard (research).
`, [
['60 Hz noise is sampled at 100 Hz with no analogue filter. It appears at', ['60 Hz', '40 Hz', '20 Hz', '100 Hz'], 1, '|60 − 100| = 40 Hz. No later digital filter can tell it from real 40 Hz activity.'],
['Changing sensitivity from 7 to 3.5 µV/mm makes the waves', ['Half as tall', 'Twice as tall', 'Unchanged', 'Slower'], 1, 'Each millimetre now represents fewer microvolts.'],
['A low filter of 5 Hz is applied to a spike-and-wave. The main damage is to', ['The spike', 'The slow wave', 'The timing of the page', 'The reference'], 1, 'High-pass filtering removes the slow component and can add a false opposite phase.'],
['Why avoid zero-phase filters when measuring response onset?', ['They are too slow', 'They smear energy backwards in time', 'They change the sampling rate', 'They remove the mean'], 1, 'Running the filter in reverse lets later activity leak into earlier samples.']]);

ch(1, 'montages', 'Electrode positions, polarity and montages', 'The most useful hour you can spend on EEG: learn to work out where a wave is and what sign it has.', R`
## The 10–20 system

Measure from the bridge of the nose ([[nasion]]) to the bump at the back ([[inion]]), and between the points in front of the ears. Place electrodes at 10% and 20% steps. The letters name regions (Fp, F, C, P, O, T), odd numbers are left, even right, z is the midline {atlas 14}. The central electrodes lie over the central sulcus region, roughly.

Newer nomenclature (10–10 system) renames T3/T4 to **T7/T8** and T5/T6 to **P7/P8**. This site uses the older names because most of the books do.

Standard spacing is 4 to 6 cm, and the lowest temporal chain passes over the *upper* part of the temporal lobe. Adding inferior temporal electrodes (F9/F10, T9/T10, P9/P10) is now recommended for epilepsy {ebersole 53}.

## The one rule

<x-key>Each channel shows **input 1 minus input 2**. If the result is **negative, the pen goes up**. That is convention, not physics {ebersole 55}.</x-key>

So an upward deflection means input 1 is more negative than input 2, or, equally, that input 2 is more positive. One channel can never tell you which.

## Bipolar chains and phase reversal

In a chain (Fp1–F7, F7–T3, T3–T5, T5–O1) each electrode is shared. If T3 is the most negative point, F7–T3 swings down and T3–T5 swings up: the two point at each other. This **[[phase reversal]]** marks the electrode of greatest voltage. It says nothing about abnormality; normal vertex waves phase-reverse at Cz.

@lab(montage)

- If the maximum is at the **end of a chain**, there is no reversal. All channels point the same way, tallest at the end.
- If two electrodes are **equally involved**, the channel between them is flat. This is [[cancellation]], easily mistaken for absence.

## Referential montages

| Reference | Strength | Weakness |
|---|---|---|
| Ears or mastoids | Good for widespread and occipital activity | Contaminated by temporal activity and ECG |
| Cz | Good for temporal activity | Very active in sleep |
| Average of all | Shows both poles of a field | Distorted by one huge deflection; needs many electrodes |
| Laplacian (local average) | Sharpens focal activity, reference-free | Discards widespread activity; poor at the edges |
| REST / infinity | Mathematically approximates a neutral point | Depends on a head model |

There is no electrically silent place on the body. Nunez calls the belief in one "the quiet reference myth" {nunez 84}. But the reference changes only the *zero level*, not the shape of the landscape, just as choosing a new sea level does not move mountains {ebersole 57}. Maps, dipole fits and phase reversals are unaffected; power, coherence and waveforms at single electrodes are affected.

## A method for localising anything

1. Find it in a bipolar montage. Is there a phase reversal? Where?
2. Look at the whole field in an average reference. Which electrode is most negative? Most positive?
3. Ask whether it is physiologically possible: does voltage fall smoothly with distance?
4. If there are two poles, suspect a tangential source between them.

@eeg(tspike)
`, [
['In channel F7–T3 the pen goes down. In T3–T5 it goes up. The most negative electrode is', ['F7', 'T3', 'T5', 'Cannot say'], 1, 'F7−T3 positive (down) means T3 is more negative than F7. T3−T5 negative (up) means T3 is more negative than T5.'],
['A discharge involves P3 and O1 equally. Channel P3–O1 shows', ['A large spike', 'Nothing much', 'A phase reversal', 'An inverted spike'], 1, 'Equal voltages subtract to zero. Check with a distant reference before saying "not there".'],
['Changing the reference alters', ['The shape of the scalp field', 'Which cortex is active', 'The zero level and so the look of every trace', 'The location of a dipole fit'], 2, 'Field contours and source models do not depend on the reference; displayed waveforms do.'],
['A left temporal spike appears as a widespread positive wave on the right with an A1 reference. Why?', ['A second focus', 'The A1 electrode is active and contaminates every channel using it', 'The right side is epileptic', 'Average reference error'], 1, 'If the reference itself is negative, all channels referred to it look positive.']]);

ch(1, 'artifacts', 'Artifacts: everything that is not brain', 'You cannot read EEG until you can recognise its impostors.', R`
Every record contains artifact. Nunez lists "artifact-free data" among the fallacies of EEG {nunez 87}. Your job is to recognise it, reduce it at the source, and know when it could be mistaken for disease.

## Four questions that expose most artifacts

1. **Does it have a believable field?** Brain activity fades smoothly with distance. A wave at one electrode only, or at two far-apart electrodes, is suspicious.
2. **Is it locked to something?** Heartbeat, breathing, ventilator, eye movement, 50/60 Hz.
3. **Is its shape too simple or too regular?** Instant rises and perfect sinusoids are electronic.
4. **What was the patient doing?** Video and the technologist's notes settle many arguments.

## From the patient

| Artifact | Look | Proof |
|---|---|---|
| Blink | Down-going at Fp1, Fp2 | Opposite polarity below the eye |
| Lateral gaze | Mirror image at F7 and F8 | Eye channels |
| Muscle | Spiky, 20 to 300 Hz, spares midline | Fades with relaxation and sleep |
| Tongue (glossokinetic) | Diffuse delta; the tip is negative | Ask for "la la la" |
| Heart | Small QRS, best at ears | ECG channel |
| Pulse | Slow wave at one electrode | Follows QRS by ~200 ms |
| Sweat | Drift under 0.5 Hz | Cool the patient |

@eeg(blink)

@eeg(emg)

## From the equipment and room

Electrode pops, mains hum, dripping infusions, ventilators with fluid in the tubing (rhythmic, brain-like delta {ebersole 573}), pagers and phones, beds, cooling blankets. In intensive care these often outnumber genuine signals.

@eeg(pop)

## Removing artifact in software

- **Reject**: discard bad segments. Safest if enough data remain.
- **Regress**: subtract a scaled copy of the eye channel. Simple, but also subtracts brain activity that the eye channel picked up.
- **[[ICA]]**: separate the recording into independent components, delete the artifactual ones, rebuild. Works very well for blinks, well for heartbeat, less well for muscle.
- **Projection (SSP)** and **artifact subspace reconstruction (ASR)**: remove spatial patterns learned from artifact or restore data to match a clean reference segment.

@lab(ica)

<x-trap>**Every correction also removes brain.** Scalp muscle overlaps the entire gamma range. Many reported scalp "gamma" effects have turned out to be tiny contractions of neck, face or eye muscles. Report what you removed and check that your result survives other choices.</x-trap>

<x-key>For high-pass filtering before ICA, use 1 Hz: slow drifts otherwise dominate the decomposition. You can then apply the resulting weights to the less filtered data.</x-key>
`, [
['Rhythmic delta appears only at T5, with one wave 250 ms after each heartbeat. It is', ['TIRDA', 'Pulse artifact', 'Focal lesion', 'Glossokinetic artifact'], 1, 'One electrode and a constant relation to the QRS.'],
['How do you distinguish frontal delta from blinks?', ['Raise the high filter', 'Add an electrode below the eye', 'Use Cz reference', 'Apply the notch'], 1, 'Eye movement gives opposite signs above and below the eye. Brain activity gives the same sign.'],
['Which artifact is hardest for ICA to isolate cleanly?', ['Blinks', 'Muscle', 'Heartbeat', 'Lateral eye movement'], 1, 'Many independent motor units produce many spatial patterns, more than there are components to hold them.'],
['Why do blinks look positive at Fp1 and Fp2?', ['Eyelids are charged', 'The cornea is positive and the eye rolls upward', 'Frontal muscle contracts', 'The retina becomes positive'], 1, 'The corneo-retinal dipole of about 100 mV rotates toward the frontal electrodes (Bell\'s phenomenon).']]);
})();
