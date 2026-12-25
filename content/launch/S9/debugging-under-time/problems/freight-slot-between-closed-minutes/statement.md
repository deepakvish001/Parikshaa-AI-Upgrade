The single line through Itarsi yard has `t` minutes in a day, numbered `1` to `t`. Some blocks of minutes are already closed for other trains. A block `s e` closes every minute from `s` to `e`, **both included**. Blocks may overlap, touch, or lie inside one another.

A goods train needs `d` minutes in a row, all of them open. It may start at minute `x` only if the minutes `x, x+1, ..., x+d-1` are all inside the day and none of them is closed.

**Find how many start minutes are possible, and the earliest one.** If there is none, the earliest one is `-1`.

Write the function `freightStarts(n, t, d, blocks)` (in Python and C: `freight_starts`) that returns the two numbers.
