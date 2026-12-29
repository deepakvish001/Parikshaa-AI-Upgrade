There are `m` halwais (sweet makers) and `n` orders, all placed before minute `0`. Halwai `j` needs `v` minutes to make **one kilo**. Order `i` is for `t` kilos.

Each order is made by one halwai, fully. A halwai makes one order at a time. A customer waits from minute `0` until their own order is ready.

You decide which halwai makes which orders, and in what sequence. **Find the smallest possible total waiting time of all customers.**

Write the function `leastWaiting(v, t)` (in Python and C: `least_waiting`).
