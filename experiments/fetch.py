"""Build or verify a frozen manifest of public Kepler Q1 files."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import csv
import hashlib
import io
import json
from pathlib import Path
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

from astropy.io import fits
import numpy as np


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "data" / "manifest.json"
ARCHIVE = "https://archive.stsci.edu/missions/kepler/lightcurves/"
S3 = "https://stpubdata.s3.amazonaws.com/"
STAMP = "2009166043257"


def get(url):
    with urllib.request.urlopen(url, timeout=35) as response:
        return response.read()


def tap(sql):
    query = urllib.parse.urlencode({"query": sql, "format": "csv"})
    url = "https://exoplanetarchive.ipac.caltech.edu/TAP/sync?" + query
    return list(csv.DictReader(io.StringIO(get(url).decode()))), url


def source(kic):
    target = str(kic).zfill(9)
    name = f"kplr{target}-{STAMP}_llc.fits"
    return ARCHIVE + f"{target[:4]}/{target}/{name}", name


def obtain(entry):
    target = entry["kic"]
    url, name = source(target)
    dest = ROOT / "data" / "raw" / name
    try:
        data = dest.read_bytes() if dest.exists() else get(url)
        digest = hashlib.sha256(data).hexdigest()
        if entry.get("sha256", digest) != digest:
            raise ValueError(f"checksum mismatch: {name}")
        with fits.open(io.BytesIO(data), memmap=False) as hdus:
            table = hdus[1].data
            keep = (table["SAP_QUALITY"] == 0) & np.isfinite(table["PDCSAP_FLUX"])
            if hdus[0].header["KEPLERID"] != target or keep.sum() < 900:
                raise ValueError(f"wrong target or insufficient good cadences: {name}")
        if not dest.exists():
            dest.write_bytes(data)
        return {**entry, "url": url, "file": name, "sha256": digest}
    except Exception as error:
        if not entry.get("optional"):
            raise
        print(f"Skipped {target}: {error}", flush=True)
        return None


def build():
    known, catalog_url = tap("select kepid,kepoi_name,koi_period,koi_disposition,"
                             "koi_fpflag_nt,koi_fpflag_ss,koi_fpflag_co,koi_fpflag_ec "
                             "from cumulative where kepid between 700000 and 2599999 "
                             "or kepid=8191672 or kepid=10666592 or kepid=11075737")
    kois = {int(row["kepid"]) for row in known}
    # Scope selection by archived identifiers before inspecting detection outcomes.
    listings = [S3 + f"?list-type=2&delimiter=%2F&prefix=kepler%2Fpublic%2Flightcurves%2F{prefix:04d}%2F"
                for prefix in range(7, 26)]
    with ThreadPoolExecutor(max_workers=8) as pool:
        pages = list(pool.map(get, listings))
    ids = [int(item[0].text.rstrip("/").rsplit("/", 1)[-1])
           for page in pages for item in ET.fromstring(page).findall("{*}CommonPrefixes")]
    eligible = sorted(kic for kic in ids if kic not in kois)
    if len(eligible) < 24:
        raise ValueError(f"only {len(eligible)} non-KOI control targets available")
    chosen = np.random.default_rng(2718).permutation(eligible)[:40]
    with ThreadPoolExecutor(max_workers=10) as pool:
        found = list(pool.map(obtain, ({"kic": int(k), "optional": True} for k in chosen)))
    controls = [entry for entry in found if entry][:24]
    if len(controls) < 24:
        raise ValueError(f"only {len(controls)} usable controls")
    for index, item in enumerate(controls):
        item.pop("optional")
        item["split"] = "train" if index < 9 else "calibration" if index < 15 else "test"
    planets = [row for row in known if int(row["kepid"]) in (8191672, 10666592)
               and row["koi_disposition"] == "CONFIRMED"
               and 0.66 < float(row["koi_period"]) < 7.4]
    # Select labeled short-period false positives by catalog order, before BLS.
    impostors = sorted((row for row in known if row["koi_disposition"] == "FALSE POSITIVE"
                        and 0.66 < float(row["koi_period"]) < 7.4),
                       key=lambda row: (row["koi_fpflag_ss"] != "1", int(row["kepid"])))
    cases = []
    for row in planets + impostors:
        if row["koi_disposition"] == "FALSE POSITIVE" and len(cases) >= len(planets) + 2:
            break
        if any(entry["kic"] == int(row["kepid"]) for entry in cases):
            continue
        result = obtain({"kic": int(row["kepid"]), "split": "case", "catalog": row,
                         "optional": True})
        if result:
            result.pop("optional")
            cases.append(result)
    if {entry["catalog"]["koi_disposition"] for entry in cases} != {"CONFIRMED", "FALSE POSITIVE"}:
        raise ValueError("need both confirmed and false-positive archive examples")
    return {"catalog_query": catalog_url, "control_listings": listings,
            "files": controls + cases}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--initialize", action="store_true", help="create a new sample manifest")
    args = parser.parse_args()
    (ROOT / "data" / "raw").mkdir(parents=True, exist_ok=True)
    if args.initialize:
        if MANIFEST.exists():
            raise SystemExit("manifest already exists")
        MANIFEST.write_text(json.dumps(build(), indent=2) + "\n", encoding="utf-8")
    else:
        entries = json.loads(MANIFEST.read_text())["files"]
        with ThreadPoolExecutor(max_workers=8) as pool:
            list(pool.map(obtain, entries))
        print(f"Verified {len(entries)} public FITS files.")


if __name__ == "__main__":
    main()
