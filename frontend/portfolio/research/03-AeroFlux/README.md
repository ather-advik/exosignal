# AeroFlux

[Public source](https://github.com/ather-advik/aeroflux) · [Interactive workbench](https://ather-advik.github.io/aeroflux/)

How do section geometry and incidence affect lift, pressure, and a documented skin-friction efficiency proxy in attached flow?

Panel lift RMSE was 0.07576 and thin-airfoil lift RMSE was 0.01795 against the selected Ladson points. The skin-friction drag proxy had RMSE 0.002764. At five degrees the lift difference between 160 and 640 panels was 0.000407. The lowest proxy among the feasible sampled designs occurs at 1% camber, 8% thickness and 5 degrees, with CL 0.70446 under the stated constraints. The optimum is a grid and model outcome. Digitized upper-surface pressure RMSE was 0.0624 at 0 degrees and 0.2728 at 10 degrees against the separate Gregory and O'Reilly reference.

## Run

Use Python 3.12 in a project virtual environment. From this directory:

```sh
python -m pip install -r requirements.txt
python -m unittest discover -s tests -v
python experiments/run.py
python benchmarks/panels.py
```

Run `python -m http.server 8000 --bind 127.0.0.1 --directory frontend` and open [the local workbench](http://127.0.0.1:8000/). The committed results let the browser workbench run independently of the scientific dependencies.

| Resource | File |
|---|---|
| Measured output | [Summary](results/summary.json) · [Figure](figures/validation.png) |
| Research | [Manuscript source](research/manuscript.tex) · [Print-ready HTML poster](research/poster.html) |
| Method | [Mathematics](MATHEMATICS.md) · [Data sources](DATA_SOURCES.md) · [Limitations](SCIENTIFIC_LIMITATIONS.md) |
| Verification | [Reproducibility](REPRODUCIBILITY.md) · [Project status](PROJECT_STATUS.md) |
| Learning | [Student guide](learning/GUIDE.md) · [Demo script](submission/DEMO.md) |

The code uses an MIT license. Dataset terms and attribution are listed separately. This is a public research pilot. Read the scientific limitations, data-source notes and contribution record before reusing its results.
