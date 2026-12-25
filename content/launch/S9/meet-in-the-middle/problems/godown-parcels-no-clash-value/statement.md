A godown has `n` parcels to send today, and parcel `i` is worth `v_i` rupees. Some parcels must not travel together: a battery and a tin of thinner, for example. The godown has a list of `m` such **clashing pairs**.

One truck goes out. The manager may put any set of parcels on it, as long as the set contains **no clashing pair**. Space is not a problem.

**Find the largest total value of such a set, and the number of different sets that reach this value.** Two sets are different if one contains a parcel that the other does not.

Write the function `bestTruck(n, v, pairs)` (in Python and C: `best_truck`) that returns the value and the number of sets.
