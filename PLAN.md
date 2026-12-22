# EEG Atlas & Workbench: build plan

## Goal
One website that gives you a working understanding of all of EEG, from ion channels to clinical reading to BCI, by *doing* rather than only reading. It is built from your ten books, and every section links back to the exact PDF page it came from.

## What the original page does, and what was missing
`original-guide.html` (your starting page, kept unchanged) has 7 modules and 8 simulators. It is strong on physics and DSP. It has little or nothing on: reading a real EEG, normal variants, sleep and development, epilepsy syndromes, ICU EEG, evoked potentials in depth, statistics, machine learning practice, neural modelling, and practice/self-testing.

## Five ways to use the site
| Area | What it is for |
|---|---|
| **Learn** | 40 chapters in 6 parts. Short, dense explanations, figures you can manipulate, common traps, a quiz per chapter. |
| **Labs** | Every simulator in one gallery. They compute real results (real FFTs, real ICA, real inverse solutions), not drawings. |
| **Pattern atlas** | An EEG viewer with 66 synthesised patterns. Change montage, filters, sensitivity and timebase; click for a scalp map; filter by what you see. |
| **Practice** | Unlabelled EEG pages to identify, quizzes, and spaced-repetition flashcards. |
| **Look up** | Glossary, formula sheet, method chooser, and a search across all ten books that opens the PDF at the right page. |

## Curriculum
1. **Foundations**: what EEG is; neurons to currents; rhythms; volume conduction; global dynamics; MEG
2. **Recording**: electrodes and amplifiers; digital EEG; polarity and montages; artifacts
3. **Reading EEG**: a reading method; normal waking; sleep; development; benign variants; epileptiform activity; seizures and syndromes; encephalopathy, focal lesions and coma
4. **Clinical applications**: ICU monitoring; evoked potentials; intraoperative monitoring; intracranial EEG; polysomnography; drugs, dementia and psychiatry
5. **Signal analysis**: maths toolkit; Fourier and spectra; filtering; time-frequency; wavelets; ERPs and ERD; nonlinear and parametric methods; PCA/ICA; connectivity; statistics
6. **Inference and engineering**: source imaging; beamformers and MUSIC; machine learning; BCI; neural models; designing a study end to end

## Which book feeds what
| Book | Main use |
|---|---|
| Stern & Engel, *Atlas of EEG Patterns* | Pattern atlas, variants, epileptiform chapters |
| Schomer & Lopes da Silva, *Niedermeyer's* | All clinical chapters, neonatal, HFOs, seizure prediction, rhythms |
| Ebersole, *Current Practice* | Generators and voltage fields, ICU, EPs, IOM, sleep, intracranial |
| Tatum, *Handbook of EEG Interpretation* | Reading method, status, PSG and IOM examples |
| Nunez & Srinivasan, *Electric Fields of the Brain* | Volume conduction, spatial scales, standing waves, coherence |
| Ilmoniemi & Sarvas, *Brain Signals* | MEG, forward/inverse problem, beamformers, MUSIC, ICA |
| Cohen, *MATLAB for Brain and Cognitive Scientists* | Spectra, time-frequency, permutation statistics, models |
| Fugal, *Conceptual Wavelets* | Wavelets |
| Sanei & Chambers, *EEG Signal Processing* | AR models, BSS, ERPs, chaos, BCI |
| Siuly et al., *EEG Signal Analysis and Classification* | Classification, validation, datasets |

## Rules for content
- Written in original words. No scanned figures or copied passages; all EEG shown is synthesised.
- Source chips open the PDF at the page when the PDFs are in this folder; elsewhere they are plain page references.
- The books date from 2006 to 2019. Where practice has since changed (for example ICU terminology), an "Since the books" note says so and is marked as not coming from them.
- For learning, not for diagnosing patients.

## Technical choices
- Plain HTML, CSS and JavaScript. No build step, no server, no account: open `index.html`.
- Progress, quiz scores and flashcards are saved in the browser.
- Dark theme carried over from your page, plus a light theme for long reading.

## Build order
1. DSP core and EEG synthesiser (with numerical checks)
2. App shell, reader, search
3. Labs
4. Pattern atlas and practice
5. Chapters, quizzes, glossary, formulas
6. Book page index
7. Test in browser at desktop and phone sizes; check every link, lab and pattern
