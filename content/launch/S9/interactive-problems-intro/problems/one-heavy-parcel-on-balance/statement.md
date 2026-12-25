A courier hub has parcels `1` to `n` that should all weigh the same. **At most one of them is overfilled** and heavier than the rest. Maybe none is.

You have a two-pan balance. `weigh(a, b, m)` puts the `m` parcels `a, a+1, ..., a+m-1` on the left and the `m` parcels from `b` on the right. It returns `1` if the left pan is heavier, `-1` if the right pan is heavier and `0` if they are equal. The two groups must not share a parcel and must stay inside `1..n`.

**Find the overfilled parcel, or return 0 if there is none.** Let `q` be the smallest number with `3^q ≥ n + 1`. You may call `weigh` at most `q` times; a further call prints `Too many weighings` and stops the program. A call that breaks the rules prints `Bad weighing`.

Write the function `heavyParcel(n)` (in Python and C: `heavy_parcel`).
