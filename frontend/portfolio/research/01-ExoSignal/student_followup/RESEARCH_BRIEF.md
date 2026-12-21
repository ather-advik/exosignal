# ExoSignal: detrending-window sensitivity study

## Research question

How sensitive are transit-period recovery and false alarms to the running-median detrending window in the existing ExoSignal Kepler Q1 experiment?

## Why this test matters

The baseline uses a 73-cadence median to remove slow brightness variation. A shorter window may remove more stellar variation but can also distort a transit. A longer window may preserve transits but leave more background variation. This follow-up compares 37, 73 and 145 cadences. These values were suggested by the assistant before the runs; no student prediction was recorded before execution.

## Design and provenance

The analysis used the frozen manifest of 24 public Kepler Q1 control stars (9 train, 6 calibration, 9 test) and four separately inspected catalog cases. Each control star produced six injection and six null trials at each of 0, 500 and 2,000 ppm added noise. The source script uses the same seed (6107), simulated transit distribution, candidate-period grid, classification features and success rule across the three window settings. Each setting re-fits the logistic model on training stars and re-estimates both thresholds from calibration nulls. The only source-code change was `median_filter(..., size=WINDOW, ...)` in `src/exosignal.py`; source snapshots are preserved with each run.

The Codex assistant executed all three runs on 2026-12-21. The 73-cadence metrics exactly matched the previously saved metrics. The assistant also generated this report. A student's own prediction, execution, review and interpretation remain to be documented separately.

## Complete held-out comparison

| Window | Noise | Method | Correct / 54 | Flags | Precision | Recall (95% interval) | Null alarms / 54 |
|---:|---:|---|---:|---:|---:|---|---:|
| 73 | 0 | BLS | 36/54 | 36 | 100.0% | 66.7% (55.5-79.6%) | 0/54 |
| 73 | 0 | BLS + logistic | 45/54 | 45 | 100.0% | 83.3% (74.1-92.6%) | 0/54 |
| 73 | 500 | BLS | 13/54 | 13 | 100.0% | 24.1% (13.0-37.0%) | 0/54 |
| 73 | 500 | BLS + logistic | 25/54 | 27 | 92.6% | 46.3% (29.6-63.0%) | 0/54 |
| 73 | 2000 | BLS | 0/54 | 0 | undefined | 0.0% (0.0-0.0%) | 0/54 |
| 73 | 2000 | BLS + logistic | 1/54 | 2 | 50.0% | 1.9% (0.0-5.6%) | 0/54 |
| 37 | 0 | BLS | 50/54 | 58 | 86.2% | 92.6% (87.0-98.1%) | 6/54 |
| 37 | 0 | BLS + logistic | 48/54 | 48 | 100.0% | 88.9% (79.6-98.1%) | 0/54 |
| 37 | 500 | BLS | 24/54 | 24 | 100.0% | 44.4% (29.6-59.3%) | 0/54 |
| 37 | 500 | BLS + logistic | 27/54 | 32 | 84.4% | 50.0% (35.1-64.8%) | 4/54 |
| 37 | 2000 | BLS | 3/54 | 3 | 100.0% | 5.6% (1.9-11.1%) | 0/54 |
| 37 | 2000 | BLS + logistic | 3/54 | 14 | 21.4% | 5.6% (1.9-11.1%) | 4/54 |
| 145 | 0 | BLS | 16/54 | 16 | 100.0% | 29.6% (20.3-38.9%) | 0/54 |
| 145 | 0 | BLS + logistic | 9/54 | 9 | 100.0% | 16.7% (9.3-25.9%) | 0/54 |
| 145 | 500 | BLS | 0/54 | 0 | undefined | 0.0% (0.0-0.0%) | 0/54 |
| 145 | 500 | BLS + logistic | 1/54 | 1 | 100.0% | 1.9% (0.0-5.6%) | 0/54 |
| 145 | 2000 | BLS | 0/54 | 0 | undefined | 0.0% (0.0-0.0%) | 0/54 |
| 145 | 2000 | BLS + logistic | 0/54 | 0 | undefined | 0.0% (0.0-0.0%) | 0/54 |

`Correct` means a flag whose highest-scoring period is within 3% of the injected period. Precision divides correct recoveries by all flags, so wrong-period injection flags also reduce it. Null alarms count flags on the 54 no-injection trials at each noise level. Undefined precision means there were no flags. The 95% intervals resample whole held-out stars with the fitted model and thresholds fixed. A 0-0 interval for observed null alarms is a limitation of this small, fixed sample; it is not evidence that population false-alarm risk is zero.

## Main findings

- At 500 ppm, shortening the window from 73 to 37 raised BLS correct recoveries from 13/54 to 24/54 and logistic correct recoveries from 25/54 to 27/54. The logistic method also produced four null alarms with the 37-cadence window, versus zero with 73 cadences; its precision fell from 25/27 (92.6%) to 27/32 (84.4%).
- At 0 ppm, 37-cadence BLS reached 50/54 correct recoveries but produced six null alarms. The corresponding logistic method reached 48/54 with no observed null alarms.
- At 2,000 ppm, the 37-cadence logistic method recovered only 3/54 periods, flagged 14 trials, and produced four null alarms. No setting was reliable at this noise level.
- The 145-cadence window sharply reduced sensitivity: at 500 ppm the logistic method recovered 1/54, and BLS recovered 0/54.

## Interpretation and limits

The result demonstrates substantial preprocessing sensitivity. A 37-cadence window can increase recovery in this fixed experiment, but the accompanying false alarms and lower precision prevent a simple claim that it is better. The 145-cadence window appears too long for these selected light curves and settings. Mechanisms such as removal of stellar variability or distortion of transits are plausible explanations, not established by this comparison alone.

The same nine held-out stars, one Kepler quarter, selected control identifiers and simulated transit shapes are reused across settings. Differences are paired but no paired uncertainty interval or independent-star replication was computed, so small differences such as 27 versus 25 correct recoveries should not be called significant. The work does not classify new planets. The original limitation record in `../SCIENTIFIC_LIMITATIONS.md` remains applicable.

## Reproduction files

- `comparison.csv`: all 18 metric rows and numerical intervals.
- `run_metadata.json`: software operator, source and manifest hashes, Python version.
- `window_37/`, `window_73/`, `window_145/`: exact source snapshots, verified-input log, test log, run log, per-trial CSV, summary JSON and figure.
- Original source: `../src/exosignal.py`, `../experiments/run.py`, `../data/manifest.json`, `../DATA_SOURCES.md`.

## MIT use

This is a research artifact and a starting point for a student's own inquiry, not evidence that the student performed these runs. The optional MIT Research Supplement requests a questionnaire about the applicant's experience, an abstract or poster PDF if available, and a recommendation from a research mentor. Before submission, the student should independently reproduce the analysis, record a personally chosen next question and prediction before seeing its outcome, execute that work, write the final interpretation in their own words, and have an appropriate mentor review the contribution. See `CONTRIBUTION_RECORD.md` and [MIT's current guidance](https://mitadmissions.org/apply/firstyear/portfolios-additional-material/).
