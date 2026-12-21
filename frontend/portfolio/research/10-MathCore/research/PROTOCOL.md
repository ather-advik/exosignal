# Protocol

When do familiar numerical error indicators track the true error, and when can they be misleading?

## Hypothesis

Richardson extrapolation will be useful for a resolved smooth integrand but can miss an unresolved narrow peak. Small backward residuals can coexist with large forward error.

## Methods

Implement bisection, Simpson with paired grids, RK4, golden-section search, backward residual and Welford variance. Compare with known analytical values and SciPy APIs. Measure forward and backward errors on Hilbert systems and test an off-grid narrow Gaussian.

## Results

Bisection enclosed sqrt(2) with half-width 5.82e-11. With eight base intervals, the narrow Gaussian integral error was about 0.01315 while the grid estimate was 1.26e-5. The order-12 Hilbert solve showed forward infinity error 0.276 with backward residual about 6.40e-17.
