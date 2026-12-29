For each question, count the free slots from `a` to `b`.

- A shelf has slots numbered `1` to `10^9`.
- There are `n` parcels. Parcel `i` covers every slot from `l_i` to `r_i`, both included. Parcels may be stacked, so they can share slots.
- There are `q` questions, each with two slots `a` and `b`.

A slot is **free** if no parcel covers it.

**For every question, find how many slots from `a` to `b` (both included) are free.**

Write the function `freeSlots(parcels, queries)` (in Python and C: `free_slots`).
