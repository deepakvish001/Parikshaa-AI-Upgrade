After rain, a godown belt has slots `1` to `n`, and some of them are wet. A sensor can check a whole stretch: `scan(l, r)` returns **how many** slots from `l` to `r` are wet.

**Find all the wet slots, in increasing order.** Let `d` be the number of wet slots on the whole belt, and `H` the smallest number with `2^H ≥ n`. You may call `scan` at most `1 + min(1, d) + min(2, d) + min(4, d) + ... + min(2^(H-1), d)` times. So the budget is `1` plus one term `min(2^h, d)` for every `h` from `0` to `H - 1`. A further call prints `Too many questions` and stops the program.

Write the function `wetSlots(n)` (in Python and C: `wet_slots`) that returns the wet slots.
