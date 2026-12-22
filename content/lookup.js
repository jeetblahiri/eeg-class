/* Glossary, formulas, method chooser, learning paths, book map */
(function () {
'use strict';
const E = window.EEG, R = String.raw;
E.PATHS = [
  { id: 'all', t: 'The whole tour', d: 'Every chapter in order. The best choice if you have a few weeks.', ch: null },
  { id: 'first', t: 'First day with EEG', d: 'Seven chapters that make everything else readable.', ch: ['what-is-eeg', 'neurons', 'volume-conduction', 'montages', 'artifacts', 'normal-waking', 'sleep'] },
  { id: 'clinical', t: 'Read clinical EEG', d: 'For medical trainees and technologists.', ch: ['neurons', 'electrodes', 'digital-eeg', 'montages', 'artifacts', 'how-to-read', 'normal-waking', 'sleep', 'development', 'variants', 'epileptiform', 'seizures', 'encephalopathy', 'icu', 'evoked', 'iom', 'intracranial', 'polysomnography', 'brain-disorders'] },
  { id: 'signal', t: 'Signals and machine learning', d: 'For engineers and data scientists.', ch: ['what-is-eeg', 'volume-conduction', 'digital-eeg', 'montages', 'artifacts', 'maths', 'fourier', 'filtering', 'time-frequency', 'wavelets', 'nonlinear', 'decomposition', 'connectivity', 'statistics', 'machine-learning', 'bci'] },
  { id: 'cog', t: 'Cognitive neuroscience', d: 'From experiment to paper.', ch: ['what-is-eeg', 'neurons', 'rhythms', 'montages', 'artifacts', 'fourier', 'filtering', 'time-frequency', 'erp', 'decomposition', 'connectivity', 'statistics', 'inverse', 'beamformers', 'study-design'] },
  { id: 'physics', t: 'Physics and modelling', d: 'Fields, waves, sources and models.', ch: ['neurons', 'rhythms', 'volume-conduction', 'global-dynamics', 'meg', 'maths', 'connectivity', 'inverse', 'beamformers', 'neural-models'] }
];
E.BOOKS = {
  atlas: { s: 'Atlas', t: 'Atlas of EEG Patterns', a: 'Stern & Engel', d: 'Pattern-by-pattern reference with look-alikes for each. Use it to answer "what is this wave?"', c: 3 },
  ebersole: { s: 'Ebersole', t: 'Current Practice of Clinical Electroencephalography', a: 'Ebersole, Husain & Nordli', d: 'The best single clinical text here. Read chapters 2 and 5 first.', c: 5, ch: [[16, 'Cellular mechanisms'], [43, 'Cortical generators and fields'], [60, 'Engineering principles'], [93, 'Recording'], [105, 'Normal adult EEG'], [140, 'Paediatric EEG'], [228, 'Generalised encephalopathy'], [253, 'Focal abnormalities'], [273, 'Progressive childhood disease'], [298, 'Paediatric epilepsy'], [330, 'Adult epilepsy'], [353, 'Dipole localisation'], [382, 'Subdural EEG'], [408, 'Stereo-EEG'], [457, 'Evoked potentials'], [503, 'Intraoperative monitoring'], [558, 'ICU monitoring'], [614, 'Sleep disorders'], [644, 'Index']] },
  handbook: { s: 'Handbook', t: 'Handbook of EEG Interpretation', a: 'Tatum and colleagues', d: 'Small and picture-led. Good for revision.', c: 6, ch: [[14, 'Normal EEG'], [64, 'Abnormal, not epileptiform'], [84, 'Epileptiform'], [110, 'Seizures'], [134, 'Special patterns and status'], [162, 'Polysomnography'], [236, 'Intraoperative monitoring']] },
  nieder: { s: 'Niedermeyer', t: "Niedermeyer's Electroencephalography", a: 'Schomer & Lopes da Silva (eds)', d: 'The encyclopaedia: 1,300 pages on everything. Consult, do not read through.', c: 1, ch: [[19, 'History'], [35, 'Cellular basis'], [51, 'Rhythms'], [83, 'Dynamics'], [109, 'Biophysics'], [129, 'Analogue recording'], [137, 'Digital EEG'], [161, 'Polarity and montages'], [171, 'Premature and newborn'], [181, 'Infant to adolescent'], [201, 'Normal adult'], [233, 'Activation methods'], [257, 'Artifacts'], [285, 'Variants of uncertain meaning'], [299, 'Degenerative disease'], [317, 'Malformations'], [339, 'Tumours'], [349, 'Inflammatory disease'], [369, 'Vascular disease'], [393, 'Dementia'], [413, 'Metabolic disorders'], [429, 'Trauma'], [453, 'Anoxia, coma, brain death'], [475, 'Migraine'], [483, 'Neonatal seizures'], [497, 'Childhood epilepsy'], [559, 'Adult epilepsy'], [581, 'Convulsive status'], [613, 'Nonconvulsive status'], [663, 'Seizure prediction'], [677, 'Nonepileptic attacks'], [687, 'Special electrodes'], [695, 'Intracranial EEG'], [733, 'Electrocorticography'], [743, 'Long-term monitoring'], [759, 'Infraslow activity'], [767, 'High-frequency oscillations'], [785, 'Intraoperative evoked potentials'], [805, 'Carotid surgery'], [827, 'Polygraphy'], [835, 'Polysomnography'], [883, 'MEG'], [919, 'Drugs and poisoning'], [941, 'ERP methods'], [953, 'ERD and ERS'], [967, 'Visual evoked potentials'], [993, 'Auditory evoked potentials'], [1021, 'Somatosensory evoked potentials'], [1075, 'Paediatric evoked potentials'], [1101, 'Neurocognition'], [1131, 'Psychiatry'], [1147, 'Magnetic stimulation'], [1165, 'EEG analysis'], [1197, 'Mapping and source analysis'], [1221, 'Computer-assisted reading'], [1245, 'Brain-computer interfaces'], [1255, 'Multimodal monitoring'], [1260, 'Index']] },
  nunez: { s: 'Nunez', t: 'Electric Fields of the Brain, 2nd ed.', a: 'Nunez & Srinivasan', d: 'The physics, done properly. Chapter 2, on fallacies, is worth reading twice.', c: 2, ch: [[18, 'Physics-EEG interface'], [71, 'Fallacies in EEG'], [114, 'Fields and currents'], [162, 'Currents in tissue'], [218, 'Sources in simple media'], [259, 'Sources in the head'], [290, 'Recording and reference'], [328, 'High-resolution EEG'], [368, 'Measures of dynamics'], [447, 'Spatial-temporal properties'], [501, 'Neocortical dynamics'], [550, 'Appendices']] },
  ilmo: { s: 'Ilmoniemi', t: 'Brain Signals: Physics and Mathematics of MEG and EEG', a: 'Ilmoniemi & Sarvas', d: 'Compact and mathematical: forward model, minimum norm, beamformers, MUSIC, ICA.', c: 4, ch: [[12, 'Introduction'], [40, 'Genesis of MEG and EEG'], [50, 'Forward problem'], [78, 'Linear algebra and estimation'], [98, 'Interpreting data'], [116, 'Beamformers'], [164, 'MUSIC'], [188, 'ICA'], [208, 'Multitrial and other methods']] },
  sanei: { s: 'Sanei', t: 'EEG Signal Processing', a: 'Sanei & Chambers', d: 'Engineering survey with equations: AR, ICA, chaos, seizures, sleep, BCI.', c: 3, ch: [[25, 'Introduction to EEG'], [59, 'Signal processing fundamentals'], [151, 'Event-related potentials'], [185, 'Seizure analysis'], [221, 'Source localisation'], [243, 'Sleep'], [263, 'Brain-computer interfacing']] },
  siuly: { s: 'Siuly', t: 'EEG Signal Analysis and Classification', a: 'Siuly, Li & Zhang', d: 'Worked classifiers for epilepsy and motor imagery. Treat the near-perfect accuracies with caution.', c: 5, ch: [[15, 'EEG background'], [34, 'EEG in brain disorders and BCI'], [53, 'Data and classification'], [73, 'Random sampling for epilepsy'], [91, 'PCA with optimum allocation'], [106, 'Multiclass methods'], [133, 'Classifier comparison'], [158, 'Cross-correlation, two-stage'], [178, 'Cross-correlation, LS-SVM'], [194, 'Feature sets compared'], [215, 'Kernel ridge and others'], [230, 'Optimum allocation, naive Bayes'], [248, 'Summary']] },
  fugal: { s: 'Fugal', t: 'Conceptual Wavelets in Digital Signal Processing', a: 'D. Lee Fugal', d: 'Wavelets by pictures and small examples. Gentle.', c: 6 },
  cohen: { s: 'Cohen', t: 'MATLAB for Brain and Cognitive Scientists', a: 'Mike X Cohen', d: 'Learn by programming. The clearest account of convolution, wavelets and permutation tests.', c: 4, ch: [[19, 'Introduction and programming'], [165, 'Matrix algebra'], [185, 'Fourier transform'], [211, 'Convolution'], [223, 'Interpolation'], [239, 'Signal detection theory'], [251, 'Permutation statistics'], [267, 'Covariance and correlation'], [283, 'Principal components'], [305, 'Frequency analysis'], [329, 'Time-frequency analysis'], [353, 'Filtering'], [373, 'Fluctuation analysis'], [389, 'Spikes'], [425, 'MRI'], [471, 'Linear model fitting'], [489, 'Nonlinear model fitting'], [505, 'Simulations'], [521, 'Classification']] }
};
/* term | definition | chapter */
E.GLOSS = R`
10–20 system|Standard electrode positions at 10% and 20% of the distances between skull landmarks. Odd left, even right, z midline.|montages
Absence seizure|Brief loss of awareness with generalised 3 Hz spike-and-wave, starting and stopping suddenly.|epileptiform
Action potential|The all-or-nothing 1 ms spike of a neuron. Contributes little to scalp EEG.|neurons
Activation|Procedures that bring out abnormalities: hyperventilation, flashing light, sleep, sleep deprivation.|normal-waking
aEEG|Amplitude-integrated EEG: a heavily compressed trend of amplitude, widely used in newborns.|icu
Aliasing|A frequency above half the sampling rate appearing as a false lower one.|digital-eeg
Alpha rhythm|8 to 13 Hz over the back of the head in relaxed wakefulness, blocked by eye opening.|normal-waking
Analytic signal|A complex version of a signal whose magnitude is the envelope and whose angle is the instantaneous phase.|filtering
Anti-aliasing filter|Analogue low-pass filter applied before sampling.|digital-eeg
Arousal|A shift to faster EEG lasting 3 seconds or more during sleep.|polysomnography
Artifact|Anything in the recording that is not brain activity.|artifacts
Autoregressive model|Predicts each sample from a weighted sum of previous ones; gives a smooth spectrum.|nonlinear
Average reference|The mean of all electrodes used as the reference.|montages
Bancaud phenomenon|Alpha on one side fails to block with eye opening; suggests disease on that side.|normal-waking
Base rate|How common an event is before testing. Decides how many alarms are true.|statistics
Beamformer|Spatial filter that passes one location with gain 1 and minimises everything else.|beamformers
Beta activity|13 to 30 Hz, mostly frontal, increased by sedatives.|normal-waking
Bifurcation|A sudden change in a system's behaviour when a parameter crosses a critical value.|neural-models
Bipolar montage|Each channel is the difference between neighbouring electrodes in a chain.|montages
BIRDs|Brief potentially ictal rhythmic discharges: over 4 Hz, 0.5 to 10 s. Strongly linked to seizures.|icu
Breach rhythm|Higher, sharper activity over a skull defect.|variants
Burst suppression|Bursts of activity alternating with near-flat periods. Deep anaesthesia or severe injury.|encephalopathy
Cancellation|Two equally active electrodes give a flat bipolar channel.|montages
Closed field|A cell arrangement whose currents cancel at a distance.|neurons
CMRR|Common-mode rejection ratio: how well an amplifier ignores what is identical at both inputs. 80 dB means a factor of 10,000.|electrodes
Coherence|Squared correlation between two signals at one frequency. Between 0 and 1. Sensitive to volume conduction.|connectivity
Common spatial patterns|Spatial filters that maximise variance in one class relative to another.|decomposition
Current dipole|Neighbouring source and sink of current. Strength in ampere-metres.|neurons
d′|Distance between signal and noise distributions in units of their spread.|statistics
Deconvolution|Undoing a convolution; used to separate overlapping responses.|erp
Delta activity|Under 4 Hz. Normal in deep sleep, abnormal in alert adults.|encephalopathy
Delta brush|A slow wave with fast activity riding on it. Normal in premature babies; the "extreme" adult form suggests anti-NMDA receptor encephalitis.|development
DFA|Detrended fluctuation analysis: how fluctuations grow with time scale. 0.5 means no memory.|nonlinear
Differential amplifier|Amplifies the difference between two inputs and rejects what they share.|electrodes
Down state|The silent, hyperpolarised phase of the cortical slow oscillation.|rhythms
Dynamic causal modelling|Compares competing models of how regions influence each other.|neural-models
ECoG|Electrocorticography: electrodes on the surface of the brain.|intracranial
Electroclinical dissociation|Electrical seizure without visible signs, or signs without electrical seizure.|development
Ephaptic coupling|Neurons influencing one another through the electric field they share.|neurons
Epileptogenic zone|The tissue that must be removed or disconnected to stop seizures.|intracranial
Epoch|A fixed length of recording. 30 s in sleep scoring; the time around an event in ERP work.|sleep
ERD|Event-related desynchronisation: a fall in band power linked to an event.|erp
ERP|Event-related potential: the average EEG time-locked to an event.|erp
ERS|Event-related synchronisation: a rise in band power linked to an event.|erp
Evolution|Definite change in frequency, shape or location. The hallmark of a seizure.|seizures
Evoked activity|Locked to the stimulus in phase as well as time.|erp
FDR|False discovery rate: expected share of false positives among reported findings.|statistics
FIR|Finite impulse response filter: output depends only on inputs. Can have linear phase.|digital-eeg
FIRDA|Frontal intermittent rhythmic delta activity. Now called frontally predominant GRDA.|encephalopathy
Forward problem|Computing the scalp potential from known sources. Has one answer.|inverse
Gap junction|A direct electrical connection between cells.|neurons
GPDs|Generalised periodic discharges.|icu
Granger causality|X "causes" Y if the past of X improves the prediction of Y.|connectivity
Ground|The electrode connecting the patient to the amplifier's common point. Not the reference.|electrodes
Hann window|A smooth taper that reduces spectral leakage.|fourier
HFO|High-frequency oscillation, 80 to 500 Hz.|intracranial
Hypnagogic hypersynchrony|Bursts of high 3 to 5 Hz waves in drowsy children. Normal.|development
Hypnogram|Graph of sleep stages through the night.|sleep
Hypsarrhythmia|Chaotic very high voltage slowing with multifocal spikes in infantile spasms.|epileptiform
ICA|Independent component analysis: separates mixed signals by making outputs statistically independent.|decomposition
Ictal|During a seizure. Interictal: between seizures. Postictal: after one.|seizures
Ictal–interictal continuum|Patterns between clearly seizure and clearly not.|icu
IIR|Infinite impulse response filter: output feeds back. Efficient, but distorts phase.|digital-eeg
Impedance|Opposition to alternating current at the electrode-skin contact. Aim for low and equal.|electrodes
Induced activity|Locked in time but not phase. Vanishes in averaging.|erp
Inion|The bump at the back of the skull.|montages
Inverse problem|Finding the sources from the scalp potential. No unique answer.|inverse
Inter-rater agreement|How often two readers agree. Usually given as kappa.|how-to-read
ITPC|Inter-trial phase coherence: how similar the phase is over trials, 0 to 1. Also called phase-locking factor.|erp
K complex|Large negative-positive wave of N2 sleep, often triggered by sound.|sleep
Lambda waves|Positive occipital waves while scanning a picture.|normal-waking
Lead field|The scalp pattern produced by a unit source at a given place.|inverse
Leakage|Energy spreading to neighbouring frequencies because the window is finite.|fourier
LORETA|Distributed source estimate that prefers smooth solutions.|inverse
LPDs|Lateralised periodic discharges, formerly PLEDs.|icu
LRDA|Lateralised rhythmic delta activity. Seizure risk similar to LPDs.|icu
Minimum norm|The distributed source solution with least total strength.|inverse
Montage|The list of electrode pairs displayed.|montages
Morlet wavelet|A sine wave in a Gaussian envelope.|time-frequency
Mu rhythm|7 to 11 Hz arch-shaped central rhythm blocked by movement.|normal-waking
Multitaper|Spectral estimate averaged over several orthogonal windows.|fourier
MUSIC|Multiple signal classification: scans for locations whose lead field fits the signal subspace.|beamformers
Nasion|The dip where nose meets forehead.|montages
Neural mass model|Equations for the average activity of neuron populations.|neural-models
Nonconvulsive status|Continuous seizure activity without convulsions.|seizures
Notch filter|Removes a narrow band, such as 50 or 60 Hz.|digital-eeg
Nyquist frequency|Half the sampling rate. The highest frequency that can be represented.|fourier
Open field|Cells aligned so that their currents add at a distance. Pyramidal cells do this.|neurons
Overfitting|A model that has learned the noise in its training data.|machine-learning
P300|Positive wave about 300 ms or later after a rare, relevant event.|erp
Paroxysmal depolarising shift|Large, long depolarisation with a burst of spikes: the cellular event behind an epileptic spike.|epileptiform
PCA|Principal component analysis: uncorrelated axes in order of variance.|decomposition
Periodic|Repeating at near-regular intervals with a gap between waves.|icu
Phase reversal|Adjacent bipolar channels pointing in opposite directions, marking the voltage maximum.|montages
Phase-locking value|How constant a phase difference is over trials.|connectivity
Photic driving|Occipital rhythm following a flashing light. Normal.|normal-waking
Photoparoxysmal response|Generalised spike-wave provoked by flashing light.|normal-waking
Polymorphic delta|Irregular, varying slow waves. Suggests a structural lesion when focal and continuous.|encephalopathy
Positive predictive value|The chance that an alarm is real.|statistics
Posterior dominant rhythm|The main rhythm over the back of the head, eyes closed.|normal-waking
POSTS|Positive occipital sharp transients of sleep. Normal.|sleep
Postmenstrual age|Weeks since the mother's last period. The right clock for a newborn's EEG.|development
Quasi-static approximation|Treating the fields as instantaneous because the frequencies are low.|volume-conduction
Rank|Number of independent rows in a matrix. Average referencing reduces it by one.|maths
Reactivity|Change of the EEG in response to stimulation.|encephalopathy
Reference|The electrode or average that others are compared with.|montages
Regularisation|Stabilising a solution by trusting noisy data less.|maths
REM|Rapid eye movement sleep: wake-like EEG, no muscle tone, vivid dreams.|sleep
Reticular nucleus|Inhibitory shell around the thalamus; pacemaker of spindles.|rhythms
Ripple|Oscillation of 80 to 250 Hz. Fast ripples: 250 to 500 Hz.|intracranial
RMTD|Rhythmic midtemporal theta of drowsiness. A normal variant.|variants
Sample entropy|How unpredictable a signal is.|nonlinear
Secondary bilateral synchrony|A focal discharge that spreads so fast it looks generalised.|epileptiform
Sensitivity|Of an amplifier: µV per mm. Of a test: share of true cases found.|digital-eeg
Sharp wave|A pointed transient of 70 to 200 ms.|epileptiform
Sink|Where current enters cells from outside.|neurons
sLORETA|Minimum norm divided by its own variance. Correct peak for one noiseless source.|inverse
Source|Where current leaves cells to the outside. Also used for any generator.|neurons
Spatial filter|A set of channel weights producing one new signal.|maths
Specificity|Share of true non-cases correctly left alone.|statistics
Spike|A pointed transient of 20 to 70 ms.|epileptiform
Spindle|11 to 16 Hz burst of at least half a second in N2 sleep.|sleep
SREDA|Subclinical rhythmic electrographic discharge of adults. A normal variant.|variants
SSP|Signal-space projection: removes known spatial patterns of noise.|meg
SSVEP|Steady-state visual evoked potential: the brain following a flicker.|bci
Status epilepticus|A seizure of 5 minutes or longer, or repeated without recovery.|seizures
Stereo-EEG|Recording through depth electrodes placed stereotactically.|intracranial
Surface Laplacian|Second spatial derivative of the potential; sharpens local activity.|filtering
Surrogate data|Shuffled data that keep some properties and destroy others, for testing.|nonlinear
Tangential source|A dipole parallel to the scalp, from the wall of a sulcus.|volume-conduction
Theta activity|4 to 8 Hz.|rhythms
Time constant|Another way to give a low filter: f = 1/(2πτ).|digital-eeg
TIRDA|Temporal intermittent rhythmic delta activity. Strongly linked to temporal lobe epilepsy.|encephalopathy
TMS|Transcranial magnetic stimulation: a brief field that induces current in cortex.|brain-disorders
Tracé alternant|Bursts alternating with lower activity in quiet sleep near term. Normal.|development
Tracé discontinu|Bursts separated by flat periods in premature infants. Normal for early age.|development
Triphasic waves|Blunt negative-positive-negative complexes at 1 to 2 Hz, mostly in metabolic encephalopathy.|encephalopathy
Up state|The active, depolarised phase of the cortical slow oscillation.|rhythms
Vanishing moments|How many polynomial orders a wavelet ignores.|wavelets
Vertex wave|Sharp negative wave at Cz in light sleep. Normal.|sleep
Volume conduction|Passive spread of current through the head.|volume-conduction
Welch's method|Average of spectra from overlapping tapered segments.|fourier
Wicket waves|Arch-shaped temporal waves in drowsy adults. Normal.|variants
wPLI|Weighted phase lag index: consistency of the sign of the phase lag, ignoring zero lag.|connectivity
Zero-phase filter|Applied forward and backward so nothing shifts, but effects smear before their cause.|digital-eeg`.trim().split('\n').map(l => { const p = l.split('|'); return { t: p[0], d: p[1], ch: p[2] }; });
const F = (g, t, f, d, ch) => ({ g, t, f, d, ch });
E.FORM = [
  F('Physics', 'Dipole in an infinite medium', R`V=\dfrac{Q\cos\theta}{4\pi\sigma r^2}`, 'Falls with distance squared; zero at right angles.', 'volume-conduction'),
  F('Physics', 'Volume conduction', R`\nabla\cdot(\sigma\nabla V)=\nabla\cdot\mathbf J_p`, 'Quasi-static: no delay, no capacitance.', 'volume-conduction'),
  F('Physics', 'Measurement model', R`\mathbf Y=\mathbf A\mathbf X+\boldsymbol\eta`, 'Data = lead field × sources + noise.', 'what-is-eeg'),
  F('Physics', 'Synchrony', R`\text{amplitude}\propto\begin{cases}N&\text{synchronous}\\\sqrt N&\text{random}\end{cases}`, 'Why a small synchronous group wins.', 'neurons'),
  F('Physics', 'Standing waves in a loop', R`f_n=\dfrac{v}{2\pi}\sqrt{\left(\tfrac{2\pi n}{L}\right)^2-B^2\lambda^2}`, 'v speed, L loop length, λ fibre decay, B gain.', 'global-dynamics'),
  F('Recording', 'Nyquist and aliasing', R`f_s>2f_{\max},\quad f_{\text{alias}}=\lvert f-kf_s\rvert`, 'k is the nearest whole number to f/fₛ.', 'digital-eeg'),
  F('Recording', 'Quantisation step', R`\Delta=\dfrac{V_{\text{range}}}{2^n},\quad\sigma_q=\dfrac{\Delta}{\sqrt{12}}`, 'n bits.', 'digital-eeg'),
  F('Recording', 'Common-mode rejection', R`\text{CMRR}=20\log_{10}\dfrac{A_d}{A_c}`, 'In dB: 100 dB is a factor of 100,000.', 'electrodes'),
  F('Recording', 'Time constant', R`f_c=\dfrac{1}{2\pi\tau}`, '0.16 s is 1 Hz; 0.3 s is 0.5 Hz; 1 s is 0.16 Hz.', 'digital-eeg'),
  F('Recording', 'Average reference', R`\mathbf H=\mathbf I-\tfrac1n\mathbf 1\mathbf 1^\top`, 'Lowers rank by one.', 'maths'),
  F('Spectra', 'Discrete Fourier transform', R`X[k]=\sum_{n=0}^{N-1}x[n]e^{-i2\pi kn/N}`, 'Dot product with complex sine waves.', 'fourier'),
  F('Spectra', 'Frequency resolution', R`\Delta f=\dfrac{f_s}{N}=\dfrac1T`, 'Only longer data help.', 'fourier'),
  F('Spectra', 'Decibels', R`10\log_{10}\dfrac{P}{P_0}`, '+3 dB doubles power, +10 dB is tenfold.', 'fourier'),
  F('Spectra', 'FIR length (Hamming)', R`N\approx3.3\,\dfrac{f_s}{\Delta f}`, 'Δf is the transition width.', 'filtering'),
  F('Spectra', 'Autoregressive spectrum', R`S(f)=\dfrac{\sigma^2/f_s}{\bigl|1-\sum_k a_ke^{-i2\pi fk/f_s}\bigr|^2}`, 'Two-sided density.', 'nonlinear'),
  F('Time-frequency', 'Uncertainty', R`\sigma_t\sigma_f\ge\dfrac{1}{4\pi}`, 'Equality for a Gaussian window.', 'time-frequency'),
  F('Time-frequency', 'Morlet width', R`\sigma_t=\dfrac{n}{2\pi f},\quad\text{FWHM}=2.355\,\sigma_t`, 'n cycles.', 'time-frequency'),
  F('Time-frequency', 'ERD', R`\text{ERD}\%=\dfrac{A-R}{R}\times100`, 'A: power in the active period; R: in the reference.', 'erp'),
  F('Time-frequency', 'Inter-trial phase coherence', R`\text{ITPC}=\left|\dfrac1N\sum_{k}e^{i\varphi_k}\right|`, 'About 1/√N for random phases.', 'erp'),
  F('Time-frequency', 'Universal wavelet threshold', R`\lambda=\sigma\sqrt{2\ln N},\quad\sigma=\dfrac{\text{median}\lvert d_1\rvert}{0.6745}`, 'For denoising.', 'wavelets'),
  F('Connectivity', 'Coherence', R`C_{xy}=\dfrac{\lvert S_{xy}\rvert^2}{S_{xx}S_{yy}}`, '', 'connectivity'),
  F('Connectivity', 'wPLI', R`\dfrac{\bigl|\langle\operatorname{Im}S\rangle\bigr|}{\langle\lvert\operatorname{Im}S\rvert\rangle}`, 'Averages over trials.', 'connectivity'),
  F('Sources', 'Minimum norm', R`\hat{\mathbf x}=\mathbf L^\top(\mathbf L\mathbf L^\top+\lambda\mathbf I)^{-1}\mathbf y`, '', 'inverse'),
  F('Sources', 'LCMV beamformer', R`\mathbf w=\dfrac{\mathbf C^{-1}\mathbf l}{\mathbf l^\top\mathbf C^{-1}\mathbf l}`, 'Unit gain at one location.', 'beamformers'),
  F('Sources', 'Common spatial patterns', R`\mathbf C_1\mathbf w=\lambda(\mathbf C_1+\mathbf C_2)\mathbf w`, 'Take the largest and smallest λ.', 'decomposition'),
  F('Decisions', 'Averaging', R`\text{SNR}_N=\sqrt N\,\text{SNR}_1`, 'Four times the trials, twice the quality.', 'erp'),
  F('Decisions', 'Sensitivity index', R`d'=z(H)-z(F)`, 'H hit rate, F false-alarm rate.', 'statistics'),
  F('Decisions', 'Positive predictive value', R`\dfrac{se\cdot p}{se\cdot p+(1-sp)(1-p)}`, 'p is the base rate.', 'statistics'),
  F('Decisions', 'BCI bits per selection', R`\log_2N+P\log_2P+(1-P)\log_2\tfrac{1-P}{N-1}`, 'Assumes errors spread evenly.', 'bci'),
  F('Models', 'Neural mass synapse', R`\ddot v=Aa\,m-2a\dot v-a^2v`, 'Response peaks after 1/a.', 'neural-models')
];
/* chooser: question -> answer */
E.CHOOSE = [
  ['What is this wave I see?', 'Check polarity and field in two montages, then narrow it by features in the pattern finder.', 'Look for the same shape in the background first.', '#/atlas', 'Pattern finder'],
  ['How strong is a rhythm?', 'Power spectrum by Welch or multitaper; separate peaks from the 1/f background.', 'Relative power changes when other bands do.', '#/learn/fourier', 'Fourier analysis'],
  ['When does the brain respond?', 'Event-related potential, mean amplitude in a pre-set window.', 'Beware strong high-pass filters and peak picking.', '#/learn/erp', 'ERPs'],
  ['Does a rhythm change after an event?', 'Morlet wavelets or multitaper on single trials, dB baseline.', 'Subtract the ERP to separate evoked from induced.', '#/learn/time-frequency', 'Time-frequency'],
  ['Are two regions communicating?', 'wPLI or orthogonalised envelopes, in source space or after a Laplacian.', 'Match trials and power. Zero-lag coupling will be missed.', '#/learn/connectivity', 'Connectivity'],
  ['Which region drives the other?', 'Granger-type measures, tested against time-reversed data; or dynamic causal modelling.', 'Unequal noise mimics direction.', '#/learn/connectivity', 'Connectivity'],
  ['Where does it come from?', 'Single dipole if focal; minimum norm if unknown; beamformer for oscillations.', 'Use at least two methods with different assumptions.', '#/learn/inverse', 'Source imaging'],
  ['Remove blinks and heartbeat?', 'ICA trained on 1 Hz high-passed data.', 'Remove only components you can name.', '#/learn/artifacts', 'Artifacts'],
  ['Remove muscle?', 'Fix it at the source: relax the jaw. Then reject, or low-pass if only slow activity matters.', 'Never interpret scalp gamma without ruling it out.', '#/learn/artifacts', 'Artifacts'],
  ['Find short events such as spindles or spikes?', 'Matched filter, wavelets or matching pursuit with a threshold tested against human scorers.', 'Report false alarms per hour.', '#/learn/wavelets', 'Wavelets'],
  ['Compare conditions over all channels and times?', 'Cluster-based permutation test across subjects.', 'It does not date the onset of the effect.', '#/learn/statistics', 'Statistics'],
  ['Classify trials with little data?', 'CSP or Riemannian features with shrinkage LDA.', 'Fit every step inside the training folds.', '#/learn/machine-learning', 'Machine learning'],
  ['Track depth of anaesthesia or consciousness?', 'Frontal spectrogram, spectral slope, complexity, burst-suppression ratio.', 'Each drug has its own picture.', '#/learn/iom', 'Surgery'],
  ['Watch an ICU patient for seizures?', 'Continuous EEG for 24 to 48 h with a spectrogram for overview and raw EEG for every decision.', 'Muscle looks convincing on trends.', '#/learn/icu', 'ICU EEG'],
  ['Describe how complex a signal is?', 'Sample entropy, Lempel–Ziv, DFA, each against surrogates.', 'Most of the effect is often the spectrum.', '#/learn/nonlinear', 'Nonlinear methods'],
  ['Give someone control without muscles?', 'SSVEP or P300 for speed and little training, motor imagery for self-paced control.', 'Check eye and muscle activity is not doing the work.', '#/learn/bci', 'Brain-computer interfaces']
];
})();
