Choose the start of one `d` minute round so that it overlaps as many courier waits as possible.

- There are `n` couriers. Courier `i` waits from minute `l_i` up to minute `r_i`.
- A round starting at minute `s` lasts from `s` to `s + d`.
- The supervisor **meets** a courier if both are inside for at least 1 minute. Just touching, such as a courier leaving as the round starts, does not count.

**Pick a whole starting minute `s ≥ 0` that meets the most couriers. Among ties take the earliest.**

Write the function `bestRound(couriers, d)` (in Python and C: `best_round`) that returns the number of couriers met and the starting minute.
