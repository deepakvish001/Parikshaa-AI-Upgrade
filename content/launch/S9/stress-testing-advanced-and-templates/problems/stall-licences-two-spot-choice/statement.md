Choose vendors and give each chosen one a spot so that the total fee is as large as possible.

- `n` stall spots and `m` vendors.
- Vendor `j` accepts spot `u_j` or spot `v_j` (they may be the same spot), and offers a fee `f_j`.
- A spot holds at most one vendor. A vendor takes at most one spot, or none.

You choose which vendors to accept, and place each on either of their two spots.

**Find the largest total fee you can collect.**

Write the function `bestFees(n, vendors)` (in Python and C: `best_fees`), where each vendor is `(u, v, f)`.
