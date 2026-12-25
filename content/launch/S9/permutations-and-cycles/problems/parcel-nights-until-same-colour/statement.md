A godown in Surat has `n` shelves, and each shelf holds one parcel. Shelf `i` is painted colour `c[i]`. Every night all parcels move at the same time: the parcel on shelf `i` goes to shelf `p[i]`. The numbers `p[1..n]` are all different.

Look at the parcel that starts on shelf `i`. **For every `i`, find the smallest number of nights `t ≥ 1` after which this parcel stands on a shelf with the same colour as shelf `i`.** The starting shelf itself counts when the parcel comes back to it.

Write the function `returnTimes(n, p, c)` (in Python and C: `return_times`) that returns the `n` answers in the order of the shelves.
