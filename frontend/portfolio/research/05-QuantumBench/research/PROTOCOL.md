# Protocol

How does single-wire Pauli noise change fidelity and marked-state probability as circuit structure changes?

## Hypothesis

The longer multiwire toy amplitude-amplification circuit will lose fidelity faster than Bell preparation at fixed per-gate error.

## Methods

Evolve an ideal statevector and an exact density matrix under H, controlled-X, controlled phase, SWAP and toy oracle operations. After each stage independently apply a random nonidentity Pauli with total probability p on each operated wire. Sweep from 0 to 0.20. Use vector overlap for pure states and an expectation of the density matrix against the ideal state.

## Results

At error probability 0.10, ideal-state fidelities were 0.7633 for Bell preparation, 0.4516 for the three-qubit Fourier circuit and 0.1650 for four-qubit Grover search. Analytic noiseless probabilities matched the simulation in the tests.
