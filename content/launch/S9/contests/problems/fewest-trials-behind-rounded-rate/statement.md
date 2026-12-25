A wrestling coach's report shows how often a trainee's throw succeeds, rounded to `k` decimal places. It shows the whole number `p`, which stands for the rate `p / 10^k`.

The real counts were `m` successful throws out of `n` throws. The report rounds halves up. So it shows `p` exactly when `(2p - 1) / (2 · 10^k) ≤ m / n < (2p + 1) / (2 · 10^k)`.

**Find the fewest throws `n ≥ 1` that could give this report, and the `m` that goes with it.**

Write the function `fewestTrials(k, p)` (in Python and C: `fewest_trials`) that returns `n` and `m`.
