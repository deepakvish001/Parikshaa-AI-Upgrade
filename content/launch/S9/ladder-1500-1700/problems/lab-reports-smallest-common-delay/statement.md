A pathology lab has `n` tests to run today. It has one machine, which runs one test at a time, starting at minute `0`. Test `i` normally takes `p[i]` minutes and was promised by minute `d[i]`.

The lab can pay to run a test faster: each minute cut from test `i` costs `c[i]` rupees, but the test cannot take less than `q[i]` minutes. The lab can spend **at most `money` rupees** in all.

The lab will announce one delay `x`: every test `i` must then finish by minute `d[i] + x`.

**Find the smallest whole number `x ≥ 0` for which the lab can keep all these times.** You choose the order of the tests and the minutes to cut (whole minutes).

Write the function `smallestDelay(tests, money)` (in Python and C: `smallest_delay`).
