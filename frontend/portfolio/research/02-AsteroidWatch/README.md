# AsteroidWatch

[Public source](https://github.com/ather-advik/asteroidwatch) · [Interactive workbench](https://ather-advik.github.io/asteroidwatch/)

How do source brightness, motion and pixel noise affect repeatable detection of linear tracks in difference images?

Registration recovered all input integer shifts in the 480 synthetic scenes. In the 8-count null condition, two-frame linking returned at least one false candidate in 9/24 scenes and four-frame linking returned false candidates in 0/24 (95% Wilson upper bound 13.8%). At 25 counts, 5 px/exposure and 8-count noise, recovery was 19/24 for two frames and 18/24 for four frames. On one Pan-STARRS cutout, recovery counts at 2, 4 and 8 times the background residual scale were 2/24, 9/24, 6/24, respectively.

## Run

Use Python 3.12 in a project virtual environment. From this directory:

```sh
python -m pip install -r requirements.txt
python -m unittest discover -s tests -v
python experiments/run.py
python benchmarks/tracklets.py
```

Run `python -m http.server 8000 --bind 127.0.0.1 --directory frontend` and open [the local workbench](http://127.0.0.1:8000/). The committed results let the browser workbench run independently of the scientific dependencies.

| Resource | File |
|---|---|
| Measured output | [Summary](results/summary.json) · [Figure](figures/injection-recovery.png) |
| Research | [Manuscript source](research/manuscript.tex) · [Print-ready HTML poster](research/poster.html) |
| Method | [Mathematics](MATHEMATICS.md) · [Data sources](DATA_SOURCES.md) · [Limitations](SCIENTIFIC_LIMITATIONS.md) |
| Verification | [Reproducibility](REPRODUCIBILITY.md) · [Project status](PROJECT_STATUS.md) |
| Learning | [Student guide](learning/GUIDE.md) · [Demo script](submission/DEMO.md) |

The code uses an MIT license. Dataset terms and attribution are listed separately. This is a public research pilot. Read the scientific limitations, data-source notes and contribution record before reusing its results.
