# Protocol

How do prescribed field geometry and numerical integration change apparent particle confinement in a simplified magnetic mirror?

## Hypothesis

Boris stepping will preserve kinetic energy for static magnetic-only paths. Higher-pitch trajectories are likelier to mirror before the bounds.

## Methods

Compare Euler, RK4 and Boris across four timesteps in a uniform field. Sweep four mirror coefficients and five pitch angles using Boris with an axial escape threshold of seven and finite time cap. Compare with the first-invariant adiabatic mirror criterion.

## Results

At step 0.08 in a uniform field, maximum relative energy drift was 7.35 for Euler, 9.04e-7 for RK4 and 1.11e-15 for Boris. Eight of twenty trajectories did not escape before the cap, and the discrete escape classifications agreed with the simple mirror criterion in all twenty cases.
