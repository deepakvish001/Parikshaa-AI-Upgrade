A station has `n` stall spots and `m` vendors. Vendor `j` is willing to take spot `u_j` or spot `v_j` (they may be the same spot), and offers a fee `f_j`. A spot holds at most one vendor. A vendor takes at most one spot, or none at all.

You choose which vendors to accept and where each one goes. Accepted vendors may be placed on either of their two spots, as you like.

**Find the largest total fee you can collect.**

Write the function `bestFees(n, vendors)` (in Python and C: `best_fees`), where each vendor is `(u, v, f)`.
