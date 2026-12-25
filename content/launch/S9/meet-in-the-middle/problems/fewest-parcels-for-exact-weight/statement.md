Sunita works at a courier hub. A van has just left with an empty space that must be filled exactly: the load she adds must weigh **exactly** `t` grams. There are `n` parcels on the shelf, and parcel `i` weighs `w_i` grams. A parcel is either taken whole or left on the shelf.

Every parcel she takes needs its own entry in the register, so she wants as few parcels as possible.

**Find the smallest number of parcels whose total weight is exactly `t`.** If no set of parcels weighs exactly `t`, the answer is `-1`.

Write the function `fewestParcels(n, w, t)` (in Python and C: `fewest_parcels`) that returns this number.
