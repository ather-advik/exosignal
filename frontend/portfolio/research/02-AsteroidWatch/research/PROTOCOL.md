# Protocol

How do source brightness, motion and pixel noise affect repeatable detection of linear tracks in difference images?

## Hypothesis

Requiring four consistent positions will reduce clutter associations at the cost of missing some faint or slow injected sources.

## Methods

Generate 24 independent scenes per condition on 96 by 96 pixels. Test peak amplitudes 14, 25 and 45 counts at 0.85, 2.2 and 5 px per exposure with noise 4 or 8 counts RMS. Run nulls at both noise levels. Align translations by normalized-window cross-correlation of filtered frames and subtract an aligned temporal median. Use a Gaussian detection filter, robust scale, local maxima and a cosmic-ray heuristic. Compare endpoint-only links against links with two required intermediate detections. Accept a recovery within two pixels of injected truth in every frame. Report two-sided Wilson intervals for scene-level fractions.

## Results

Registration recovered all input integer shifts in the 480 synthetic scenes. In the 8-count null condition, two-frame linking returned at least one false candidate in 9/24 scenes and four-frame linking returned false candidates in 0/24 (95% Wilson upper bound 13.8%). At 25 counts, 5 px/exposure and 8-count noise, recovery was 19/24 for two frames and 18/24 for four frames. On one Pan-STARRS cutout, recovery counts at 2, 4 and 8 times the background residual scale were 2/24, 9/24, 6/24, respectively.
