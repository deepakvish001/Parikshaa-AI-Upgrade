The stadium has `n` lamp towers in one straight row. Each tower shows a code number; tower `i` starts with `a[i]`. For the closing show all towers change together, once every second.

**The new code of a tower is the XOR of the codes that its left and right neighbours showed a second earlier.** Its own old code is not used. The two towers at the ends have only one neighbour; the missing side counts as `0`.

**Find the codes of all towers after `t` seconds.**

Write the function `afterSeconds(n, t, a)` (in Python and C: `after_seconds`) that returns the `n` codes. In C, write them back into `a`.
