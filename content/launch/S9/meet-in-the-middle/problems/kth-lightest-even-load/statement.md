Farida tests a new lift in a godown. She has `n` parcels, and parcel `i` weighs `w_i` grams. The lift has two trays that must hold the same **number** of parcels, so every trial load has an **even number** of parcels. The empty load, with `0` parcels, is also a trial.

She wants to try **every** such set of parcels exactly once, from the lightest total weight to the heaviest. Two different sets are two different trials, even when their weights are equal.

**Find the total weight of the `k`-th trial in this order.**

Write the function `kthLoad(n, k, w)` (in Python and C: `kth_load`) that returns this weight.
