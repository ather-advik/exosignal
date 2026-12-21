"""Fit on disjoint targets, calibrate thresholds, and evaluate held-out stars."""
import csv
import hashlib
from importlib.metadata import version
import json
from pathlib import Path
import sys

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))
from exosignal import flatten, read_curve, search, simulate


NOISE = (0, 500, 2000)
REPEATS = 6
FEATURES = ("score", "odd_even_sigma", "transits", "in_transit_count",
            "distinct_peak_ratio", "depth_ppm")
METHODS = ("BLS", "BLS + logistic")
SEED = 6107


def features(rows):
    return np.array([[np.log1p(max(0, row[key])) for key in FEATURES] for row in rows])


def threshold(scores):
    # Strictly above the 95th percentile, with a conservative discrete quantile.
    return float(np.quantile(scores, 0.95, method="higher"))


def summary(rows, method, cut):
    flag = np.array([row[method] > cut for row in rows])
    injected = np.array([row["true_period"] > 0 for row in rows])
    correct = np.array([row["correct_period"] for row in rows])
    tp = int(np.count_nonzero(flag & correct))
    return {
        "precision": tp / int(flag.sum()) if flag.any() else None,
        "recall": tp / int(injected.sum()),
        "false_alarm": int(np.count_nonzero(flag & ~injected)) / int((~injected).sum()),
        "tp": tp, "flags": int(flag.sum()), "injections": int(injected.sum()),
        "negative_examples": int((~injected).sum()),
    }


def evaluate(rows, method, cut):
    estimate = summary(rows, method, cut)
    targets = sorted({row["kic"] for row in rows})
    groups = [[row for row in rows if row["kic"] == target] for target in targets]
    rng = np.random.default_rng(193)
    samples = [summary([row for i in rng.integers(len(groups), size=len(groups))
                         for row in groups[i]], method, cut) for _ in range(1000)]
    for metric in ("precision", "recall", "false_alarm"):
        defined = [sample[metric] for sample in samples if sample[metric] is not None]
        estimate[metric + "_95"] = list(np.quantile(defined, [0.025, 0.975])) if defined else None
        estimate[metric + "_bootstrap_defined"] = len(defined)
    return estimate


def run():
    manifest = ROOT / "data" / "manifest.json"
    entries = json.loads(manifest.read_text())["files"]
    if len({entry["kic"] for entry in entries}) != len(entries):
        raise ValueError("a stellar target appears multiple times")
    rows, cases = [], []
    for entry in entries:
        path = ROOT / "data" / "raw" / entry["file"]
        if hashlib.sha256(path.read_bytes()).hexdigest() != entry["sha256"]:
            raise ValueError(f"checksum mismatch for {entry['file']}")
        base = read_curve(path)
        t, raw, err = base
        kic, split = entry["kic"], entry["split"]
        if split == "case":
            y = flatten(t, raw)
            best, trial = search(t, y, err)
            cases.append({**best, "kic": kic, "catalog": entry["catalog"],
                          "time": t.tolist(), "flux": y.tolist(),
                          "period_grid": trial.period.tolist(), "power": trial.power.tolist()})
            continue
        rng = np.random.default_rng([SEED, kic])
        for noise in NOISE:
            for _ in range(REPEATS):
                p = rng.uniform(0.8, 7.0)
                epoch = rng.uniform(0, p)
                dur = rng.uniform(0.075, 0.16)
                depth = np.exp(rng.uniform(np.log(140e-6), np.log(2400e-6)))
                for injection in (None, (p, epoch, dur, depth)):
                    flux, sigma = simulate(base, rng, noise, injection)
                    best, _ = search(t, flux, sigma)
                    rows.append({**best, "kic": kic, "split": split, "noise_ppm": noise,
                                 "true_period": p if injection else 0.0,
                                 "true_depth_ppm": depth * 1e6 if injection else 0.0,
                                 "correct_period": bool(injection and abs(best["period_d"] / p - 1) < 0.03)})
    train = [row for row in rows if row["split"] == "train"]
    calibration = [row for row in rows if row["split"] == "calibration" and not row["true_period"]]
    model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=500, random_state=SEED))
    model.fit(features(train), [row["correct_period"] for row in train])
    for row, probability in zip(rows + cases, model.predict_proba(features(rows + cases))[:, 1]):
        row["BLS"] = row["score"]
        row["BLS + logistic"] = float(probability)
    cuts = {method: threshold([row[method] for row in calibration]) for method in METHODS}
    metrics = []
    for noise in NOISE:
        test = [row for row in rows if row["split"] == "test" and row["noise_ppm"] == noise]
        for method in METHODS:
            metrics.append({"noise_ppm": noise, "method": method,
                            **evaluate(test, method, cuts[method])})
    result = {"metrics": metrics, "thresholds": cuts, "features": FEATURES,
              "split_targets": {split: [entry["kic"] for entry in entries if entry["split"] == split]
                                for split in ("train", "calibration", "test", "case")},
              "cases": cases, "seed": SEED, "repeats": REPEATS,
              "versions": {name: version(name) for name in
                           ("numpy", "scipy", "astropy", "scikit-learn", "matplotlib")}}
    for directory in ("results", "frontend", "figures"):
        (ROOT / directory).mkdir(exist_ok=True)
    with (ROOT / "results" / "trial_scores.csv").open("w", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)
    (ROOT / "results" / "summary.json").write_text(json.dumps(result, allow_nan=False) + "\n")
    (ROOT / "frontend" / "results.json").write_text(json.dumps(result, allow_nan=False) + "\n")
    graph(metrics)
    print(json.dumps({"trials": len(rows), "metrics": metrics,
                      "cases": [{key: case[key] for key in ("kic", "period_d", "depth_ppm", "catalog")}
                                for case in cases]}, indent=2))


def graph(metrics):
    fig, axes = plt.subplots(1, 3, figsize=(11, 3.7), sharey=True, layout="constrained")
    for ax, metric, title in zip(axes, ("recall", "precision", "false_alarm"),
                                 ("Period recovery recall", "Period recovery precision", "Null false alarms")):
        for j, method in enumerate(METHODS):
            selected = [row for row in metrics if row["method"] == method]
            positions = np.arange(len(selected)) + (j - 0.5) * 0.13
            for x, row in zip(positions, selected):
                interval = row[metric + "_95"]
                if interval is not None:
                    ax.vlines(x, *interval, color=f"C{j}", alpha=0.65)
            ax.plot(positions, [row[metric] for row in selected], "o", color=f"C{j}", label=method)
        ax.set(xticks=range(3), xticklabels=NOISE, ylim=(-0.04, 1.04),
               xlabel="Added white noise (ppm)", title=title)
        ax.grid(axis="y", alpha=0.22)
    axes[0].set_ylabel("Fraction (95% target bootstrap interval)")
    axes[1].legend(loc="lower left", fontsize=8)
    fig.savefig(ROOT / "figures" / "noise-recovery.png", dpi=180)
    plt.close(fig)


if __name__ == "__main__":
    run()
