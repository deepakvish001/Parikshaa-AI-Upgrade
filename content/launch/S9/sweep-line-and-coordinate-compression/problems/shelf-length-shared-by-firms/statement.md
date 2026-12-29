Find the total shelf length covered by parcels of at least `k` different firms.

- There are `n` parcels on one long shelf.
- Parcel `i` belongs to firm `f_i` and covers the shelf from mark `l_i` cm to mark `r_i` cm (`r_i - l_i` cm). Parcels can lie on each other, even of the same firm.
- A part counts only if **at least `k` different firms** lie over it. Ten parcels of one firm count as one firm.

**Find the total length of the counted parts.** They may be separate pieces.

Write the function `sharedLength(parcels, k)` (in Python and C: `shared_length`) that returns this length.
