`n` pahalwans stand in a queue for a winner-stays-on dangal. Their strengths are `1, 2, ..., n`, each used once, and the stronger one always wins a bout. The pahalwans at positions `1` and `2` fight first. The winner stays on the mat, the loser goes home, and the next one in the queue steps in. This goes on until everyone has had a turn, so there are exactly `n - 1` bouts.

A board showed how many bouts each queue position won. Rain has smudged some entries: `wins[i]` is the number of bouts won by the pahalwan at position `i`, or `-1` if it cannot be read.

**Count the ways to give the strengths to the positions so that every readable entry is correct.** Two ways are different if some position gets a different strength. The count can be huge, so give it modulo `1000000007`.

Write the function `countOrders(n, wins)` (in Python and C: `count_orders`) that returns it.
