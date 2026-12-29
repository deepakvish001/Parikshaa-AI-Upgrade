`n` wrestlers with strengths `1, 2, ..., n`, each used once, stand in a queue, and the stronger one always wins a bout.

- Positions `1` and `2` fight first. The winner stays on the mat, the loser goes home, and the next in the queue steps in.
- This goes on until everyone has had a turn, so there are exactly `n - 1` bouts.

`wins[i]` is the number of bouts won by the wrestler at position `i`, or `-1` if it is not known.

**Count the ways to give the strengths to the positions so that every known entry is correct.** Two ways are different if some position gets a different strength. Give the count modulo `1000000007`.

Write the function `countOrders(n, wins)` (in Python and C: `count_orders`) that returns it.
