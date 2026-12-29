There are `n` parcels, and parcel `i` is worth `v_i` rupees. You also get a list of `m` **clashing pairs**: parcels that must not travel together.

You may pick any set of parcels, as long as the set contains **no clashing pair**. Space is not a problem.

**Find the largest total value of such a set, and the number of different sets that reach this value.** Two sets are different if one contains a parcel that the other does not.

Write the function `bestTruck(n, v, pairs)` (in Python and C: `best_truck`) that returns the value and the number of sets.
