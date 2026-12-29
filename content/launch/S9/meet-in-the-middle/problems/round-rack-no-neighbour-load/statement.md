There are `n` shelves, numbered `1` to `n` around a circle. Each holds one parcel, and the parcel on shelf `i` weighs `w_i` grams.

You may **never take parcels from two neighbouring shelves**. Shelves `i` and `i+1` are neighbours, and shelf `n` is also a neighbour of shelf `1`. The total weight taken can be at most `c` grams.

**Find the largest total weight you can take.** You may take nothing, which gives `0`.

Write the function `bestLoad(n, w, c)` (in Python and C: `best_load`) that returns this weight.
