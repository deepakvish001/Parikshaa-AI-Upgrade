There are `n` pieces, and piece `i` is ready at minute `a`.

One join takes **at least 2 and at most `k`** ready pieces and makes them one. A join takes `d` minutes, however many pieces it has. The new piece can be used in another join as soon as it is finished. Any number of joins can run at the same time.

**Find the earliest minute at which everything is one single piece.** If there is only one piece to begin with, nothing has to be joined.

Write the function `earliestMinute(k, d, a)` (in Python and C: `earliest_minute`).
