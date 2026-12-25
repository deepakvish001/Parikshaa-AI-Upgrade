For Diwali, `n` crackers are fixed along a straight rope. Cracker `i` is at position `x` and has spark reach `r`. When it bursts, its sparks fly only forward, with the wind: every cracker at a position in `(x, x + r]` catches fire and bursts too, and throws its own sparks.

You have at most `m` matchsticks. Each matchstick lights one cracker of your choice. Before the show you may add extra powder: choose one whole number `B ≥ 0`, and the reach of **every** cracker becomes `r + B`.

**Find the smallest `B` for which all crackers can burst.**

Write the function `extraPowder(m, x, r)` (in Python and C: `extra_powder`).
