# ExoSignal

[Public source](https://github.com/ather-advik/exosignal) · [Interactive workbench](https://ather-advik.github.io/exosignal/)

[Browse the combined AstraForge Labs portfolio](https://ather-advik.github.io/exosignal/portfolio/).

Under which noise conditions do weighted BLS and a supervised BLS re-ranker recover injected transit periods on unseen Kepler targets?

At 0 and 500 ppm, BLS recovered 36/54 and 13/54 periods. Logistic re-ranking recovered 45/54 and 25/54, with 100% and 92.6% precision. At 2,000 ppm it recovered 1/54 with 50% precision, while BLS produced zero flags. Neither method flagged a null in the held-out sample. In the archive cases, KIC 8191672 yielded 3.552 days versus the 3.548-day catalog value. The 0.798-day peak for KIC 1433962 shows an approximately half-period alias of the false-positive KOI.

## Run

Use Python 3.12 in a project virtual environment. From this directory:

```sh
python -m pip install -r requirements.txt
python experiments/fetch.py
python -m unittest discover -s tests -v
python experiments/run.py
python benchmarks/single_curve.py
```

Run `python -m http.server 8000 --bind 127.0.0.1 --directory frontend` and open [the local workbench](http://127.0.0.1:8000/). The committed results let the browser workbench run independently of the scientific dependencies.

| Resource | File |
|---|---|
| Measured output | [Summary](results/summary.json) · [Figure](figures/noise-recovery.png) |
| Research | [Manuscript source](research/manuscript.tex) · [Print-ready HTML poster](research/poster.html) |
| Method | [Mathematics](MATHEMATICS.md) · [Data sources](DATA_SOURCES.md) · [Limitations](SCIENTIFIC_LIMITATIONS.md) |
| Verification | [Reproducibility](REPRODUCIBILITY.md) · [Project status](PROJECT_STATUS.md) |
| Learning | [Student guide](learning/GUIDE.md) · [Demo script](submission/DEMO.md) |

## Detrending-window follow-up

An assistant-executed sensitivity study compared 37, 73 and 145-cadence median windows on the same frozen Kepler Q1 sample. At 500 ppm, the 37-cadence window increased logistic correct recoveries to 27/54 from 25/54 at 73 cadences, while adding four null alarms and reducing precision from 92.6% to 84.4%. The 145-cadence setting recovered 1/54. See the [research brief](student_followup/RESEARCH_BRIEF.md), [one-page abstract](student_followup/EXOSIGNAL_RESEARCH_ABSTRACT.pdf), [full metric table](student_followup/comparison.csv) and [contribution record](student_followup/CONTRIBUTION_RECORD.md). These runs do not establish a student's independent research contribution.

The code uses an MIT license. Dataset terms and attribution are listed separately. This is a public research pilot. Read the scientific limitations, data-source notes and contribution record before reusing its results.
