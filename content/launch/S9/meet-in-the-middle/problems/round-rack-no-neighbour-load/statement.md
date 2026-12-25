A godown keeps its heavy parcels on a round rack with `n` shelves, numbered `1` to `n` around the circle. Each shelf holds one parcel, and the parcel on shelf `i` weighs `w_i` grams.

The rack must stay balanced while it is emptied, so the loader may **never take parcels from two neighbouring shelves**. Shelves `i` and `i+1` are neighbours, and shelf `n` is also a neighbour of shelf `1`. The truck can carry at most `c` grams.

**Find the largest total weight the loader can put on the truck.** He may take nothing, which gives `0`.

Write the function `bestLoad(n, w, c)` (in Python and C: `best_load`) that returns this weight.
