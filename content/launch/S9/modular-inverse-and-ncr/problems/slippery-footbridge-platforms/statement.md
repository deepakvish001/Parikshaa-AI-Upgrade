A station has platforms `0` to `n` in a row. A coolie walks along them with a heavy trunk. From platform `i` (for `i < n`) he tries to cross the wet footbridge to platform `i + 1`. One try takes **1 minute** and succeeds with probability `a[i] / b[i]`.

If the try fails, he slips **one platform back**, to `i - 1`. At platform `0` there is nothing behind him, so he stays at `0`.

**For each question `l r`, find the expected number of minutes until he first reaches platform `r`, starting from platform `l`.** If `l = r`, the time is 0.

An expected value is a fraction `P/Q`. Print `P * Q^(-1)` modulo 1000000007.

Write the function `walkTimes(n, a, b, left, right)` (in Python and C: `walk_times`) that returns the answers in order.
