# Data sources

The primary reference is the 80-grit tripped Ladson NACA 0012 force series at Mach 0.15 and Reynolds number 6 million. The unmodified TMR table is under data/. The solver uses a sharp trailing-edge closed polynomial and a unit reference chord. Gregory and O'Reilly digitized upper-surface pressure is a separate comparison at Reynolds number 2.88 million. The original TMR data and their checksums are retained.

NumPy uses BSD-3-Clause and Matplotlib uses a PSF-derived license. Comparison inputs are NASA/TMR data, with sources retained in their headers and here. The local code license applies to code. For public redistribution, retain archival attribution and confirm permissions for third-party digitizations or fetch them from TMR at build time.

- [NASA Turbulence Modeling Resource 2DN00](https://tmbwg.github.io/turbmodels/naca0012_val.html)
- [Ladson NASA TM-4074](https://ntrs.nasa.gov/citations/19880019495)
- [NASA Guide to Aerodynamics skin friction discussion](https://www.grc.nasa.gov/www/k-12/airplane/skinfr.html)
