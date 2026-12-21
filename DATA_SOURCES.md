# Data sources

Public Kepler Q1 long-cadence PDCSAP FITS files from MAST, plus NASA Exoplanet Archive cumulative KOI dispositions and periods. The frozen manifest gives each ID, source URL, split and SHA-256 checksum. The S3 directories were used to find eligible targets. Q1 usable controls were selected from KIC groups 0007 through 0025, excluding cumulative KOIs. This geographically and instrumentally restricted subset is a convenience sample.

BSD-3-Clause (Astropy, NumPy, SciPy, scikit-learn), Matplotlib's PSF-derived license. The source license does not apply to the Kepler inputs. Credit NASA Kepler and MAST and review the archive's acknowledgment guidance before release.

- [NASA Exoplanet Archive KOI documentation](https://exoplanetarchive.ipac.caltech.edu/docs/Kepler_KOI_docs.html)
- [MAST bulk download documentation](https://archive.stsci.edu/missions-and-data/kepler/kepler-bulk-downloads)
- [Astropy BLS reference](https://docs.astropy.org/en/stable/timeseries/bls.html)
