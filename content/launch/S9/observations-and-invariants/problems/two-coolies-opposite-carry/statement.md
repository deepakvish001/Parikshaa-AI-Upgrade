A tourist train stands on a circular track. Its `n` coaches form a ring: coach `i` is next to coach `i+1`, and coach `n` is next to coach `1`. Coach `i` now has `a[i]` bags, and the guard wants it to have `b[i]` bags.

Two coolies work as a team. In one **team move**, one coolie carries one bag from any coach to the next coach **clockwise** (from `i` to `i+1`). At the same time the other carries one bag from any coach to the next coach **anticlockwise** (from `i` to `i−1`). They carry two different bags. Team moves are free.

A **solo carry** is one coolie moving one bag to a neighbouring coach, in either direction. Each solo carry costs one rupee.

**Find the smallest number of rupees needed to reach `b` from `a`.** Team moves and solo carries can be mixed in any order. If it can never be done, the answer is `-1`.

Write the function `soloCarries(a, b)` (in Python and C: `solo_carries`) that returns this number.
