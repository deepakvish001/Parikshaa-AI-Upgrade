Courier `i` waits in the godown from minute `l_i` up to minute `r_i`. The supervisor will make one round of exactly `d` minutes. If the round starts at minute `s`, it lasts from `s` to `s + d`.

The supervisor **meets** a courier if the two are in the godown together for at least 1 minute. Just touching, such as a courier leaving at the minute the round starts, does not count.

**Pick a whole starting minute `s ≥ 0` so that the supervisor meets as many couriers as possible. Among such minutes, take the earliest.**

Write the function `bestRound(couriers, d)` (in Python and C: `best_round`) that returns the number of couriers met and the starting minute.
