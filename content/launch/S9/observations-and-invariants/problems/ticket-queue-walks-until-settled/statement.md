A station has `n` ticket windows in a line, numbered `1` to `n`. `a[i]` people stand in the queue of window `i`.

People are impatient. Whenever some window `i` has a **strictly longer** queue than window `i + 1`, one person from queue `i` may walk to queue `i + 1`. Only one person walks at a time, and any such window may go next. Nobody ever walks to the left. This goes on until no walk is possible.

**Find the total number of walks.** It can be shown that the walking always stops, and that the total is the same whichever window goes next.

Write the function `countWalks(a)` (in Python and C: `count_walks`) that returns this number.
