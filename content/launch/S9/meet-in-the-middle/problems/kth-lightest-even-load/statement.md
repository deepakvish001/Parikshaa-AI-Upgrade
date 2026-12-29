There are `n` parcels, and parcel `i` weighs `w_i` grams. A trial load is a set with an **even number** of parcels. The empty load, with `0` parcels, is also a trial.

List **every** such set exactly once, from the lightest total weight to the heaviest. Two different sets are two different trials, even when their weights are equal.

**Find the total weight of the `k`-th trial in this order.**

Write the function `kthLoad(n, k, w)` (in Python and C: `kth_load`) that returns this weight.
