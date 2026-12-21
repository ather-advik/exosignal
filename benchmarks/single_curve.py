"""Time an archive search without including disk I/O or plotting."""
import json
from pathlib import Path
import statistics
import sys
import time

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))
from exosignal import flatten, read_curve, search

entry = json.loads((ROOT / "data" / "manifest.json").read_text())["files"][0]
t, flux, dy = read_curve(ROOT / "data" / "raw" / entry["file"])
y = flatten(t, flux)
search(t, y, dy)
elapsed = []
for _ in range(10):
    start = time.perf_counter()
    search(t, y, dy)
    elapsed.append((time.perf_counter() - start) * 1000)
print(json.dumps({"cadences": len(t), "repetitions": 10,
                  "median_ms": statistics.median(elapsed), "min_ms": min(elapsed),
                  "max_ms": max(elapsed)}, indent=2))
