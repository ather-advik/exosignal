# Protocol

How do section geometry and incidence affect lift, pressure, and a documented skin-friction efficiency proxy in attached flow?

## Hypothesis

Panel refinement will stabilize computed lift and reduce spurious pressure drag. A finite-thickness panel model may capture trends absent from thin-airfoil theory, but external validation is needed for accuracy.

## Methods

Generate cosine-spaced closed sections using a four-digit camber line and thickness curve. Use constant-strength sources to enforce zero normal velocity on each panel and a uniform vortex sheet to satisfy the trailing-edge Kutta condition. Integrate Bernoulli pressure to obtain lift and moment. Evaluate 40 to 640 panels at five degrees. Compare 160-panel lift and flat-plate skin drag with Ladson 80-grit data at absolute incidence at most 10.2°. Compare against thin-airfoil lift 2π alpha. Sweep 300 states with a 40% chord camber station. Minimize skin-drag proxy across sampled incidences from 0 to 5 degrees under lift and moment constraints.

## Results

Panel lift RMSE was 0.07576 and thin-airfoil lift RMSE was 0.01795 against the selected Ladson points. The skin-friction drag proxy had RMSE 0.002764. At five degrees the lift difference between 160 and 640 panels was 0.000407. The lowest proxy among the feasible sampled designs occurs at 1% camber, 8% thickness and 5 degrees, with CL 0.70446 under the stated constraints. The optimum is a grid and model outcome. Digitized upper-surface pressure RMSE was 0.0624 at 0 degrees and 0.2728 at 10 degrees against the separate Gregory and O'Reilly reference.
