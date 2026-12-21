# FusionLab

[Public source](https://github.com/ather-advik/fusionlab) · [Interactive workbench](https://ather-advik.github.io/fusionlab/)

How do prescribed field geometry and numerical integration change apparent particle confinement in a simplified magnetic mirror?

At step 0.08 in a uniform field, maximum relative energy drift was 7.35 for Euler, 9.04e-7 for RK4 and 1.11e-15 for Boris. Eight of twenty trajectories did not escape before the cap, and the discrete escape classifications agreed with the simple mirror criterion in all twenty cases.

## Run

Use Python 3.12 in a project virtual environment. From this directory:

```sh
python -m pip install -r requirements.txt
python -m unittest discover -s tests -v
python experiments/run.py
```

Run `python -m http.server 8000 --bind 127.0.0.1 --directory frontend` and open [the local workbench](http://127.0.0.1:8000/). The committed results let the browser workbench run independently of the scientific dependencies.

| Resource | File |
|---|---|
| Measured output | [Summary](results/summary.json) · [Figure](figures/particle-validation.png) |
| Research | [Manuscript source](research/manuscript.tex) · [Print-ready HTML poster](research/poster.html) |
| Method | [Mathematics](MATHEMATICS.md) · [Data sources](DATA_SOURCES.md) · [Limitations](SCIENTIFIC_LIMITATIONS.md) |
| Verification | [Reproducibility](REPRODUCIBILITY.md) · [Project status](PROJECT_STATUS.md) |
| Learning | [Student guide](learning/GUIDE.md) · [Demo script](submission/DEMO.md) |

The code uses an MIT license. Dataset terms and attribution are listed separately. This is a public research pilot. Read the scientific limitations, data-source notes and contribution record before reusing its results.
