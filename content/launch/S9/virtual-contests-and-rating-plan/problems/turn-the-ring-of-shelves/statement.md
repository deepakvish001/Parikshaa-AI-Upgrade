A sorting ring has `n` places around a circle, numbered 1 to `n`; place `n` is next to place 1. There are `n` shelves on the ring, one parcel on each. The parcel on shelf `i` belongs to the door at place `d[i]`. Several parcels may belong to the same door.

Before unloading, you turn the whole ring by `s` places, with `0 ≤ s < n`. Then shelf `i` stands at place `((i - 1 + s) mod n) + 1`. After that each parcel is carried from its shelf to its door along the circle, by the shorter way round. One place to the next is 1 step.

**Choose `s` so that the total number of steps over all parcels is smallest.** If several values of `s` give the same total, take the smallest one.

Write the function `bestTurn(n, d)` (in Python and C: `best_turn`) that returns the total and `s`.
