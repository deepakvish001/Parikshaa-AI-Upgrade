A godown has one long shelf. `n` parcels are stacked on it. Parcel `i` belongs to firm `f_i` and covers the shelf from the mark `l_i` cm up to the mark `r_i` cm, so it takes `r_i - l_i` cm. Parcels can lie on top of each other, even parcels of the same firm.

The inspector checks a part of the shelf only if parcels of **at least `k` different firms** lie over it. Ten parcels of one firm still count as one firm.

**Find the total length of the shelf that the inspector checks.** It may be in several separate pieces.

Write the function `sharedLength(parcels, k)` (in Python and C: `shared_length`) that returns this length.
