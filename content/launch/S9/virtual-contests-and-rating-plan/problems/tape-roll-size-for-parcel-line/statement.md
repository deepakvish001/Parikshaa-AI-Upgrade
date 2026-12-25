A packing line seals `n` parcels in a fixed order. Parcel `i` needs `a[i]` metres of tape in one piece. You choose one whole number `L`, the length of every tape roll. `L` must be at least the largest `a[i]`.

The first roll is loaded before parcel 1. If the tape left on the roll is enough for the next parcel, it is used. If not, the rest of the roll is thrown away and a new roll is loaded. Parcels are never reordered.

A roll of length `L` costs `L + F` rupees. The roll holder must also be built for this size and costs `H × L` rupees once. So with `r` rolls the total is `r × (L + F) + H × L`.

**Find the smallest total, and the smallest `L` that gives it.**

Write the function `bestRoll(n, F, H, a)` (in Python and C: `best_roll`) that returns the two numbers.
