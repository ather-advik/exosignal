import json
from pathlib import Path
import sys
import unittest

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))
from exosignal import flatten, phase, read_curve, search, simulate


class TransitTests(unittest.TestCase):
    def test_phase_wraps_symmetrically(self):
        np.testing.assert_allclose(phase(np.array([0, 0.9, 1.1, 2]), 1, 0),
                                   [0, -0.1, 0.1, 0], atol=1e-12)

    def test_gap_does_not_mix_trends(self):
        time = np.r_[np.arange(50) * .02, 4 + np.arange(50) * .02]
        np.testing.assert_allclose(flatten(time, np.r_[np.ones(50), np.ones(50) * 3]), 1)

    def test_seeded_period_and_approximate_depth(self):
        time = np.arange(0, 32, .02)
        base = (time, np.ones_like(time), np.full_like(time, 1e-4))
        flux, err = simulate(base, np.random.default_rng(4), 80, (2.17, .45, .13, .002))
        best, _ = search(time, flux, err)
        self.assertLess(abs(best["period_d"] - 2.17), .018)
        self.assertGreater(best["depth_ppm"], 1100)
        self.assertLess(best["depth_ppm"], 2300)

    def test_group_partition_and_archive_integration(self):
        entries = json.loads((ROOT / "data" / "manifest.json").read_text())["files"]
        self.assertEqual(len(entries), len(set(entry["kic"] for entry in entries)))
        for split, n in (("train", 9), ("calibration", 6), ("test", 9)):
            self.assertEqual(sum(entry["split"] == split for entry in entries), n)
        entry = next(e for e in entries if e["kic"] == 8191672 and e["split"] == "case")
        t, raw, dy = read_curve(ROOT / "data" / "raw" / entry["file"])
        best, _ = search(t, flatten(t, raw), dy)
        self.assertLess(abs(best["period_d"] / float(entry["catalog"]["koi_period"]) - 1), 0.025)


if __name__ == "__main__":
    unittest.main()
