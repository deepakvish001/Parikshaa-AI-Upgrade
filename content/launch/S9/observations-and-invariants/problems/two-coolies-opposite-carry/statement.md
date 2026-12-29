`n` coaches form a ring: coach `i` is next to coach `i+1`, and coach `n` is next to coach `1`. Coach `i` now has `a[i]` bags, and it should have `b[i]` bags.

In one **team move**, one bag is carried from any coach to the next coach **clockwise** (from `i` to `i+1`), and at the same time another bag is carried from any coach to the next coach **anticlockwise** (from `i` to `i−1`). Team moves are free.

A **solo carry** moves one bag to a neighbouring coach, in either direction. Each solo carry costs one rupee.

**Find the smallest number of rupees needed to reach `b` from `a`.** Team moves and solo carries can be mixed in any order. If it can never be done, the answer is `-1`.

Write the function `soloCarries(a, b)` (in Python and C: `solo_carries`) that returns this number.
