/* Chapters, parts 3 and 4 */
(function () {
'use strict';
const A = window.EEG.CH, R = String.raw;
const ch = (part, id, t, sum, body, quiz) => A.push({ part, id, t, sum, body, quiz });

ch(2, 'how-to-read', 'How to read an EEG', 'A fixed routine beats a talented glance. Here is one that works.', R`
Experts see the answer in seconds. They still go through a routine, because the mistakes that harm people come from skipping it. The commonest serious error in EEG is **over-reading**: calling a normal variant epileptic. A wrong "epilepsy" label can cost someone their driving licence, their job and years of unnecessary drugs.

## Before you look

Age, state, drugs, last seizure, skull defects, and the question being asked. The same page can be normal at 3 and alarming at 30.

## Eight steps

1. **Technical quality.** Calibration, sensitivity, filters, montage. Is it 7 µV/mm? Is anyone's electrode misbehaving?
2. **State.** Awake, drowsy, asleep, comatose. Everything else depends on it.
3. **Posterior rhythm.** Frequency (count waves in one second at best alertness), amplitude, symmetry, and reactivity to eye opening.
4. **Organisation.** Is there a front-to-back gradient: faster and smaller in front, slower and larger behind?
5. **Symmetry.** Compare each side at the same place. A persistent amplitude difference over 50%, or frequency difference over 1 Hz, matters.
6. **Slowing.** Focal or diffuse? Intermittent or continuous? Rhythmic or irregular?
7. **Transients.** Anything that stands out. Then ask: artifact, normal, variant, or epileptiform?
8. **Activation.** Hyperventilation, light, sleep.

## Is this sharp thing epileptiform?

No single feature decides. Count how many hold:

| Feature | Supports epileptiform |
|---|---|
| Pointed peak, asymmetric (steeper rise than fall, or the reverse) | ✓ |
| Duration differs from the background waves, shorter or longer | ✓ |
| Followed by a slow wave | ✓ |
| Disrupts the background | ✓ |
| Two or three phases | ✓ |
| A field that makes physiological sense | ✓ |

If only the first two hold, be sceptical. When unsure, say "sharp transients of uncertain significance", not "epileptiform".

<x-new>These six are the operational criteria of the International Federation of Clinical Neurophysiology's glossary. Later studies found that requiring at least four of the six gave a good balance of sensitivity and specificity.</x-new>

## Writing the report

1. **Description** in neutral words another reader could redraw the EEG from.
2. **Classification**: normal, or abnormal and in what way.
3. **Clinical interpretation** in plain language: what it means for this patient and this question. "Does not exclude epilepsy" belongs here when true.

## How good is a normal EEG at ruling out epilepsy?

Poor. A single routine recording catches interictal epileptiform discharges in roughly half of adults with epilepsy; repeats and sleep raise that to 80% or more. Conversely a small fraction of healthy people, about 0.5% of adults and 2 to 4% of children, have them without ever having a seizure. So the EEG supports a diagnosis made from the history; it seldom makes one alone.

<x-key>**When in doubt, call it normal.** A missed discharge can be found next time. A wrong diagnosis is hard to remove.</x-key>

Now test yourself in [Practice](#/practice): pages without labels, with distractors chosen from the real look-alikes.
`, [
['Which mistake is considered the commonest harmful one?', ['Missing small beta', 'Over-reading normal variants as epileptic', 'Using the wrong paper speed', 'Not using average reference'], 1, 'The consequences include unneeded drugs and social restrictions, and the label tends to stick.'],
['The posterior rhythm should be measured', ['During drowsiness', 'At the best alertness, eyes closed', 'During hyperventilation', 'In REM'], 1, 'Drowsiness slows it; measure at full alertness.'],
['An adult with two convincing seizures has a normal routine EEG. You should', ['Exclude epilepsy', 'Consider sleep-deprived or longer recording; epilepsy is still possible', 'Repeat with a different brand of machine', 'Diagnose psychogenic seizures'], 1, 'One routine EEG misses about half of patients with epilepsy.']]);

ch(2, 'normal-waking', 'The normal waking EEG', 'Alpha at the back, beta in front, mu in the middle, and a handful of sharp-looking friends.', R`
## The posterior dominant rhythm

With eyes closed and mind at rest, a rhythm of 8 to 13 Hz appears over the back of the head. It fades when the eyes open or attention rises. Most adults lie between 9 and 11 Hz and stay within half a hertz for decades {ebersole 107}.

- **Amplitude** 20 to 60 µV; the right side is often larger. Up to 50% difference is normal, a little more if the right is larger.
- **Reactivity** matters more than amplitude. A side that fails to block on eye opening is abnormal ([[Bancaud phenomenon]]).
- **Under 8 Hz** in an alert adult is abnormal at any age.
- Around 10% of adults have little visible alpha. A flat but reactive record with some beta is a normal low-voltage EEG.

@eeg(alpha)

## Mu

A 7 to 11 Hz arch-shaped rhythm at C3 and C4. It ignores the eyes and blocks when the opposite hand moves, or when movement is merely imagined. Often one-sided at any given moment. It is the resting rhythm of the sensorimotor cortex, and the control signal of many brain-computer interfaces.

@eeg(mu)

## Beta

13 to 30 Hz, under 20 µV, mostly frontal. Benzodiazepines and barbiturates raise it. **Loss** of beta on one side is often the more important finding: it points to cortical injury, or to fluid between cortex and electrode.

## Lambda and other visitors

Lambda waves are sharp, positive, occipital and occur as the eyes scan a picture. Cover the page with a blank sheet and they vanish. Small amounts of theta are normal in young adults, chiefly frontocentral. Focal temporal theta in brief runs, more on the left, is accepted in older adults if infrequent.

@eeg(lambda)

## Activation

- **Hyperventilation**, 3 minutes: falling CO₂ constricts vessels and slows the EEG, dramatically in children. Provokes absence seizures in most untreated children with that syndrome. Avoid in recent stroke, severe lung or heart disease, and sickle cell disease.
- **Flashing light**: normal *driving* follows the flash rate at the back of the head. A generalised spike-wave ([[photoparoxysmal response]]) indicates photosensitivity {nieder 235}.
- **Sleep deprivation and sleep** raise the yield of epileptiform discharges.

@eeg(hv)

@eeg(photic)
`, [
['Which feature separates mu from alpha?', ['Frequency', 'Mu does not block on eye opening but does with hand movement', 'Mu is always larger', 'Mu is only seen in children'], 1, 'Frequencies overlap. Reactivity and central location identify mu.'],
['An alert 80-year-old has a 7 Hz posterior rhythm. This is', ['Normal for age', 'Abnormal, mild slowing', 'Mu', 'Proof of Alzheimer disease'], 1, 'Healthy ageing keeps the rhythm above 8 Hz. The finding is non-specific: drugs, metabolic illness and dementia can all cause it.'],
['Beta is absent over the left hemisphere only. Best interpretation?', ['Normal asymmetry', 'Suggests left cortical dysfunction or a fluid collection', 'Right-sided disease', 'Benzodiazepine effect'], 1, 'Drug-induced beta should be symmetrical. The side lacking fast activity is the abnormal one.']]);

ch(2, 'sleep', 'Sleep', 'Five states, each with its signature, arranged in 90-minute cycles.', R`
Sleep is not the brain switched off. It is an ordered series of states that the EEG separates better than any other method.

| Stage | Main signs | Share of adult night |
|---|---|---|
| W | Alpha with eyes closed, blinks | – |
| N1 | Alpha drops out, slow rolling eyes, vertex waves | 2–5% |
| N2 | Spindles and K complexes | 45–55% |
| N3 | Delta over 75 µV for at least 20% of the page | 13–23% |
| R (REM) | Low mixed activity, saw-tooth waves, rapid eye movements, no chin tone | 20–25% |

Stages are scored in 30-second [[epoch|epochs]]. Rechtschaffen and Kales set the original rules in 1968 with four non-REM stages; the American Academy of Sleep Medicine merged stages 3 and 4 into N3 in 2007 {ebersole 614}.

@lab(night)

## Falling asleep

**Slow rolling eye movements** usually come first. Alpha spreads forward, then breaks up. Theta appears. Then **vertex waves**: sharp, negative, maximal at Cz, up to 200 µV. In children they can look alarmingly spiky. **POSTS** (positive occipital sharp transients of sleep) look like small sails over the occiput.

@eeg(vertex)

@eeg(posts)

## N2

**Sleep spindles** are 11 to 16 Hz bursts lasting at least half a second, maximal centrally. Slower frontal spindles (~12 Hz) and faster central ones (~14 Hz) coexist. A **K complex** is a large negative then positive wave of at least half a second, maximal frontally, spontaneous or triggered by a sound, often with a spindle on top.

@eeg(kcomplex)

## N3 and REM

@eeg(n3)

@eeg(rem)

In REM the brainstem paralyses the muscles; the EEG looks almost awake. Muscle artifact therefore vanishes, which is itself a clue.

## What it does

Slow oscillations, spindles and hippocampal ripples nest inside one another during NREM sleep. When they line up, memories learned that day are better retained. Slow-wave activity also tracks sleep pressure: high after long wakefulness, falling through the night.

## Sleep and epilepsy

NREM sleep, with its synchronised loops, **promotes** epileptiform discharges and spreads them. REM **suppresses** them and shrinks their field, so a focus seen in REM is often closer to the true origin.
`, [
['A sharp wave maximal at Cz, seen only in light sleep, symmetrical. Most likely', ['Midline epilepsy', 'Vertex wave', 'Muscle', 'Lambda'], 1, 'Normal vertex waves can be very sharp, especially in children and at sleep onset.'],
['Which stage tends to suppress epileptiform discharges?', ['N1', 'N2', 'N3', 'REM'], 3, 'Desynchronised cortex and changed thalamic gating restrict spread.'],
['N3 is scored when', ['Any delta is present', 'At least 20% of the epoch has slow waves over 75 µV', 'Spindles exceed five', 'The chin EMG is flat'], 1, 'Measured in frontal derivations, 0.5 to 2 Hz.'],
['REM occurs within 5 minutes of sleep onset in an adult. This suggests', ['Normal sleep', 'Narcolepsy, or REM rebound after deprivation or drug withdrawal', 'Absence epilepsy', 'Coma'], 1, 'Normal REM latency is about 90 minutes.']]);

ch(2, 'development', 'From premature birth to old age', 'The EEG matures on a timetable so reliable that it can date a newborn to within two weeks.', R`
No other clinical test changes its definition of normal so quickly. In premature infants what matters is **postmenstrual age**: weeks since the last menstrual period, not since birth. Being born early does not speed the EEG up.

@lab(growup)

## Four things to judge in a newborn

- **Continuity.** At 26 weeks bursts are separated by long flat gaps ([[tracé discontinu]]). At 30 weeks REM becomes continuous. By 36 to 38 weeks only quiet sleep alternates, and the gaps are no longer flat ([[tracé alternant]]). By 44 to 46 weeks it is gone.
- **Synchrony.** Bursts on both sides at once: surprisingly high before 30 weeks, falls, then rises to nearly complete at term.
- **Landmarks.** Temporal theta bursts (30 to 32 weeks), [[delta brush|delta brushes]] (26 to 38 weeks, peak near 32 to 34), temporal alpha bursts (33 weeks), frontal sharp transients (from 34 to 35 weeks) {nieder 173}.
- **Reactivity.** Appears around 33 to 34 weeks. Its absence at term is a bad sign.

@eeg(brushes)

@eeg(tracealt)

## Neonatal seizures

Often subtle: a stare, cycling legs, a change in heart rate. Most electrical seizures in sick newborns have no visible sign at all, and after drug treatment movements may stop while the EEG seizure continues ([[electroclinical dissociation]]). Seizures must last at least 10 seconds to count, by convention, and are typically focal and slow to spread {nieder 483}.

@eeg(sz_neo)

## Childhood

| Age | Posterior rhythm | Notes |
|---|---|---|
| 3–4 months | 3.5–4.5 Hz | First to block on eye closure |
| 1 year | 5–6 Hz | |
| 3 years | 8 Hz in about 80% | |
| 9 years | 9 Hz in about 65% | |
| 15 years | 10 Hz in about 65% | Theta fades by the twenties |

Spindles appear at 6 to 8 weeks after term and may be out of step between sides until age 2. Drowsiness in toddlers brings long runs of rhythmic theta or delta ([[hypnagogic hypersynchrony]]), one of the most over-read normal patterns in paediatrics.

@eeg(hypnagogic)

@eeg(pswy)

## Old age

Healthy ageing changes little: alpha slows slightly but stays above 8 Hz, sleep becomes lighter, and brief temporal slowing appears. Clear slowing in an older person is disease or drugs, not age.
`, [
['A baby born at 28 weeks is now 6 weeks old. The EEG should look like', ['6 weeks after term', '28 weeks', '34 weeks postmenstrual', 'A term newborn'], 2, '28 + 6 = 34 weeks. Brain maturity tracks postmenstrual age.'],
['Tracé alternant differs from burst suppression because', ['It is faster', 'It appears only in quiet sleep, changes with state and the gaps hold activity', 'It is only frontal', 'It never occurs at term'], 1, 'Burst suppression is invariant, unreactive and its gaps are nearly flat.'],
['A 3-year-old shows bursts of 4 Hz high-voltage waves only while dozing off. This is', ['Absence epilepsy', 'Hypnagogic hypersynchrony, normal', 'Encephalopathy', 'FIRDA'], 1, 'Confined to drowsiness, no spikes locked to the waves, normal background.'],
['In sick newborns, relying on visible movements to diagnose seizures', ['Is adequate', 'Misses most of them', 'Overestimates only', 'Is preferred to EEG'], 1, 'Most neonatal electrographic seizures have no clear clinical sign, and many suspicious movements are not seizures.']]);

ch(2, 'variants', 'Normal variants that look epileptic', 'Seven patterns responsible for more misdiagnosis than any disease.', R`
These patterns are sharp or rhythmic, catch the eye, and mean nothing. Learn each one's three fingerprints: **where, when, and at what frequency**.

| Variant | Where | When | Clue |
|---|---|---|---|
| Small sharp spikes (BETS) | Broad temporal | Light sleep, adults | Under 50 µV, under 50 ms, no slowing |
| Wicket waves | Temporal | Drowsy, over 30 years | Arch-shaped 6–11 Hz runs; single ones mimic spikes |
| 14 and 6 Hz positive bursts | Posterior temporal | Drowsy teenagers | Comb-like, positive |
| 6 Hz phantom spike-wave | Frontal or occipital | Drowsy adults | Tiny spikes, disappears in deeper sleep |
| Rhythmic midtemporal theta (RMTD) | Midtemporal | Drowsiness | Notched, does **not** evolve |
| SREDA | Parietal | Over 50, awake | Looks like a seizure, patient chats normally |
| Midline theta | Cz, Fz | Alert or drowsy | Smooth, arch-shaped |

## Side by side

@eeg(wicket)

@eeg(bets)

@eeg(rmtd)

@eeg(sreda)

## Three rules that save you

- **Variants do not disturb the background.** The EEG before and after is untouched and there is no after-going slow wave (6 Hz phantom spike-wave is the exception).
- **Rhythm without evolution is not a seizure.** Seizures change in frequency, shape and place. RMTD stays the same from beginning to end.
- **Variants fade in deep sleep.** Real epileptic spikes usually increase.

<x-trap>The 6 Hz spike-wave has two forms remembered as **WHAM** (Waking, High amplitude, Anterior, Male), which has some association with seizures, and **FOLD** (Female, Occipital, Low amplitude, Drowsy), which is benign.</x-trap>

## A breach is not a spike

Over a skull defect, fast activity is larger and sharper because the skull's filter is missing. Ordinary mu can look like spikes. Look for the surgical history, and demand a clear slow wave and wider field before calling anything epileptiform.

@eeg(breach)
`, [
['Which observation best excludes a seizure in rhythmic midtemporal theta?', ['It is in the temporal lobe', 'It does not evolve', 'It is under 100 µV', 'It lasts under 5 s'], 1, 'Lack of evolution in frequency, shape and field is the key.'],
['A 45-year-old, drowsy, has isolated sharp temporal waves with no slow wave; elsewhere there are arch-shaped 8 Hz runs of the same shape. These are', ['Temporal spikes', 'Wickets', 'BETS', 'TIRDA'], 1, 'Isolated wickets match the wave shape seen within the runs.'],
['A pattern is monophasic, tiny, brief, only in light sleep, appearing on both temporal sides at different times. Probably', ['BETS', 'LPDs', 'Vertex waves', '14 and 6'], 0, 'Benign epileptiform transients of sleep, also called small sharp spikes.']]);

ch(2, 'epileptiform', 'Epileptiform discharges and epilepsy syndromes', 'A spike is a footprint. Its shape, place and context tell you which animal passed.', R`
## What a spike is

A **spike** lasts 20 to 70 ms, a **sharp wave** 70 to 200 ms. The distinction describes shape only and has no clinical weight. Underneath is the [[paroxysmal depolarising shift]]: thousands of neurons depolarise together by 20 to 40 mV, fire a burst, and are then shut down by a long inhibition. The spike is the shared depolarisation; the slow wave is the inhibition {ebersole 29}.

## Where it is matters

| Site | Linked with epilepsy | Comment |
|---|---|---|
| Anterior temporal | Very high (about 90% or more) | Think mesial temporal sclerosis |
| Frontal | High | Often spreads fast to both sides |
| Midline (Cz) | High | Distinguish from vertex waves |
| Centrotemporal, child | Moderate | Many carriers never have a seizure |
| Occipital, child | Lower | Also seen in early visual loss |
| Generalised | High | Consider genetic generalised epilepsy |

@eeg(tspike)

@eeg(rolandic)

## Focal or generalised?

Focal discharges are confined to one area. Generalised ones appear on both sides at once, usually frontal maximum. In between lies **[[secondary bilateral synchrony]]**: a midline frontal focus that fires both hemispheres within 20 ms. Suspect it if the discharges consistently start on one side, or if there are also independent focal spikes on that side.

@eeg(gsw)

@eeg(ssw)

## Syndromes by age

| Syndrome | Age | EEG | Outlook |
|---|---|---|---|
| Infantile epileptic spasms | 3–12 months | [[Hypsarrhythmia]]; decrement during spasms | Emergency: early treatment improves outcome |
| Dravet | 1st year | Normal at first, later spike-wave | Severe; avoid sodium-channel blockers |
| Lennox–Gastaut | 1–8 years | Slow spike-wave (≤2.5 Hz) + fast activity in sleep | Resistant to treatment |
| Self-limited occipital (Panayiotopoulos) | 3–6 years | Occipital or multifocal spikes | Remits |
| Childhood absence | 4–10 years | 3 Hz spike-wave, provoked by hyperventilation | Usually remits |
| Self-limited centrotemporal (rolandic) | 4–12 years | High spikes, tangential dipole, much more in sleep | Remits by 16 |
| Spike-wave activation in sleep | 4–8 years | Near-continuous spike-wave in NREM | Regression: treat |
| Juvenile myoclonic | 12–18 years | 4–6 Hz polyspike-wave; a third photosensitive | Often lifelong, controllable |
| Mesial temporal | Teens to adult | Anterior temporal spikes, TIRDA | Surgery often cures |

@eeg(hyps)

@eeg(psw)

@eeg(ppr)

<x-new>Names were revised by the International League Against Epilepsy in 2017 and 2022: "benign" became **self-limited**, "idiopathic generalised" is a subgroup of **genetic generalised epilepsies**, and "partial" became **focal**. The books use the older words.</x-new>

<x-key>**Treat the patient, not the spike.** With few exceptions (hypsarrhythmia, spike-wave activation in sleep, absence with constant discharges) you do not treat interictal discharges for their own sake.</x-key>
`, [
['The slow wave after a spike mainly represents', ['Artifact', 'Prolonged inhibition and potassium currents after the burst', 'Action potentials', 'Glial death'], 1, 'After-hyperpolarisation limits the discharge. If it fails, a seizure may follow.'],
['A 7-year-old boy has nocturnal face twitching. The EEG shows high centrotemporal spikes in sleep with frontal positivity. Prognosis?', ['Lifelong epilepsy', 'Excellent, remission by the mid-teens', 'Regression', 'Fatal'], 1, 'Typical self-limited epilepsy with centrotemporal spikes; the tangential dipole is a supportive sign.'],
['Slow spike-wave at 2 Hz, bursts of 10+ Hz fast activity in sleep, tonic seizures: this is', ['Childhood absence', 'Lennox–Gastaut syndrome', 'Rolandic epilepsy', 'Juvenile myoclonic epilepsy'], 1, 'The combination of slow spike-wave and generalised paroxysmal fast activity is characteristic.'],
['Generalised-looking spike-wave always begins at F3 by 15 ms. Consider', ['Genetic generalised epilepsy only', 'Secondary bilateral synchrony from a left frontal focus', 'Artifact', 'Normal variant'], 1, 'A consistent lead-in or focal spikes on one side points to a focal origin, which changes drug and surgical options.']]);

ch(2, 'seizures', 'Seizures on EEG', 'The word to remember is evolution.', R`
A seizure is a self-sustaining, spreading, synchronous discharge. On EEG that means a pattern that **appears suddenly, evolves in frequency, shape and place, and stops**, usually followed by slowing or suppression.

@eeg(sz_temp)

## By origin

| Onset | Typical scalp pattern | Pitfall |
|---|---|---|
| Mesial temporal | Rhythmic 5–9 Hz temporal theta within 30 s of onset | Often starts after the first symptoms |
| Lateral temporal | Irregular 2–5 Hz, less localised | |
| Frontal | Low-voltage fast, or nothing, or buried in muscle | Often mistaken for psychogenic events |
| Parietal and occipital | May first appear temporal or frontal | False localisation by spread |
| Absence | 3 Hz spike-wave, sudden start and stop | No postictal slowing |
| Tonic | Diffuse decrement or fast 10–25 Hz | |
| Generalised tonic-clonic | Fast rhythm, then muscle, then bursts spacing out, then flat | |

Focal aware seizures (auras) show nothing on scalp EEG in most cases because the active area is too small.

@eeg(sz_gtc)

@eeg(sz_decr)

## How a seizure begins, spreads and stops

Around the focus, cells recruit neighbours faster than inhibition can contain them. Extracellular potassium builds up, inhibition collapses or even becomes excitatory as chloride accumulates, and the discharge spreads along normal pathways. It stops through several brakes: depolarisation block, acidosis, adenosine release. Spatial synchrony is often **lower** at onset and highest just before the end.

@lab(jansen)

## Status epilepticus

Convulsive status: 5 minutes of continuous seizure or repeated seizures without recovery. After convulsions stop, about half of patients still have electrical seizure activity and 14% are in **nonconvulsive status** {ebersole 591} {nieder 591}. Eyes closed and still is not the same as better: if someone does not wake within 20 to 30 minutes, record an EEG.

<x-new>**Salzburg criteria** (2013, tested later) for nonconvulsive status: epileptiform discharges over 2.5 Hz; or slower discharges or rhythmic slowing over 0.5 Hz *plus* one of: clear evolution, subtle clinical signs, or both clinical and EEG improvement after a rapid-acting drug. The ACNS 2021 standard defines an electrographic seizure as discharges averaging over 2.5 Hz for at least 10 s, or any pattern with definite evolution for at least 10 s.</x-new>

## Seizures that are not epileptic

Psychogenic non-epileptic (functional) seizures: eyes shut, waxing and waning, long, with a normal awake alpha rhythm visible between movements. Fainting: slowing, then flattening, then slowing again as blood flow stops and returns. Both need video with the EEG {nieder 677}.

@eeg(chew)

## Can seizures be predicted?

Decades of nonlinear analysis promised warnings minutes to hours ahead. Early results failed when tested on long, unselected recordings; one careful study found a pre-seizure fall in dimension in only 1 of 88 seizures {nieder 667}. What does seem robust is **forecasting risk**: many patients have daily and multi-day cycles of seizure likelihood.
`, [
['The best single criterion for an EEG seizure is', ['High amplitude', 'Evolution in frequency, shape or location', 'Sharp waves', 'Patient movement'], 1, 'Static rhythms are usually variants, artifact or non-seizure periodic patterns.'],
['A patient smacks lips, unresponsive; the first scalp change appears 12 s later over the right temporal area. This means', ['The seizure is psychogenic', 'The onset was deep or small and only later reached recordable cortex', 'EEG is broken', 'Occipital onset is proven'], 1, 'Mesial temporal seizures often become visible on the scalp late.'],
['30 minutes after a convulsion treated with lorazepam the patient is unresponsive. Next step?', ['Wait until morning', 'EEG, urgently', 'Discharge', 'Lumbar puncture only'], 1, 'Nonconvulsive status follows convulsive status in about 1 in 7.'],
['Which finding favours a syncopal cause of collapse?', ['3 Hz spike-wave', 'Slowing then flattening then slowing, with ECG pause', 'Evolving temporal theta', 'Alpha during the event'], 1, 'The sequence follows the interruption and return of cerebral blood flow.']]);

ch(2, 'encephalopathy', 'Slowing, encephalopathy and coma', 'Non-specific does not mean useless. The EEG measures depth, direction and treatability.', R`
## Slowing, decoded

| Pattern | Suggests |
|---|---|
| Continuous focal irregular (polymorphic) delta | Structural lesion involving white matter beneath |
| Intermittent focal slowing | Milder local dysfunction, or postictal |
| Diffuse theta and delta | Encephalopathy: metabolic, toxic, infectious, degenerative |
| FIRDA / generalised rhythmic delta, frontal | Encephalopathy, raised pressure, deep lesions; non-specific |
| OIRDA, occipital rhythmic delta | Children with absence epilepsy |
| TIRDA, temporal rhythmic delta | Temporal lobe epilepsy, as strong as spikes |

White matter lesions produce delta because cortex is cut off from its inputs. A lesion confined to the cortex may instead reduce voltage. Tumours themselves are electrically silent; the disturbed cortex around them makes the waves {nieder 339}.

@eeg(focaldelta)

@eeg(tirda)

## Grading encephalopathy

Roughly in order: slowing of alpha, theta, delta, triphasic waves or periodic discharges, burst suppression, suppression, silence. Two features matter more than frequency: **reactivity** to voice or pain and **variability** over time. Losing either is a worse sign.

@eeg(diffuse)

@eeg(triphasic)

Triphasic waves were once thought specific to liver failure. They occur in kidney failure, infection, low oxygen and drug toxicity (cefepime, lithium, baclofen), and may lie on a continuum with nonconvulsive seizures {ebersole 237}. A benzodiazepine often abolishes them on EEG either way, so only **clinical** improvement proves epilepsy.

## Diagnoses with a signature

- **Creutzfeldt–Jakob disease**: generalised sharp waves about once a second, in most sporadic cases at some stage, often after the first weeks {nieder 510}.
- **Herpes encephalitis**: temporal lateralised periodic discharges, days 2 to 15.
- **Subacute sclerosing panencephalitis**: giant complexes every 4 to 15 s, locked to jerks.
- **Anti-NMDA receptor encephalitis**: extreme delta brush.
- **Hepatic coma**: triphasic waves.

@eeg(gpd)

@eeg(sspe)

@eeg(edb)

## Coma

@eeg(burstsup)

@eeg(alphacoma)

@eeg(spindlecoma)

After cardiac arrest, a continuous, reactive, normal-voltage EEG by 24 hours predicts a good outcome. Suppression, or burst suppression with *identical* bursts, after 24 hours and without sedation predicts a poor one. Alpha coma from hypoxia is ominous; from drugs, it can recover fully. **Never prognosticate from EEG alone**: combine with examination, SEP, imaging and biomarkers.

## Brain death

EEG silence means no activity over 2 µV with electrodes at least 10 cm apart, sensitivity 2 µV/mm, 30 minutes of recording, with the technique proven intact {ebersole 249}. Hypothermia and sedatives must be excluded first; both can produce a flat, recoverable EEG.

@eeg(eci)

<x-new>Brain death is a clinical diagnosis. The 2023 US consensus guideline no longer recommends EEG as an ancillary test, preferring blood-flow studies; other countries still require or permit it. Follow local law.</x-new>
`, [
['Continuous irregular delta over the left temporal region most suggests', ['A metabolic disorder', 'A structural lesion there', 'Normal ageing', 'Absence epilepsy'], 1, 'Persistent, focal and polymorphic means local disturbance involving white matter.'],
['Triphasic waves vanish after lorazepam but the patient does not wake. This shows', ['Nonconvulsive status, proven', 'Nothing conclusive: the drug suppresses both', 'Liver failure', 'Brain death'], 1, 'Clinical improvement is needed for proof; suppression of the EEG pattern alone is non-specific.'],
['What two features best convey prognosis in encephalopathy?', ['Beta and mu', 'Reactivity and variability', 'Spindles and vertex waves', 'Page speed and gain'], 1, 'A changing, responsive EEG means functioning circuits.'],
['A comatose patient has a flat EEG after a barbiturate overdose. You should', ['Declare death', 'Treat; the EEG can recover completely', 'Stop ventilation', 'Record MEG'], 1, 'Drug intoxication is an absolute confounder.']]);

/* ===================== PART 4 ===================== */
ch(3, 'icu', 'Continuous EEG in intensive care', 'Most seizures in critically ill people are invisible at the bedside.', R`
## Why monitor

Between 8% and 34% of critically ill patients monitored for altered consciousness have seizures, and the large majority of those show no movement. A 20-minute recording misses about half. 24 hours finds nearly 90% in non-comatose patients; comatose patients need 48 hours {ebersole 587}.

**Record if**: unexplained coma, fluctuating consciousness, no recovery after a convulsion, acute brain injury with altered consciousness, therapeutic paralysis with seizure risk, unexplained twitching or eye deviation.

## The language: main term 1 + main term 2

The ACNS vocabulary removes the assumption in older names. First say **where**, then **what**.

| Where | What |
|---|---|
| **G** generalised | **PDs** periodic discharges: repeated at near-regular intervals with a gap |
| **L** lateralised | **RDA** rhythmic delta activity: no gap |
| **BI** bilateral independent | **SW** rhythmic spike-and-wave |
| **UI** unilateral independent, **Mf** multifocal | |

So PLEDs became **LPDs**, GPEDs **GPDs**, FIRDA **GRDA, frontally predominant**. A "plus" is added for superimposed fast activity (+F), rhythmic delta (+R) or sharp waves (+S), each raising seizure risk.

@eeg(lpd)

@eeg(lrda)

@eeg(bipd)

## The ictal–interictal continuum

Between obviously ictal and obviously not lies a grey zone: periodic or rhythmic patterns at 1 to 2.5 Hz. Rough seizure risk rises in this order: GRDA (no more than background), GPDs, LRDA, LPDs, and LPDs with plus features or over 2 Hz. In one series, seizures occurred in 70% with PLEDs, 43% with BIPLEDs and 29% with GPEDs {ebersole 573}.

What to do in the grey zone: look for evolution, try a rapid-acting drug with the patient watched, check perfusion or metabolism if available. Treat step by step. Aggressive sedation has costs of its own.

<x-new>**2HELPS2B** scores seizure risk from the first hour: 1 point each for frequency over 2 Hz, sporadic epileptiform discharges, LPD/LRDA/BIPD, plus features, prior seizure; 2 for brief ictal rhythmic discharges (BIRDs). Zero points means roughly 5% risk within 72 hours, so one hour of screening may be enough.</x-new>

## Reading hours in minutes

@lab(qeeg)

Quantitative trends (spectrograms, asymmetry index, [[aEEG]], burst-suppression ratio) guide the eye to the right minute. They never replace the raw EEG: muscle, ventilators and chest physiotherapy all paint convincing flames.

## Ischaemia

@lab(cbf)

After subarachnoid haemorrhage, the ratio of alpha to delta power falls hours to days before a stroke from vasospasm becomes visible {ebersole 597}.

## Neonates

Two-channel aEEG is used to select babies for cooling after birth asphyxia and to track recovery. Normal band: lower edge above 5 µV, upper above 10. It misses brief, low and frontal or occipital seizures.
`, [
['How long to monitor a comatose patient to find most seizures?', ['20 minutes', '1 hour', '48 hours or so', '7 days always'], 2, 'Non-comatose patients: 24 h. Comatose patients often have the first seizure later.'],
['Old term "PLEDs" is now', ['GRDA', 'LPDs', 'BIRDs', 'LRDA'], 1, 'Lateralised periodic discharges. The word "epileptiform" was dropped to avoid implying cause.'],
['A spectrogram shows a sudden broad-band rise at all frequencies. First thought?', ['Seizure', 'Muscle artifact: check the raw EEG', 'Vasospasm', 'Deep sleep'], 1, 'Muscle is broadband. Seizures usually have a defined, moving frequency.'],
['Which pattern carries the lowest seizure risk?', ['LPDs + fast activity', 'LRDA', 'GRDA at 1 Hz', 'BIPDs'], 2, 'Generalised rhythmic delta does not meaningfully raise risk.']]);

ch(3, 'evoked', 'Evoked potentials', 'Stimulate a nerve, average a few hundred responses, and time the signal station by station.', R`
Evoked potentials test **pathways**. A demyelinated pathway conducts slowly (late response), a destroyed one not at all (small or absent). Structure on MRI may be normal while conduction is not, and the reverse.

@lab(evoked)

@lab(erp)

## The clinical set

| Test | Stimulus | Averages | Obligate waves | Used for |
|---|---|---|---|---|
| Pattern VEP | Checkerboard reversal, 2/s | 100–200 | P100, about 90 to 115 ms | Optic neuritis, unexplained visual loss |
| BAEP | Clicks, 8–70/s | 2000–4000 | I, III, V | Hearing in infants, acoustic neuroma, brainstem monitoring |
| Median SEP | Wrist shock, 3–5/s | 500–1000 | Erb's point, N13, P14, N18, N20 | Cord lesions, prognosis after cardiac arrest |
| Tibial SEP | Ankle shock | 1000–2000 | Lumbar potential, N34, P37 | Cord disease, spinal surgery |

Sources: P100 {ebersole 467}, BAEP {ebersole 477}, SEP {ebersole 491}.

## Reading rules

- Compare **interpeak intervals**, not absolute latencies: they cancel out height, hearing loss and slow peripheral nerves.
- Compare **sides**. An eye-to-eye P100 difference above about 8 to 10 ms is abnormal even if both are within limits.
- **Everything after a lesion** is affected; everything before is normal.
- Latency is robust. Amplitude varies widely and is only judged when it falls by more than half.

## Optic neuritis

The P100 arrives 10 to 40 ms late, with fairly preserved amplitude, and often stays late for life after vision recovers. That evidence of an old attack helped establish the diagnosis of multiple sclerosis for decades.

## After cardiac arrest

Bilaterally absent N20 responses with preserved N13 (24 to 72 hours after rewarming) predict no meaningful recovery with a false-positive rate near zero {nieder 468}. Present N20 does **not** promise recovery. Check that the peripheral and cervical waves are present, or you may be measuring a technical failure.

## Cognitive (long-latency) potentials

These depend on what the person does with the stimulus. See the chapter on ERPs for the family from N1 to P600.
`, [
['Wave I is normal, III and V delayed. The I–III interval is long. The lesion is', ['In the cochlea', 'Between the auditory nerve and the lower pons', 'In the auditory cortex', 'In the midbrain'], 1, 'The delay appears between I (distal nerve) and III (lower pons), typical of a cerebellopontine angle tumour.'],
['Why prefer interpeak to absolute latency?', ['It is easier to print', 'It removes peripheral delays', 'It is larger', 'It needs no electrodes'], 1, 'Temperature, limb length and hearing loss shift all waves equally.'],
['Bilateral absent N20 but normal N13 on day 3 after arrest indicates', ['A good outlook', 'A very poor outlook', 'Neuropathy', 'Nothing'], 1, 'The signal reaches the neck cord but not the cortex. Always combine with other evidence.']]);

ch(3, 'iom', 'Monitoring during surgery', 'An alarm that rings while the damage can still be undone.', R`
The surgeon cannot ask an anaesthetised patient to move their foot. Neurophysiology asks for them. Choose the test by the structure at risk.

| Surgery | At risk | Tests |
|---|---|---|
| Scoliosis, spinal cord tumour | Motor and sensory tracts | MEP + SEP, EMG |
| Pedicle screws | Nerve roots | Free-running and triggered EMG |
| Acoustic neuroma | Hearing and facial nerve | BAEP + facial EMG |
| Carotid endarterectomy | Hemisphere perfusion | EEG ± SEP |
| Aortic arch with cooling | Whole brain | EEG to confirm silence |
| Tumour near motor or language cortex | Eloquent cortex | Phase reversal, direct stimulation |
| Epilepsy surgery | Focus and function | ECoG |

## Alarm criteria

- **SEP**: amplitude down by 50% or latency up by 10%.
- **MEP** (trains of 3 to 9 pulses through scalp electrodes): disappearance, or a large sustained fall. SEP and MEP travel in different tracts with different blood supply. The anterior spinal artery feeds the motor tracts, so **SEP can stay normal in a patient who wakes paraplegic**.
- **BAEP**: wave V delayed by over 0.8 to 1 ms or halved.
- **Carotid EEG**: moderate = fast activity halves and delta over 1 Hz increases; major = all activity down by 75% or slow delta under 1 Hz doubles. Changes in the first minute after clamping suggest a shunt {ebersole 544}.
- **Screw testing**: a response at low current means a breached pedicle wall.

@lab(cbf)

## Before you blame the surgeon

Work through: technical fault, anaesthesia, blood pressure, temperature, position, then surgery. Anaesthetic changes are gradual and affect all limbs; surgical ones are sudden and local.

| Drug | Cortical SEP | MEP | EEG |
|---|---|---|---|
| Volatile gases (isoflurane, sevoflurane) | Strongly reduced | Strongly reduced | Slowing to burst suppression |
| Propofol | Mild reduction | Moderate, dose-dependent | Alpha/spindle-like, then burst suppression |
| Opioids | Little | Little | Slowing |
| Ketamine, etomidate | Enhanced | Preserved | Faster activity |
| Muscle relaxants | Improved (less noise) | **Abolished** | Cleaner |

Hence total intravenous anaesthesia whenever MEPs are used {ebersole 509}.

## Temperature

During deep cooling, periodic discharges appear near 30 °C, burst suppression around 24 °C, silence near 18 °C, with wide variation between patients {ebersole 543}. This is why EEG, not the thermometer, decides when circulation can be stopped.

## Depth of anaesthesia

Propofol produces a distinctive picture: frontal alpha plus slow oscillation. Ketamine gives fast gamma. Dexmedetomidine resembles N2 sleep. A single-number index hides these differences; reading the frontal spectrogram does not.
`, [
['During spinal surgery, SEPs are stable but MEPs vanish in both legs. This means', ['A false alarm by definition', 'Possible anterior cord ischaemia; act now', 'Hearing loss', 'Too little anaesthesia'], 1, 'Motor tracts are supplied by the anterior spinal artery, while SEP travels in the dorsal columns.'],
['All limb responses shrink slowly over 20 minutes after the gas is turned up. Likely cause?', ['Cord transection', 'Anaesthetic effect', 'Screw misplacement', 'Stroke'], 1, 'Gradual, global change follows anaesthesia, temperature or pressure.'],
['Which drug makes MEP monitoring impossible?', ['Propofol', 'Fentanyl', 'A full dose of muscle relaxant', 'Ketamine'], 2, 'MEPs are recorded from muscle.']]);

ch(3, 'intracranial', 'Intracranial EEG', 'Millimetre precision with tunnel vision.', R`
When scalp EEG, video, MRI, PET and MEG disagree or fall short, electrodes go inside the skull. The question must be specific, because the electrodes only see where they are put. **If you did not think of the right place, you will not find it.**

| | Subdural grids and strips | Stereo-EEG (depth electrodes) |
|---|---|---|
| Placement | Craniotomy, on the surface | Small burr holes, through the brain |
| Best for | Convexity; mapping function | Sulci, insula, hippocampus, both hemispheres |
| Weakness | No depth; infection, bleeding | Sparse coverage of the surface |
| Complications | Higher | Lower |

Reported morbidity for depth electrodes is 0 to 7.5%, mostly bleeding and infection {ebersole 416}. Gloor's phrase "tunnel vision" describes the trade-off well {ebersole 415}: a contact sees what is within a few millimetres to a centimetre or so.

## What changes inside the skull

- Amplitudes are 10 or more times larger, and nearly free of muscle.
- Many more spikes. Normal sharp activity is common, so "looks epileptic" is not enough.
- High frequencies are visible: up to 500 Hz with fast sampling.

## Three zones to keep apart

- **Irritative zone**: where interictal spikes come from. Usually too large.
- **Seizure onset zone**: where seizures begin.
- **[[Epileptogenic zone]]**: what must be removed for seizure freedom. It cannot be measured directly. You only know it by the result.

Typical onset patterns: low-voltage fast activity (the best sign), rhythmic spikes under 2 Hz (hippocampal), sharp activity up to 13 Hz, spike-and-wave, delta brush. If the first change comes *after* the first symptom, the electrodes missed the onset.

## Stimulation

A brief current at a contact can disrupt speech, move a finger, or trigger the patient's own aura. Mapping separates tissue that can go from tissue that must stay. Watch for afterdischarges: they can grow into a seizure and make mapping results unreliable {ebersole 450}.

## High-frequency oscillations

Ripples (80–250 Hz) and fast ripples (250–500 Hz) cluster around epileptogenic tissue {nieder 767}. Ripples also occur normally in the hippocampus during memory. Removing tissue with many fast ripples goes with better outcome in groups of patients, but not reliably enough in individuals to guide surgery alone.

@lab(hfo)

<x-new>Stereo-EEG has largely replaced grids in many centres since these books were written. Contacts can also treat: heat lesions through the same electrodes, and implanted devices that detect seizures and stimulate in response.</x-new>
`, [
['A patient\'s first symptom precedes any intracranial EEG change by 5 seconds. Conclude', ['The seizure is psychogenic', 'The electrodes are probably not at the onset', 'Surgery will succeed', 'The clocks differ, ignore it'], 1, 'The true onset must come before or with the first symptom.'],
['Which zone can only be confirmed after surgery?', ['Irritative', 'Seizure onset', 'Epileptogenic', 'Symptomatogenic'], 2, 'It is defined by the outcome of its removal.'],
['A main limitation of intracranial EEG is', ['Low amplitude', 'Sparse sampling', 'Muscle artifact', 'Slow sampling'], 1, 'You learn only about places you chose to implant.']]);

ch(3, 'polysomnography', 'Sleep studies', 'EEG plus everything else the body does at night.', R`
A polysomnogram combines EEG (frontal, central, occipital), eye movements, chin and leg EMG, airflow, breathing effort, oxygen, ECG, position and video {handbook 164}. The EEG tells you *when* the patient is asleep and in which stage; the other channels tell you what goes wrong.

@lab(night)

## Breathing

| Event | Airflow | Effort |
|---|---|---|
| Obstructive apnoea | Absent ≥ 10 s | Continues, often growing |
| Central apnoea | Absent ≥ 10 s | Absent |
| Mixed | Absent | Absent, then returns |
| Hypopnoea | Reduced ≥ 30% with desaturation or arousal | Reduced |

The **apnoea-hypopnoea index** is events per hour of sleep: 5 to 15 mild, 15 to 30 moderate, above 30 severe. Each event ends with an EEG [[arousal]]: 3 or more seconds of faster activity. The patient does not remember them but wakes exhausted.

## Daytime sleepiness

The **multiple sleep latency test** offers four or five naps at 2-hour intervals, starting about 2 hours after waking {handbook 229}. Average time to sleep of 8 minutes or less with REM in at least two naps supports narcolepsy. Prior sleep loss and REM-suppressing drugs invalidate it.

## Abnormal behaviour at night

| | NREM parasomnia | REM behaviour disorder | Sleep-related hypermotor seizure |
|---|---|---|---|
| When | First third, from N3 | Last third, from REM | Any time, from N2, several a night |
| Behaviour | Confused, walking, screaming | Acting out dreams | Brief, violent, **stereotyped** |
| Recall | None or fragments | Vivid dream | Often aware |
| EEG | Mixed slow and awake patterns | REM with preserved muscle tone | Often normal or muscle |
| Meaning | Usually benign | Often precedes Parkinson disease or Lewy body dementia by years | Epilepsy |

Stereotypy is the best clue to a seizure. When epilepsy is a possibility, record a **full** EEG montage.

## Insomnia and movement

Periodic limb movements: at least four in a row, 5 to 90 s apart. Restless legs is a waking symptom and a clinical diagnosis. Insomnia does not usually need a sleep study, though patients may sleep much longer than they feel they do.

<x-new>Automated staging with deep networks now agrees with a human scorer about as well as two humans agree with each other (roughly 80 to 85%). N1 remains the hardest stage for both.</x-new>
`, [
['Airflow stops for 20 s while chest effort increases. This is', ['Central apnoea', 'Obstructive apnoea', 'Hypopnoea', 'Normal REM'], 1, 'The airway is closed; the drive to breathe is intact.'],
['Violent, brief, identical episodes several times each night suggest', ['REM behaviour disorder', 'Frontal lobe seizures', 'Sleepwalking', 'Insomnia'], 1, 'Stereotyped and clustered: sleep-related hypermotor epilepsy, even if scalp EEG is normal.'],
['Muscle tone is preserved during REM and the patient punches the bed. Long-term concern?', ['Epilepsy', 'A synuclein disease such as Parkinson disease', 'Narcolepsy always', 'None'], 1, 'Isolated REM behaviour disorder often precedes these conditions by a decade or more.']]);

ch(3, 'brain-disorders', 'Drugs, dementia, psychiatry and more', 'Where EEG helps, where it hints, and where claims outrun evidence.', R`
## Drugs

| Drug | Typical EEG effect |
|---|---|
| Benzodiazepines, barbiturates | More beta; slowing with high dose; withdrawal may cause spikes and seizures |
| Phenytoin, carbamazepine | Mild slowing of alpha, more theta |
| Valproate, ethosuximide | Suppress generalised spike-wave |
| Clozapine | Slowing and spikes, dose-related; seizures |
| Tricyclic antidepressants, bupropion | Can lower seizure threshold, chiefly in overdose |
| Lithium | Slowing, triphasic waves when toxic, even near therapeutic levels |
| Alcohol | Slowing when intoxicated; photosensitivity and seizures on withdrawal |
| Cannabis | Little; alpha slightly slower and more abundant |

Sources: {nieder 922} {nieder 924}. Beta that is absent on one side while a sedative raises it on the other marks the damaged hemisphere.

## Dementia

Alzheimer disease: theta rises first, beta falls, alpha slows later, delta last {nieder 397}. Early on the EEG may be normal. A clearly abnormal EEG early in the disease should make you think of something else:

- **Lewy body dementia**: posterior rhythm slows below 8 Hz and fluctuates. Accepted as a supportive biomarker.
- **Creutzfeldt–Jakob disease**: periodic sharp waves about 1 per second.
- **Frontotemporal dementia**: often strikingly normal EEG despite severe behaviour change.
- **Delirium**: diffuse slowing. Useful when unsure whether quiet withdrawal is depression (normal EEG) or delirium (slow).
- **Transient epileptic amnesia** and silent temporal seizures: treatable.

## Stroke, tumour, trauma

EEG changes within seconds of ischaemia; CT takes hours. Focal delta marks the region but not the cause. After concussion the routine EEG is usually normal; early slowing resolves in days. A later normal EEG does not disprove injury, and quantitative "signatures" of mild head injury are not accepted for individual diagnosis {nieder 429}.

## Migraine and headache

EEG is not indicated for routine headache. During aura there may be local slowing. The **H-response** (driving at fast flash rates) is statistically commoner in migraine but not diagnostic {nieder 476}.

## Psychiatry

The most replicated **group** findings:

| Condition | Finding | Usable for one person? |
|---|---|---|
| Schizophrenia | Smaller P300 and mismatch negativity, poorer 40 Hz steady-state response, more slow activity {nieder 1141} | No |
| Depression | Short REM latency; frontal alpha asymmetry (replicates poorly) | No |
| ADHD | Higher theta/beta ratio in older studies, much weaker in recent ones | No |
| Autism | Raised rate of epileptiform discharges and epilepsy | Only to look for epilepsy |

The value of EEG in psychiatry is to **exclude** something else: nonconvulsive seizures, autoimmune encephalitis, delirium, drug toxicity.

<x-trap>Commercial "brain maps" comparing one person with a database will flag something in almost everyone: with hundreds of measures, 5% fall outside the range by chance. Drowsiness, medication and muscle produce most of the rest.</x-trap>

## Stimulation

[[TMS|Transcranial magnetic stimulation]] combined with EEG measures how excitable and connected the cortex is {nieder 1147}.

<x-new>How *complex* the EEG response to a magnetic pulse is (the perturbational complexity index) separates conscious from unconscious states even in people who cannot communicate.</x-new>
`, [
['A withdrawn, silent older inpatient: EEG shows diffuse 4 to 5 Hz activity. Most likely?', ['Depression', 'Delirium or another encephalopathy', 'Normal ageing', 'Personality disorder'], 1, 'Primary depression leaves the EEG essentially normal.'],
['Severe behaviour change, age 55, entirely normal EEG. Which dementia fits best?', ['Lewy body', 'Creutzfeldt–Jakob', 'Frontotemporal', 'Delirium'], 2, 'EEG in frontotemporal dementia is often well preserved.'],
['A "brain map" shows 3 of 200 measures beyond 2 standard deviations. This is', ['Proof of disease', 'Less than expected by chance', 'A diagnosis of ADHD', 'Epilepsy'], 1, 'About 5% of 200 is 10 measures expected by chance alone.']]);
})();
