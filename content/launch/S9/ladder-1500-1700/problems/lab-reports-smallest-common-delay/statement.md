There are `n` tests and one machine, which runs one test at a time, starting at minute `0`. Test `i` normally takes `p[i]` minutes and was promised by minute `d[i]`.

Each minute cut from test `i` costs `c[i]` rupees, but the test cannot take less than `q[i]` minutes. You can spend **at most `money` rupees** in all.

With one delay `x`, every test `i` must finish by minute `d[i] + x`.

**Find the smallest whole number `x ≥ 0` for which all these times can be kept.** You choose the order of the tests and the minutes to cut (whole minutes).

Write the function `smallestDelay(tests, money)` (in Python and C: `smallest_delay`).
