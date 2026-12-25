A loop line has `m` stations in a circle, numbered `0` to `m - 1`. A special train is at station `s` at stop number `0`. From one stop to the next it moves exactly `a` stations forward, so at stop number `t` it is at station `(s + a * t) mod m`. It never stops running.

A photographer waits at station `x`. He can watch only the stops with numbers from `L` to `R`.

**For each question, count the stop numbers `t` with `L ≤ t ≤ R` at which the train is at station `x`.** Every question has its own loop. `m` need not be prime.

Write the function `visits(m, a, s, x, lo, hi)` that answers one question and returns the count.
