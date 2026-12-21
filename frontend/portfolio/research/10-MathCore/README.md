# MathCore

[Public source](https://github.com/ather-advik/astraforge-mathcore) · [Interactive workbench](https://ather-advik.github.io/astraforge-mathcore/)

When do familiar numerical error indicators track the true error, and when can they be misleading?

Bisection enclosed sqrt(2) with half-width 5.82e-11. With eight base intervals, the narrow Gaussian integral error was about 0.01315 while the grid estimate was 1.26e-5. The order-12 Hilbert solve showed forward infinity error 0.276 with backward residual about 6.40e-17.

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
| Measured output | [Summary](results/summary.json) · [Figure](figures/numerical-stability.png) |
| Research | [Manuscript source](research/manuscript.tex) · [Print-ready HTML poster](research/poster.html) |
| Method | [Mathematics](MATHEMATICS.md) · [Data sources](DATA_SOURCES.md) · [Limitations](SCIENTIFIC_LIMITATIONS.md) |
| Verification | [Reproducibility](REPRODUCIBILITY.md) · [Project status](PROJECT_STATUS.md) |
| Learning | [Student guide](learning/GUIDE.md) · [Demo script](submission/DEMO.md) |

The code uses an MIT license. Dataset terms and attribution are listed separately. This is a public research pilot. Read the scientific limitations, data-source notes and contribution record before reusing its results.
