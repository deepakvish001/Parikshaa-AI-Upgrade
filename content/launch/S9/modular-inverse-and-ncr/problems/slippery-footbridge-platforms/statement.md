Platforms `0` to `n` are in a row. From platform `i` (for `i < n`) you try to cross to platform `i + 1`. One try takes **1 minute** and succeeds with probability `a[i] / b[i]`.

If the try fails, you slip **one platform back**, to `i - 1`. At platform `0` there is nothing behind, so you stay at `0`.

**For each question `l r`, find the expected number of minutes until you first reach platform `r`, starting from platform `l`.** If `l = r`, the time is 0.

An expected value is a fraction `P/Q`. Print `P * Q^(-1)` modulo 1000000007.

Write the function `walkTimes(n, a, b, left, right)` (in Python and C: `walk_times`) that returns the answers in order.
