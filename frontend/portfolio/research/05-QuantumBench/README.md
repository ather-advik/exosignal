# QuantumBench

[Public source](https://github.com/ather-advik/quantumbench) · [Interactive workbench](https://ather-advik.github.io/quantumbench/)

How does single-wire Pauli noise change fidelity and marked-state probability as circuit structure changes?

At error probability 0.10, ideal-state fidelities were 0.7633 for Bell preparation, 0.4516 for the three-qubit Fourier circuit and 0.1650 for four-qubit Grover search. Analytic noiseless probabilities matched the simulation in the tests.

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
| Measured output | [Summary](results/summary.json) · [Figure](figures/noise-sweep.png) |
| Research | [Manuscript source](research/manuscript.tex) · [Print-ready HTML poster](research/poster.html) |
| Method | [Mathematics](MATHEMATICS.md) · [Data sources](DATA_SOURCES.md) · [Limitations](SCIENTIFIC_LIMITATIONS.md) |
| Verification | [Reproducibility](REPRODUCIBILITY.md) · [Project status](PROJECT_STATUS.md) |
| Learning | [Student guide](learning/GUIDE.md) · [Demo script](submission/DEMO.md) |

The code uses an MIT license. Dataset terms and attribution are listed separately. This is a public research pilot. Read the scientific limitations, data-source notes and contribution record before reusing its results.
