The hostel is making one very long string of fairy lights from `n` small pieces. Piece `i` gets tested and is ready at minute `a`.

In one join, a volunteer takes **at least 2 and at most `k`** ready pieces and tapes them into one. A join takes `d` minutes, however many pieces it has. The new piece can be used in another join as soon as it is finished. There are plenty of volunteers, so any number of joins can run at the same time.

**Find the earliest minute at which all the lights are one single string.** If there is only one piece to begin with, nothing has to be joined.

Write the function `earliestMinute(k, d, a)` (in Python and C: `earliest_minute`).
