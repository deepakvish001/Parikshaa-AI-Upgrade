A godown shelf is very long. Its slots are numbered `1` to `10^9`. There are `n` long parcels on it, and parcel `i` covers every slot from `l_i` to `r_i`, both included. Parcels may be stacked, so they can share slots.

A slot is **free** if no parcel covers it. A clerk asks `q` questions: each gives two slots `a` and `b`.

**For every question, find how many slots from `a` to `b` (both included) are free.**

Write the function `freeSlots(parcels, queries)` (in Python and C: `free_slots`).
