/* Chapters, parts 5 and 6 */
(function () {
'use strict';
const A = window.EEG.CH, R = String.raw;
const ch = (part, id, t, sum, body, quiz) => A.push({ part, id, t, sum, body, quiz });

ch(4, 'maths', 'The mathematics you actually need', 'Five ideas carry most of EEG analysis. All of them are the dot product in disguise.', R`
## The dot product: how alike are two things?

Multiply element by element and add up:

$$\mathbf a\cdot\mathbf b=\sum_i a_i b_i=\lVert\mathbf a\rVert\,\lVert\mathbf b\rVert\cos\theta$$

Large and positive if they point the same way, zero if unrelated, negative if opposite. Correlation, Fourier coefficients, wavelet convolution, spatial filters and beamformers are all dot products with different partners {cohen 166}.

## Matrices: EEG as a table

An EEG recording is a matrix **Y** with channels as rows and time as columns.

- **Left-multiply** by weights: mix channels. That is a [[spatial filter]]. A montage, an average reference, ICA and a beamformer are each one such matrix.
- **Right-multiply**: mix time points. That is a temporal filter.
- **Inverse** $A^{-1}$ undoes $A$, if nothing was lost. If two rows are nearly the same, inversion explodes: the reason for [[regularisation]].

The average reference as a matrix: $H=I-\tfrac1n\mathbf 1\mathbf 1^\top$. Applying it lowers the [[rank]] by one, which matters for ICA and beamformers.

## Complex numbers: amplitude and phase in one

$$A e^{i\varphi}=A\cos\varphi+iA\sin\varphi$$

An oscillation at one moment has a size and a position in its cycle. A complex number holds both. Multiplying rotates; averaging unit vectors measures consistency of phase. That single trick produces [[ITPC|phase-locking]] measures.

## Covariance: who moves with whom

$$\mathbf C=\tfrac1{T}\,\mathbf Y\mathbf Y^\top$$

(each channel's mean removed). Diagonal: variance of each channel. Off-diagonal: shared variation. PCA, whitening, common spatial patterns and beamformers all begin here {cohen 267}.

## Eigenvectors: the natural axes

$$\mathbf C\mathbf v=\lambda\mathbf v$$

Directions that a matrix only stretches. For a covariance matrix they are the axes of the data cloud, and λ is the variance along each. Solving the two-matrix version $\mathbf C_1\mathbf v=\lambda\mathbf C_2\mathbf v$ gives directions that differ most between two conditions.

## Convolution: slide, multiply, add

$$(x*k)[n]=\sum_m x[m]\,k[n-m]$$

Slide a kernel along a signal and take the dot product at each step. The **convolution theorem** says this equals multiplying their spectra. So every filter can be understood in frequency, and long filters are applied fast through the FFT {cohen 211}.

<x-key>Look for the pattern. *Choose a template. Slide or rotate it. Take the dot product.* If you can say what the template is, you understand the method.</x-key>
`, [
['A spatial filter is applied by', ['Multiplying the channel vector by weights at each moment', 'Averaging over time', 'Squaring the signal', 'Lowering the sampling rate'], 0, 'One weight per channel, the same at every time point.'],
['After applying an average reference to 64 channels, the data rank is', ['64', '63', '32', '1'], 1, 'The channels now sum to zero, so one is determined by the others.'],
['Convolution in time equals what in frequency?', ['Addition', 'Multiplication', 'Division', 'Nothing useful'], 1, 'This is why filters can be described by their frequency response.']]);

ch(4, 'fourier', 'Fourier analysis and power spectra', 'Any signal is a sum of sine waves. The art is in estimating how much of each.', R`
$$X[k]=\sum_{n=0}^{N-1}x[n]\,e^{-i2\pi kn/N}$$

For each frequency, take the dot product between the signal and a complex sine wave. The magnitude is how much is there, the angle is where in its cycle it starts.

@lab(fourier)

## Four rules

- **Resolution** $\Delta f = f_s/N = 1/T$. To separate 10 from 10.5 Hz you need at least 2 seconds.
- **Highest frequency** $f_s/2$ ([[Nyquist frequency]]).
- **Zero-padding** draws a smoother curve but adds no information.
- **[[Leakage]]**: if a sine doesn't fit a whole number of cycles in the window, its energy spills to other bins. Tapering with a window (Hann, Hamming) suppresses the spill at the cost of a wider peak.

@lab(spectrum)

## Estimating power well

The raw periodogram does not get less noisy with longer data: you get more frequencies, each as uncertain as before. You must average.

| Method | Idea | Trade |
|---|---|---|
| **Welch** | Average over overlapping, tapered segments | Resolution for stability |
| **[[Multitaper]]** | Average over several orthogonal tapers on the same data | Same; excellent for short data |
| **AR (parametric)** | Fit a model, read its spectrum | Needs the right order |

## Reading an EEG spectrum

A falling 1/f-like background with bumps on top. Two different things may change:

- The **bump** (an oscillation), and
- the **background** (its height and slope).

A "drop in alpha power" can be a slower alpha moving out of the band, a flatter background, or a real loss. Fit both parts before you interpret. The Nunez books made the related point that different alpha components behave differently {nunez 447}.

<x-new>The tool usually used today for separating the two is called *specparam* (formerly FOOOF). The slope of the background steepens in sleep and anaesthesia and flattens with age.</x-new>

## Units and transforms

Power spectral density is in µV²/Hz. Add up over a band to get power in µV². Decibels: $10\log_{10}(P/P_0)$, so +3 dB doubles power. *Relative power* divides by the total: then if delta rises, everything else must fall even if nothing about it changed.

<x-trap>**The Fourier transform assumes nothing is changing.** Bursts, sharp waves and drifts still get represented, by many sine waves that cancel. A train of spikes at 3 Hz produces peaks at 6, 9, 12 Hz: harmonics of the shape, not separate rhythms. The arches of mu produce a "beta" harmonic at 20 Hz in the same way.</x-trap>
`, [
['To separate 9.0 Hz from 9.25 Hz you need at least', ['0.25 s', '1 s', '4 s', '100 s'], 2, 'Resolution 1/T = 0.25 Hz needs T = 4 s.'],
['Zero-padding a 1 s segment to 4 s', ['Quadruples the resolution', 'Interpolates the spectrum without new information', 'Removes noise', 'Doubles power'], 1, 'Two peaks closer than 1 Hz still cannot be told apart.'],
['A spectrum has peaks at 10 and 20 Hz. The 20 Hz peak may be', ['Always independent beta', 'A harmonic of non-sinusoidal 10 Hz activity', 'Aliasing', 'Mains'], 1, 'Test whether the two rise and fall together and stay phase-locked.'],
['Relative alpha power falls after a drug while absolute alpha is unchanged. Then', ['Alpha fell', 'Another band rose', 'The recording failed', 'Beta disappeared'], 1, 'Relative power is a share of a total.']]);

ch(4, 'filtering', 'Filtering for analysis', 'Choose filters like medicines: for a reason, at the lowest effective dose, with side effects in mind.', R`
The basics are in [Digital EEG](#/learn/digital-eeg). Here is what matters when the filtered data become evidence.

@lab(filters)

## Designing one

1. **Pass-band**: what must survive untouched?
2. **Stop-band**: what must go, and by how many dB?
3. **Transition width**: the narrower, the longer the filter and the more it rings. A sensible start is 25% of the edge frequency.
4. **Phase**: zero-phase for shape and between-condition comparisons; causal for onset or real-time use.

For a FIR filter, the length in samples is roughly $3.3\,f_s/\Delta f$ (Hamming window). A 1 Hz transition at 500 Hz sampling needs 1650 samples: 3.3 seconds. Your epochs must be longer than that, so **filter the continuous recording, then cut**.

## Recommended starting points

| Purpose | High-pass | Low-pass |
|---|---|---|
| ERPs, slow components | 0.01–0.1 Hz | 30–40 Hz |
| ICA training | 1 Hz | none or 100 Hz |
| Clinical reading | 0.5–1 Hz | 70 Hz |
| Sleep staging | 0.3 Hz | 35 Hz |
| Oscillations, 4–40 Hz | 0.5–1 Hz | 45–100 Hz |
| Fast ripples | 80–250 Hz | 500 Hz (sampling ≥ 2 kHz) |

## Narrow-band plus Hilbert

Filter to a band, then form the [[analytic signal]] $z(t)=x(t)+i\,\mathcal H[x](t)$. Its magnitude is the envelope, its angle the instantaneous phase {cohen 368}. This is mathematically close to a Morlet wavelet with the same bandwidth. Phase is only meaningful if there is actually an oscillation in the band. Filter noise to 8–12 Hz and you get a beautiful, meaningless 10 Hz wave.

## Spatial filters

Montages are filters too. The [[surface Laplacian]] takes the second spatial derivative of the potential:

$$L=-\nabla^2 V$$

It estimates current flowing out through the skull beneath, sharpens local activity, removes the reference, and suppresses widespread activity, whether volume-conducted or truly global {nunez 337}. It is a spatial **band-pass**: large-scale signals are lost {nunez 406}. Use it *with* the raw potential, not instead.

<x-trap>**High-pass filters above 0.3 Hz can invent ERP components.** A large P300 followed by a 1 Hz high-pass gives a false negative wave before it, in the N400 range. If an effect appears only with a strong filter, suspect the filter.</x-trap>
`, [
['Why filter before cutting into epochs?', ['It is faster', 'Filters create edge effects that would fall within short epochs', 'The ICA requires it', 'To save memory'], 1, 'Long filters need data on both sides.'],
['White noise is band-passed to 8–12 Hz. It looks like', ['Noise', 'A waxing and waning 10 Hz rhythm', 'A flat line', 'Spikes'], 1, 'Any narrow-band signal looks oscillatory. Check the unfiltered spectrum for a real peak.'],
['The surface Laplacian is best described as', ['A temporal low-pass', 'A spatial band-pass that emphasises local sources', 'A source localisation method', 'A reference electrode'], 1, 'It removes widespread activity along with volume-conducted blur.']]);

ch(4, 'time-frequency', 'Time-frequency analysis', 'When things change, ask not only which frequencies, but when.', R`
## Uncertainty is a law, not a flaw

$$\sigma_t\,\sigma_f\ge\frac1{4\pi}$$

To know a frequency you must watch several cycles; then you no longer know exactly when it happened. Every method picks a compromise.

@lab(tf)

| Method | Window | Good for |
|---|---|---|
| Short-time Fourier (STFT) | Fixed length | Spectrograms, sleep |
| Morlet wavelet | Shorter for higher frequencies | Task-related EEG |
| Filter + Hilbert | Set by the filter | One defined band |
| Multitaper | Fixed, smoothed in frequency | Gamma |
| Matching pursuit | Adapts to each event | Spindles, transients {sanei 141} |

## Morlet wavelet

A complex sine wave in a Gaussian envelope {cohen 330}:

$$w(t)=e^{-t^2/2\sigma_t^2}\,e^{i2\pi ft},\qquad \sigma_t=\frac{n}{2\pi f}$$

The number of cycles *n* sets the balance. 3 to 5 at low frequencies, rising to 8 to 12 at high ones, is common. Convolve, take the squared magnitude for power and the angle for phase.

**Report it**, preferably as the full width at half maximum in milliseconds; "Morlet wavelet" alone tells the reader nothing.

## Baseline

Power at 5 Hz is far larger than at 50 Hz, so raw plots show only the bottom. Express each frequency relative to a quiet period:

$$\text{dB}(t,f)=10\log_{10}\frac{P(t,f)}{\overline{P}_{\text{base}}(f)}$$

Use a pre-stimulus window that ends early enough for smeared activity not to leak in, for example −500 to −200 ms {cohen 345}. Average the baseline over trials before dividing: single-trial division is unstable and biased. And check the baseline itself does not differ between conditions, or you will move that difference into your effect.

## Edges

Within about half a wavelet of each end, values are false. Cut epochs with generous extra time on both sides, analyse, then trim {cohen 342}.

<x-trap>**A column of colour is not an oscillation.** A sharp transient has energy at all frequencies. Before writing "gamma burst", look at the raw trace, and check the width: a real oscillation shows at least three visible cycles.</x-trap>
`, [
['Increasing wavelet cycles from 4 to 10 at 10 Hz', ['Sharpens timing', 'Sharpens frequency and blurs timing', 'Improves both', 'Changes nothing'], 1, 'The Gaussian gets longer in time and narrower in frequency.'],
['Why use a dB baseline?', ['To reduce file size', 'To compare frequencies that differ greatly in raw power', 'To increase resolution', 'To remove phase'], 1, 'It makes change relative at each frequency.'],
['A vertical stripe spanning 5 to 80 Hz lasting 40 ms most likely reflects', ['Broad oscillation', 'A sharp transient such as a spike or artifact', 'Slow waves', 'Good data'], 1, 'Short in time means broad in frequency.']]);

ch(4, 'wavelets', 'Discrete wavelets', 'Split the signal in half, again and again, and lose nothing.', R`
The continuous transform of the last chapter is for looking. It is highly redundant. The **discrete wavelet transform** (DWT) is for *computing*: exactly as many numbers out as in, perfectly reversible, very fast. It suits compression, denoising and feature extraction.

## The filter bank

One level: pass the signal through a low-pass and a matching high-pass filter and keep every second sample of each. The low half is the **approximation**, the high half the **detail**. Repeat on the approximation {fugal 35}.

Throwing away every second sample causes aliasing. The clever part is that the two filters are designed so that the aliasing in one branch **cancels** that in the other on reconstruction {fugal 41}.

At 256 Hz:

| Level | Band | Roughly |
|---|---|---|
| D1 | 64–128 Hz | High gamma, muscle |
| D2 | 32–64 Hz | Gamma, mains |
| D3 | 16–32 Hz | Beta |
| D4 | 8–16 Hz | Alpha, sigma |
| D5 | 4–8 Hz | Theta |
| A5 | 0–4 Hz | Delta |

@lab(dwt)

## Choosing a wavelet

- **Shape**: similar to what you seek. db4 resembles a spike and is a frequent choice for epilepsy work.
- **[[Vanishing moments]]**: a wavelet with *N* ignores polynomials up to degree *N*−1. More moments mean smooth trends leave no trace in the details {fugal 196}.
- **Length**: longer filters separate bands better but blur time.
- **Symmetry**: only biorthogonal wavelets can be symmetric (Haar aside), which avoids phase distortion.

## Denoising

Transform, shrink small coefficients toward zero, transform back. The universal threshold is $\lambda=\sigma\sqrt{2\ln N}$, where σ is estimated from the median absolute D1 coefficient divided by 0.6745. It works because a transient collects into a few large coefficients while noise spreads evenly over all.

## Shift sensitivity

Move the signal by one sample and the DWT coefficients can change a lot, because half the samples are discarded. If exact timing of features matters, use the **undecimated** transform, which skips the discarding at the price of redundancy {fugal 139}.

<x-trap>**Bands overlap.** Real wavelet filters are not brick walls: a strong 7 Hz rhythm appears in D4 as well as D5. And bands depend on the sampling rate: at 250 Hz, D4 covers 7.8 to 15.6 Hz.</x-trap>
`, [
['At 512 Hz sampling, detail level 5 covers', ['16–32 Hz', '8–16 Hz', '4–8 Hz', '32–64 Hz'], 1, 'D1 is 128–256, D2 64–128, D3 32–64, D4 16–32, D5 8–16.'],
['Why does wavelet denoising spare spikes?', ['Spikes are slow', 'Their energy sits in a few large coefficients', 'It removes no detail', 'Noise is always 50 Hz'], 1, 'Thresholding removes many small coefficients and keeps few large ones.'],
['The main reason to use the undecimated transform?', ['Speed', 'Shift invariance', 'Compression', 'Fewer coefficients'], 1, 'It keeps every sample at every level.']]);

ch(4, 'erp', 'Event-related potentials and oscillations', 'What the brain does because something happened.', R`
## The ERP

Average the EEG time-locked to an event. Activity not locked to it averages toward zero as $1/\sqrt N$.

$$\text{SNR}_N=\sqrt N\;\text{SNR}_1$$

To double quality you need four times the trials. Signals of 10 µV need about 30 trials; 1 µV needs several hundred.

@lab(erp)

## The family

| Component | Time | Where | Evoked by | Said to reflect |
|---|---|---|---|---|
| P1 / N1 | 80–200 ms | Sensory cortex | Any stimulus | Sensory gain, attention |
| N170 | 170 ms | Occipitotemporal | Faces, words | Visual expertise |
| MMN | 100–250 ms | Frontocentral | A deviant sound, even ignored | Prediction error {nieder 1011} |
| N2 | 200–350 ms | Frontocentral | Conflict, inhibition | Control |
| P3a / P3b | 250–500 ms | Frontal / parietal | Novel / relevant rare event | Orienting / updating context |
| N400 | 300–500 ms | Centroparietal | Unexpected meaning | Semantic access |
| P600 | 500–900 ms | Parietal | Grammatical surprise | Reanalysis |
| ERN | 0–100 ms after an error | Frontocentral | Mistakes | Performance monitoring |
| CNV | Between warning and go signal | Frontocentral | Expectation | Preparation |
| Bereitschaftspotential | From 1.5 s before movement | Vertex | Voluntary movement | Motor preparation |

Names describe polarity and time, not mechanism. A peak is where overlapping components happen to sum. A later peak does not mean a component is later.

## Evoked, induced, total

- **Evoked**: phase-locked. Survives averaging.
- **Induced**: locked in time but not in phase. Cancels in the average; visible only if you compute power on single trials **before** averaging.

@lab(erd)

**[[ERD]] / [[ERS]]**: percent change of band power from a reference period {nieder 953}. Preparing a movement: mu and beta fall over the opposite motor cortex from about 2 s before. After it: beta rebounds within a second. A lower alpha usually marks an active cortex; a raised one marks inhibited, disengaged cortex.

[[ITPC|Inter-trial phase coherence]] measures how alike the phases are across trials: $\left|\tfrac1N\sum_k e^{i\varphi_k}\right|$. It is inflated with few trials (about $1/\sqrt N$ for random phases), so match trial counts.

Are ERPs added on top of ongoing EEG, or do they come from **resetting the phase** of ongoing rhythms? Probably both. The two are difficult to tell apart {nieder 947}.

## Steady-state responses

Flicker something at 12 Hz and the EEG follows at 12, 24, 36 Hz. The signal sits in a few narrow frequency bins, so signal-to-noise is superb. Attention enlarges it: the basis of the fastest non-invasive brain-computer interfaces.

## Measuring

Prefer **mean amplitude** in a window fixed beforehand. Peak amplitude is biased upward by noise, more so with fewer trials. Never choose the window by looking at where conditions differ.
`, [
['An ERP shows no difference but single-trial 10 Hz power drops strongly after the stimulus. The effect is', ['Evoked', 'Induced', 'Artifact', 'Impossible'], 1, 'Power changes without phase locking average out of the ERP.'],
['Going from 25 to 100 trials reduces noise by a factor of', ['4', '2', '10', '1.4'], 1, '√(100/25) = 2.'],
['Condition A has 40 trials and B has 200. Peak amplitude is larger in A. First concern?', ['A has a real effect', 'Peaks are biased upward by noise with fewer trials', 'The reference', 'Aliasing'], 1, 'Use mean amplitude or match the number of trials.'],
['Which component signals an unexpected word meaning?', ['P1', 'MMN', 'N400', 'ERN'], 2, '"I take my coffee with cream and dog."']]);

ch(4, 'nonlinear', 'Parametric and nonlinear methods', 'Describe the signal by a model that could have made it, or by how complex it is.', R`
## Autoregressive models

$$x[n]=\sum_{k=1}^{p}a_k\,x[n-k]+e[n]$$

Predict each sample from the past *p*. The coefficients define a smooth spectrum, useful for data as short as half a second {sanei 66}.

@lab(ar)

Order: too low merges peaks, too high invents them. Criteria such as AIC balance fit against complexity. A common rule is about one pole pair per expected peak, plus a few. Extended to many channels (MVAR) the same model yields measures of directed influence.

## Phase space and chaos

Takens' theorem: plot the signal against delayed copies of itself and, for a noiseless deterministic system, you recover the geometry of the hidden dynamics.

@lab(chaos)

| Measure | Asks | Caution |
|---|---|---|
| Correlation dimension | How many variables does it need? | Filtered noise also gives low values |
| Largest Lyapunov exponent | How fast do neighbours separate? {sanei 97} | Needs long, stationary, clean data |
| Approximate / sample entropy | How predictable is the next sample? | Depends on tolerance, length and filter |
| Lempel–Ziv complexity | How compressible? | Tracks spectral slope |
| [[DFA]] exponent | Do fluctuations have long memory? {cohen 373} | Needs a wide range of scales |

The hope in the 1990s was that EEG is low-dimensional chaos. **[[Surrogate data]]** put an end to most of it: shuffle the phases, keep the spectrum, and compute the measure again. If the result is the same, you measured only the spectrum in an expensive way. Most waking EEG passes for filtered noise; seizures clearly do not.

As practical **markers**, complexity measures do work. They fall in anaesthesia and deep sleep, during seizures and with dementia. They track level of consciousness better than any single band.

## Neuronal avalanches and criticality

Bursts of cortical activity come in all sizes with a power-law distribution, as expected of systems poised between silence and explosion. The idea is attractive; many non-critical systems produce power laws too.

<x-key>**Always run surrogates.** A nonlinear measure is informative only if it differs from the same measure on phase-shuffled data.</x-key>
`, [
['The purpose of phase-randomised surrogate data?', ['Increase sample size', 'Test whether a measure reflects more than the power spectrum', 'Remove artifacts', 'Align trials'], 1, 'Surrogates keep the linear properties and destroy nonlinear structure.'],
['An AR model of order 60 on 1 s of data will probably', ['Be ideal', 'Show spurious peaks', 'Show no peaks', 'Fail to compute'], 1, 'Too many parameters fit the noise.'],
['Sample entropy falls during a 3 Hz spike-wave seizure because', ['Amplitude is higher', 'The signal is more regular and predictable', 'Noise rises', 'Electrodes move'], 1, 'Entropy measures predictability, after normalising amplitude.']]);

ch(4, 'decomposition', 'PCA, ICA and spatial filters', 'Every electrode hears a crowd. How do you pick out one voice?', R`
All methods here look for weights $\mathbf W$ so that $\mathbf S=\mathbf W\mathbf Y$ is more useful than $\mathbf Y$. They differ in what "useful" means.

| Method | Seeks | Typical use |
|---|---|---|
| PCA | Greatest variance, uncorrelated | Reduce dimensions |
| ICA | Statistical independence | Artifact removal, source separation |
| CSP | Greatest variance ratio between two classes | Motor-imagery BCI |
| GED / SSD | Best signal-to-noise by your own definition | Isolate a rhythm |
| Laplacian | Local activity | Sharpen the map |
| Microstates | A few recurring maps | Resting-state dynamics |

## PCA

Eigenvectors of the covariance matrix, in order of variance {cohen 283}. Its maps must be at right angles to each other, but nothing in the brain promises that. A big blink takes the first component, but bits of it spread to others.

## ICA

Assume a few sources, mixed linearly and instantly, that are **statistically independent**. The central-limit theorem says a mixture is more Gaussian than its parts. So rotate the data until the outputs are as **non-Gaussian** as possible {ilmo 189}.

1. Centre. 2. **Whiten**: decorrelate and scale to equal variance; what remains is a rotation. 3. Find the rotation (FastICA, Infomax, JADE).

@lab(ica)

What it cannot tell you: the **sign**, the **scale** and the **order**. It also cannot separate more sources than channels, or more than one Gaussian source.

**In practice**: high-pass at 1 Hz, remove dreadful channels and segments first, account for rank after average reference, use at least $20n^2$ to $30n^2$ samples for *n* channels, and look at each component's map, spectrum and time course before deleting. Two or three are usually enough: blinks, lateral eye movement, heart.

Matching ICA to the brain: the components with a map that a single dipole explains are the ones most likely to be cortical patches.

## Supervised: common spatial patterns

If you know the classes (left versus right hand), solve $\mathbf C_1\mathbf w=\lambda(\mathbf C_1+\mathbf C_2)\mathbf w$. The extreme eigenvectors give channels whose variance is high in one class and low in the other. Log-variance of a few such channels is still a hard-to-beat BCI feature.

<x-trap>**Filters are not maps.** The weights $\mathbf W$ also contain what is needed to *cancel* noise. To see where a source projects, look at the columns of $\mathbf A=\mathbf W^{-1}$, or $\mathbf C\mathbf W^\top$, never the weights.</x-trap>

## Microstates

At peaks of overall field strength the scalp map settles for 60 to 120 ms into one of about four recurring configurations, then jumps. Sequence and duration differ between states and conditions. What the maps mean is under debate.
`, [
['Why does ICA maximise non-Gaussianity?', ['Gaussian signals are noise', 'Sums of independent signals are more Gaussian than the signals themselves', 'It is faster', 'EEG is Gaussian'], 1, 'Undo the mixing by moving away from Gaussian.'],
['ICA cannot determine', ['The mixing matrix at all', 'The sign and scale of components', 'Blinks', 'Time courses'], 1, 'Multiply a source by −2 and its map by −½: the data are identical.'],
['To interpret where a component comes from, plot', ['The unmixing weights', 'The mixing columns (activation pattern)', 'The covariance diagonal', 'The eigenvalues'], 1, 'Weights also encode noise cancellation.'],
['With 32 channels, how many independent sources can ordinary ICA recover?', ['Unlimited', 'At most 32', '16', '64'], 1, 'Fewer if the rank is reduced.']]);

ch(4, 'connectivity', 'Connectivity', 'The easiest results to obtain and the hardest to believe.', R`
Three meanings of connectivity:

- **Structural**: axons.
- **Functional**: statistical dependence between signals.
- **Effective**: one influences the other, given a model.

EEG gives the second, and with assumptions the third.

## The measures

Write the cross-spectrum of channels *x*, *y* as $S_{xy}=\langle X Y^*\rangle$.

| Measure | Formula | Blind to zero lag? |
|---|---|---|
| Coherence | $\lvert S_{xy}\rvert^2/(S_{xx}S_{yy})$ | No |
| Phase-locking value | $\lvert\langle e^{i\Delta\varphi}\rangle\rvert$ | No |
| Imaginary coherence | $\lvert\mathrm{Im}\,S_{xy}\rvert/\sqrt{S_{xx}S_{yy}}$ | Yes |
| PLI | $\lvert\langle\mathrm{sign}\,\mathrm{Im}(XY^*)\rangle\rvert$ | Yes |
| wPLI | PLI weighted by $\lvert\mathrm{Im}\rvert$ | Yes, more stable |
| Orthogonalised envelope correlation | Correlate slow amplitude after removing zero-lag parts | Yes |
| Granger, DTF, PDC | Does the past of *x* improve prediction of *y*? {sanei 93} | Partly |

@lab(conn)

## The volume-conduction problem

One source seen by two electrodes yields perfect coherence with no connection at all. Moderately large coherence at up to about 10 cm between scalp electrodes can come from conduction alone {nunez 398}. The Laplacian reduces this; it also removes real, widespread coherence. Lag-sensitive measures remove it, but miss real zero-lag coupling and can still report "ghost" links between areas near a true pair.

**Source space does not solve it.** Inverse methods blur, and the leakage behaves in the same way.

## Other traps

- **Common reference**: every channel shares its activity.
- **Common input**: a third area drives both.
- **Number of trials**: coherence and PLV rise with fewer trials. Match them. For *N* trials the noise floor of coherence is about $1/N$.
- **Power changes**: better signal-to-noise raises measured coupling even if true coupling stays fixed.
- **Granger with noise**: the noisier channel looks driven by the cleaner one. Test with time-reversed data: true direction should flip.

## Networks

Treat channels or regions as nodes and coupling as edges, then compute clustering, path length, hubs. Results depend heavily on threshold and density. Compare with randomised networks of the same size and density.

<x-key>**A credible connectivity claim** uses a lag-sensitive measure, matched trials and power, surrogate or permutation testing, source-level or Laplacian data, a replication, and an explicit statement about what volume conduction could explain.</x-key>
`, [
['High coherence, zero wPLI between neighbouring electrodes most likely means', ['Strong coupling', 'Volume conduction or a common reference', 'Causal influence', 'A lag of 10 ms'], 1, 'All the shared activity is at zero lag.'],
['Signal-to-noise improves in condition B. Measured coherence will', ['Fall', 'Rise even without a change in true coupling', 'Stay', 'Become negative'], 1, 'Less independent noise dilutes the relation less.'],
['Granger causality says X drives Y. Reversing time should', ['Give the same direction', 'Reverse the direction if the effect is real', 'Give zero always', 'Increase it'], 1, 'If the direction persists, asymmetric noise is the likely cause.']]);

ch(4, 'statistics', 'Statistics for EEG', 'With 64 channels, 500 time points and 40 frequencies, you will always find something.', R`
## The multiple comparison problem

1.28 million tests at p < .05 give 64,000 false positives when nothing is there. EEG values close in time, space and frequency are also strongly related, so Bonferroni correction is far too strict.

## Permutation tests

If the condition labels are meaningless, shuffling them changes nothing. So shuffle thousands of times, build the distribution of your statistic under "nothing going on", and see how extreme the real value is {cohen 251}. No assumptions about normality, any statistic you like.

**Cluster correction**: threshold, group neighbouring points into clusters, sum each cluster's t values, and compare with the distribution of the **largest** cluster in shuffled data.

@lab(perm)

It answers: "is there a difference somewhere?" It does **not** certify each point in the cluster, so avoid "the effect began at 312 ms".

## Alternatives

- **Pre-specify** one window and region: one test, full power. The best option when theory allows.
- **[[FDR|False discovery rate]]**: limits the share of false findings among those reported.
- **Threshold-free cluster enhancement**: no arbitrary threshold.
- **Mixed-effects models**: trials within subjects within items, no averaging away of variability.
- **Bayes factors**: can support *no difference*.

## The circular trap

Selecting the electrodes or window where the difference is largest and then testing the difference *there* guarantees significance {cohen 40}. Select with independent data, an orthogonal contrast, or in advance.

## Signal detection

$d'=z(\text{hits})-z(\text{false alarms})$ measures sensitivity; the criterion measures willingness to say yes {cohen 239}. The same mathematics describes a person, a seizure alarm and a classifier.

@lab(roc)

## Size, not only significance

- The **unit of analysis is the subject**, not the trial or channel. A thousand trials from four people is a sample of four.
- Report effect sizes with intervals. Small samples exaggerate: a significant result from an underpowered study is usually an overestimate.
- A difference between "significant" and "not significant" is not itself significant. Test the interaction.

<x-new>Preregistration, sharing data in the BIDS format, and "multiverse" analyses that report all reasonable processing choices are now common ways to make EEG results trustworthy.</x-new>
`, [
['A cluster test gives p = .01 for a cluster from 280 to 420 ms. You may claim', ['The effect starts at 280 ms', 'The conditions differ', 'Each time point is significant', 'The source is parietal'], 1, 'Inference is at the level of the whole comparison.'],
['You pick the electrode with the biggest difference and run a t-test on it. The problem is', ['Low power', 'Circular inference', 'Wrong reference', 'Aliasing'], 1, 'Selection and test used the same data.'],
['A seizure detector with 95% specificity on 10 s windows gives how many false alarms a day?', ['About 5', 'About 40', 'About 430', 'None'], 2, '8640 windows × 5% ≈ 432. Specificity must be extremely high for rare events.']]);

/* ===================== PART 6 ===================== */
ch(5, 'inverse', 'The inverse problem and source imaging', 'From scalp back to brain: impossible in principle, useful in practice.', R`
**Forward problem**: given the sources and the head, compute the scalp potential. One answer. **Inverse problem**: given the scalp potential, find the sources. Infinitely many answers. Helmholtz proved this in 1853 {nunez 95}. A silent arrangement of currents can always be added without changing anything outside.

Every method therefore adds an **assumption**. Choosing a method means choosing an assumption.

@lab(inverse)

## One or a few dipoles

Assume the activity is one small patch. Move, turn and scale a dipole until its predicted map fits. Six unknowns, many measurements: well posed. Excellent for early sensory responses and focal spikes. Report **goodness of fit** and confidence volume, but remember that a good fit is not proof: two sources can mimic one between them. An extended patch fits as a dipole that is **too deep** {ebersole 353}.

## Distributed sources

Put thousands of dipoles on the cortex and solve for all of them. More unknowns than data, so among all solutions choose the one with the smallest total strength:

$$\hat{\mathbf x}=\mathbf L^\top(\mathbf L\mathbf L^\top+\lambda\mathbf I)^{-1}\mathbf y$$

This is the **[[minimum norm]] estimate** {ilmo 112}. λ trusts the data less as noise rises. The smallest solution puts activity near the sensors, so MNE is biased toward the surface. Variants:

| Method | Added idea |
|---|---|
| Weighted MNE | Depth penalty |
| dSPM | Divide by the noise at each location |
| [[sLORETA]] | Divide by the estimate's own variance; zero *location* error for one noiseless source, but blurred {ilmo 115} |
| LORETA | Neighbouring sources similar (smooth) |
| MCE (L1 norm) | Few active sources (sparse) |

## How good is it?

Zero localisation error in theory does not mean fine resolution. For a single superficial focus with 64 or more electrodes and an individual head model, errors are 5 to 15 mm. Deep sources come out blurred. Compared against surgery, high-density EEG source imaging localises the resected zone in roughly 70 to 85% of patients.

## What it needs

- Many electrodes (64 or more), **including low temporal and neck** ones.
- Measured electrode positions. 1 cm of error matters.
- A realistic head model from the patient's own MRI where possible.
- High signal-to-noise: average similar spikes. Use the **rising phase** of a spike, not the peak: by the peak it has already spread.

<x-trap>**Pretty is not precise.** Coloured cortex looks like fMRI but is a blurred estimate under assumptions. Point-spread and cross-talk functions tell you what your set-up can resolve. Show them.</x-trap>
`, [
['Why is the inverse problem not solvable uniquely?', ['Computers are too slow', 'Different source arrangements can give identical scalp potentials', 'Electrodes are noisy', 'The skull is unknown'], 1, 'Even with perfect, noise-free data at every point.'],
['The minimum-norm estimate is biased toward', ['Deep sources', 'Superficial sources', 'The thalamus', 'The midline'], 1, 'Superficial currents explain the data with less total strength.'],
['A wide patch of active cortex modelled by one dipole gives a location that is', ['Too superficial', 'Too deep', 'Exact', 'In the other hemisphere'], 1, 'The broad field of a wide patch resembles that of a deeper point.'],
['Which moment of a spike is best for locating its origin?', ['The peak', 'The rising phase', 'The slow wave', '1 s later'], 1, 'By the peak, activity has often propagated.']]);

ch(5, 'beamformers', 'Beamformers and MUSIC', 'Point a virtual electrode at one place and suppress everything else.', R`
## The idea

Choose weights so that activity from one location passes with gain 1 and everything else is minimised:

$$\min_{\mathbf w}\ \mathbf w^\top\mathbf C\mathbf w\quad\text{subject to}\quad \mathbf w^\top\mathbf l=1$$

The solution is

$$\mathbf w=\frac{\mathbf C^{-1}\mathbf l}{\mathbf l^\top\mathbf C^{-1}\mathbf l}$$

with **l** the lead field of that place and **C** the data covariance {ilmo 116}. Repeat at every location to build a map. The filter adapts to the data: it places zeros where interference comes from.

Unlike minimum norm, no assumption about the number of sources. But there is an assumption about **time**: sources are uncorrelated.

## When it fails

- **Correlated sources**, as when both auditory cortices respond together. Each is used to cancel the other. Try it in the *Guess the source* lab.
- **Wrong lead field**: small errors in the head model make the filter treat the true source as interference. Hurts most when signal-to-noise is *high*. Regularise.
- **Too little data**: C needs several times more independent samples than channels.
- **Rank deficiency** after average reference or ICA cleaning: use a pseudo-inverse or truncated covariance.
- **Centre-of-head bias**: noise is amplified in the depth. Normalise by projected noise (neural activity index, unit-noise-gain) or compare two conditions with the same filter.

## Compare two conditions correctly

Compute **one common filter** from both conditions together, then apply it to each. Otherwise a difference in filters appears as a difference in brain activity.

## MUSIC

Split the data into a **signal subspace** (the few largest eigenvectors of C) and a noise subspace. Scan the brain and ask how well each location's lead field fits inside the signal subspace {ilmo 164}. Peaks near 1 are sources. *Recursively applied* versions (RAP-, TRAP-MUSIC) find one source, project it out, and look again. The method handles several sources well but again needs time courses that are not perfectly correlated {ilmo 180}.

## Which one?

| Situation | Reasonable first choice |
|---|---|
| Early sensory response, single spike | Dipole |
| ERP, unknown number of sources | MNE or dSPM/sLORETA |
| Induced oscillations, long data | Beamformer (DICS in frequency domain) |
| Several focal sources, high SNR | RAP/TRAP-MUSIC |
| Two synchronous homologous sources | Not a plain beamformer |

<x-key>**Triangulate.** If dipole, minimum norm and beamformer point to the same place, the data are speaking. If they disagree, the assumptions are.</x-key>
`, [
['Two perfectly synchronous sources with a beamformer give', ['Both, sharper', 'Partial or full cancellation', 'An error message', 'Deep bias only'], 1, 'Each is seen as interference to the other.'],
['Best practice for comparing conditions?', ['Separate filters', 'One common filter from pooled data', 'No filter', 'Different head models'], 1, 'Then only the data differ.'],
['MUSIC scans for locations whose lead field', ['Is largest', 'Lies in the signal subspace', 'Is orthogonal to the signal', 'Is random'], 1, 'A subspace correlation near 1 marks a source.']]);

ch(5, 'machine-learning', 'Machine learning', 'Features, classifiers, deep networks, and why most published accuracies are too good.', R`
## The pipeline

Raw EEG → cleaning → epochs → **features** → (selection) → **classifier** → **honest evaluation**.

| Feature family | Examples |
|---|---|
| Time | Mean, variance, line length, zero crossings, Hjorth activity, mobility, complexity |
| Frequency | Band power, ratios, peak frequency, spectral edge, slope |
| Time-frequency | Wavelet coefficients and their statistics |
| Complexity | Entropies, Lempel–Ziv, DFA |
| Spatial | CSP, covariance matrices, connectivity |

Siuly, Li and Zhang build most of their methods from simple statistics (minimum, maximum, mean, median, quartiles, spread) computed on cleverly chosen samples or cross-correlation sequences, followed by a least-squares support vector machine {siuly 53} {siuly 180}.

## Classifiers in a sentence each

- **LDA**: one straight boundary assuming equal covariance. With shrinkage, excellent for small EEG data.
- **Logistic regression**: straight boundary, gives probabilities.
- **k-nearest neighbours**: vote of the most similar examples.
- **Naive Bayes**: multiply evidence as if features were independent.
- **SVM**: widest margin; the kernel trick bends it. The **least-squares** version replaces an optimisation by one linear system.
- **Random forest / boosting**: many trees. Strong on tables of features.
- **Riemannian methods**: treat covariance matrices as points on a curved surface. Robust and strong across subjects.
- **Deep networks**: learn features from raw data. Compact CNNs such as EEGNet work with modest data.

@lab(classifier)

## How results become too good

1. **Leakage.** Overlapping windows, or windows from one recording, in both training and test data. The model recognises the *person or session*, not the disease. **Split by subject.**
2. **Preprocessing before the split.** Normalising, selecting features or computing CSP with the test data included.
3. **Tuning on the test set.** Use nested cross-validation.
4. **Unbalanced classes.** 99% accuracy with 1% seizures means nothing. Report sensitivity, precision, false alarms per hour.
5. **Easy contrasts.** Many papers report 100% for set A versus set E in the Bonn data: healthy volunteers' **scalp** EEG against **intracranial** seizure recordings. Different electrodes, different people. Almost anything separates them {siuly 84}.

<x-trap>Be suspicious of anything near 100%. Expert readers agree with one another about 80 to 90% of the time on individual spikes and seizures, so a noisy human label caps what any algorithm can truly achieve.</x-trap>

## Classic public data

- **Bonn**: 5 sets × 100 segments × 23.6 s, single channel, 173.6 Hz {siuly 56}.
- **CHB-MIT**: scalp, children with epilepsy, seizures marked.
- **BCI Competition III & IV**: motor imagery {siuly 58}.
- **Temple University Hospital corpus**: tens of thousands of clinical recordings.
- **Sleep-EDF, SHHS**: scored sleep.

<x-new>Self-supervised "foundation" models trained on large EEG collections appeared after the books. They help when labels are scarce. On many small tasks, well-tuned simple baselines remain close. Always include one.</x-new>
`, [
['Windows from the same patient appear in training and test sets. The reported accuracy is', ['Fair', 'Inflated: the model can recognise the patient', 'Too low', 'Unaffected'], 1, 'Always split by subject when the claim is about new people.'],
['Feature selection was done on all data before cross-validation. This is', ['Good practice', 'Leakage', 'Required for SVM', 'Harmless'], 1, 'Selection must be repeated within each training fold.'],
['Why is the Bonn A-versus-E task easy?', ['It has many channels', 'It compares scalp EEG of healthy people with intracranial seizures', 'It is synthetic', 'It has no noise'], 1, 'The recordings differ in many ways beyond seizure activity.'],
['With 60 trials and 200 features, a sensible first classifier is', ['A 50-layer network', 'Shrinkage LDA or regularised logistic regression', '1-nearest neighbour', 'None'], 1, 'Few trials call for strong, simple assumptions.']]);

ch(5, 'bci', 'Brain-computer interfaces', 'Control without muscles: four signals, one closed loop.', R`
A brain-computer interface turns brain activity directly into commands. The person learns to make a clear signal; the computer learns to read it. **Both adapt** {nieder 1245}.

## Signals to choose from

| Signal | How the user makes it | Training | Speed |
|---|---|---|---|
| **P300** | Attend to a rare flash | Minutes | 10–25 bits/min |
| **SSVEP** | Look at one of several flickers | None | 30–100+ bits/min |
| **Motor imagery** (mu/beta ERD) | Imagine moving hand or foot | Hours to weeks | 5–25 bits/min |
| **Slow cortical potentials** | Learned self-regulation | Months | Under 5 bits/min |
| Intracortical spikes | Attempt to move or speak | Little | Far higher; surgery |

Speeds are typical ranges; individuals vary widely.

@lab(speller)

## Bits per minute

$$B=\log_2N+P\log_2P+(1-P)\log_2\frac{1-P}{N-1}$$

per selection, for *N* choices at accuracy *P*. Multiply by selections per minute. Fast and sloppy can beat slow and perfect, up to a point: below about 70% accuracy, correcting mistakes takes longer than typing.

## Motor imagery in practice

Band-pass 8–30 Hz, CSP spatial filter, log-variance of 4 to 6 components, LDA. Imagining the **right** hand suppresses mu at **C3** (left hemisphere). About 15 to 30% of users cannot reach reliable control ("BCI inefficiency"). Imagining the *feeling* of moving works better than picturing it.

Siuly's chapters take another path for the same task: use C3 as a reference, cross-correlate every other channel with it, and classify statistics of the resulting sequences {siuly 180}.

## Uses

- **Communication** in locked-in syndrome. Eye tracking is usually better while any eye movement remains.
- **Rehabilitation** after stroke: imagined movement triggers a real one by stimulation or robot, closing the loop at the right instant.
- **Detecting awareness** in patients who appear unresponsive. Around 15 to 25% show command-following on EEG or fMRI only.
- **Neurofeedback**: people do learn to change their EEG. Whether that treats ADHD beyond placebo effects remains doubtful in blinded trials.

## Problems that remain

Signals drift from day to day, calibration is tedious, and laboratory accuracy falls at home. Muscle and eye activity can control a "brain" interface unnoticed: **always check** that the control signal comes from the brain.

<x-new>Implanted arrays now decode attempted speech at over 60 words per minute in people with paralysis. That is a different technology from scalp EEG, with other risks and limits.</x-new>
`, [
['Imagining right-hand movement mostly reduces mu power at', ['C4', 'C3', 'Oz', 'Fz'], 1, 'The left motor cortex controls the right hand.'],
['36 choices at 100% accuracy convey how many bits per selection?', ['36', 'About 5.2', '1', '10'], 1, 'log₂ 36 = 5.17.'],
['Which BCI usually needs no user training?', ['Motor imagery', 'Slow cortical potentials', 'SSVEP', 'Neurofeedback'], 2, 'The user just looks at the target flicker.']]);

ch(5, 'neural-models', 'Computational models', 'If you can build it, you may understand it. Models of EEG from single cells to the whole cortex.', R`
## Levels

| Level | Example | Variables | Explains |
|---|---|---|---|
| Single neuron | Hodgkin–Huxley | Membrane voltage, channel gates | Spikes, bursting |
| Simplified neuron | Integrate-and-fire, Izhikevich | 1–2 | Network firing |
| Network | Thousands of coupled neurons | Many | Gamma, spindles |
| Neural mass | Wilson–Cowan, Jansen–Rit | Mean activity of populations | Alpha, evoked potentials, seizures |
| Neural field | Nunez, Robinson | Mass + space + delay | Waves, whole-spectrum shape |

@lab(neuron)

## Neural mass models

Average over the population and you need only two operations. **Synapses** turn incoming firing into membrane potential, a smooth bump of response:

$$\ddot v=Aa\,m(t)-2a\dot v-a^2v$$

**Cell bodies** turn potential into firing, through an S-shaped curve. Join pyramidal cells with excitatory and inhibitory groups and rhythms emerge that are in none of the parts {nieder 83}.

@lab(jansen)

Vary one parameter slowly and at a critical value the behaviour changes abruptly: a **[[bifurcation]]**. A seizure can begin because a parameter crosses that line, because noise kicks the system across (two states coexisting), or both. The distinction matters for prediction: the first should give warning signs, the second gives none {nieder 663}.

## Fields and waves

@lab(standing)

@lab(kuramoto)

## Fitting models to data

- **[[Dynamic causal modelling]]**: write several networks as competing hypotheses, fit each to the evoked response, compare the evidence. The answer is only as good as the set of models you thought of.
- **Whole-brain models**: neural masses at each region, linked by the person's measured fibres. Used to simulate epilepsy surgery before doing it.

<x-key>**All models are wrong.** Judge one by whether it predicts something you did not build in, with as few free parameters as possible. A model with 30 parameters that reproduces an alpha rhythm has explained very little.</x-key>
`, [
['A neural mass model describes', ['Every ion channel', 'Average activity of neuron populations', 'Blood flow', 'Skull conductivity'], 1, 'It trades single-cell detail for tractability and matches the scale of EEG.'],
['If seizures start by noise-driven jumps between coexisting states, prediction hours ahead is', ['Easy', 'Hard or impossible', 'Guaranteed', 'Irrelevant'], 1, 'Without a gradual parameter change there is no precursor.'],
['DCM compares', ['Electrode caps', 'The evidence for competing network models', 'Filters', 'Patients'], 1, 'It cannot tell you about a model you did not include.']]);

ch(5, 'study-design', 'Designing a study that holds up', 'A checklist from question to paper.', R`
## Before recording

1. **One sentence**: what result would change your mind?
2. **Could EEG see it?** Is the source superficial, synchronous, over 6 to 10 cm²? Is timing the point?
3. **Which measure, where, when**: write it down now. Preregister if you can.
4. **How many people?** Simulate. Typical ERP effects need 30 to 60 participants. More trials help until between-person variation dominates.
5. **Confounds**: match light, sound, movement, word length, luminance. Randomise. Balance the responding hand.
6. **Pilot** to the final figure with two people. Most errors surface here.

## Recording

- Trigger timing tested with a photodiode or microphone, not assumed.
- Impedances noted. Bad channels noted while recording, not afterwards.
- Eye and mastoid channels included. Positions measured if you plan source analysis.
- Breaks. Drowsiness ruins alpha studies.
- Rest recording with eyes open and closed: three minutes that rescue many datasets.

## A default pipeline

| Step | Choice to start with |
|---|---|
| 1. Import, check triggers and positions | BIDS format |
| 2. High-pass, continuous | 0.1 Hz ERPs, 1 Hz copy for ICA |
| 3. Line noise | Spectral removal or notch |
| 4. Bad channels | Mark, interpolate later |
| 5. ICA on the 1 Hz copy | Remove eye and heart only |
| 6. Apply to the 0.1 Hz data | |
| 7. Interpolate, re-reference | Average, or your field's standard |
| 8. Epoch, reject remaining extremes | Report the number left per condition |
| 9. Measure as planned | |
| 10. Statistics across subjects | Cluster test or pre-set window |

Run it by script, never by hand. Look at the data after **every** step.

## Fallacies to check yourself against

Drawn from Nunez & Srinivasan's opening chapters {nunez 71} and Cohen's advice on practice {cohen 33}:

- There is a quiet reference.
- The source is under the biggest electrode.
- Filtering has no side effects.
- Coherence means communication.
- One rhythm has one function.
- More electrodes always help.
- A model that fits is a model that is true.
- The colour map shows the brain.

## Reporting

Reference, filters (type, edge, order, phase), sampling rate, rejected data, trials per condition, wavelet width, baseline, statistics with cluster settings, and code. If someone could not repeat it from your text, it is not finished.

<x-new>Checklists exist: the COBIDAS-MEEG guideline covers reporting for EEG and MEG research. Main free tools: EEGLAB, FieldTrip, Brainstorm (MATLAB) and MNE-Python.</x-new>

<x-key>**The best sentence in any EEG paper** is one that says what else could have caused the result, and how the authors ruled it out.</x-key>
`, [
['Which should be fixed before collecting data?', ['The colour of the plots', 'The main measure, window and region', 'The journal', 'The final sample mean'], 1, 'Decisions made after seeing the data inflate false positives.'],
['The EEG trigger is sent when the screen is told to draw. The real picture appears', ['At exactly that time', 'Later, by an amount you must measure', 'Earlier', 'It does not matter'], 1, 'Screens add tens of milliseconds, sometimes with jitter. Use a photodiode.'],
['Interpolating bad channels before ICA', ['Is ideal', 'Lowers the rank and can disturb ICA; do it afterwards', 'Increases information', 'Is required'], 1, 'An interpolated channel is a weighted sum of the others.']]);
})();
