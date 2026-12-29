There are `n` shelves, each with one parcel of one colour. Every night all parcels move at the same time: the parcel on shelf `i` goes to shelf `p[i]`. The numbers `p[1..n]` are all different. In the first evening the parcel on shelf `i` has colour `c[i]`.

Only colours can be seen. The shelves **look the same** when every shelf holds a parcel of the colour it held in the first evening. It need not be the same parcel.

**Find the smallest number of nights `t ≥ 1` after which the shelves look the same.** The number can be huge, so return it modulo `1000000007`.

Write the function `sameLook(n, p, c)` (in Python and C: `same_look`) that returns this value.
