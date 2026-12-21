# Protocol

Under which noise conditions do weighted BLS and a supervised BLS re-ranker recover injected transit periods on unseen Kepler targets?

## Hypothesis

Re-ranking on periodic structure and phase coverage will improve period recovery at intermediate added noise. Both methods will lose sensitivity under the highest noise condition.

## Methods

Use 24 control stars in disjoint 9/6/9 training, calibration and test partitions. Separately inspect four labeled KOIs. Keep finite quality-zero cadences, divide by median flux and detrend gap-separated segments with a 73-cadence median. Inject trapezoids at randomized periods from 0.8 to 7.0 days, durations from 0.075 to 0.16 days, and log-uniform depths from 140 to 2,400 ppm. For each star, noise setting and repeat, produce a null and an injection with independent white-noise draws. Search 0.65–7.5 days over three candidate durations. Fit a scaled logistic classifier on six BLS summaries using training stars and tune both cuts at the conservative 95th percentile of null calibration scores. Measure a correct flag only when the top BLS period differs from injected truth by less than 3%. Resample whole held-out stars for 1,000 percentile intervals, conditional on fixed cuts and trained parameters.

## Results

At 0 and 500 ppm, BLS recovered 36/54 and 13/54 periods. Logistic re-ranking recovered 45/54 and 25/54, with 100% and 92.6% precision. At 2,000 ppm it recovered 1/54 with 50% precision, while BLS produced zero flags. Neither method flagged a null in the held-out sample. In the archive cases, KIC 8191672 yielded 3.552 days versus the 3.548-day catalog value. The 0.798-day peak for KIC 1433962 shows an approximately half-period alias of the false-positive KOI.
