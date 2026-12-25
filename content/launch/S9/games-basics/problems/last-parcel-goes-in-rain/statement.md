Two loaders, Ravi and Sunil, empty a pile of `n` parcels. They take turns and Ravi starts. In one turn a loader lifts at least `1` and at most `k` parcels. The last parcel must be delivered in the rain, so **the loader who lifts the last parcel loses**. Both play as well as they can.

**For each pile, find how many parcels Ravi should lift in his first turn so that he surely wins.** If no first turn lets him surely win, the answer is `0`.

Write the function `bestTake(n, k)` (in Python and C: `best_take`).
