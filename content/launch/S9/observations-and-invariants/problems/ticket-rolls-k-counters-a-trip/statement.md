There are `n` counters, and counter `i` has `a[i]` rolls. **All counters must end with the same number of rolls.**

In one **trip** exactly one roll each is given to exactly `k` **different** counters. The `k` counters are chosen afresh on every trip. Rolls are never taken back, and the supply never runs out.

**Find the smallest number of trips after which all counters are equal.** If that can never happen, the answer is `-1`. There are `t` stations to answer for.

Write the function `minTrips(a, k)` (in Python and C: `min_trips`) that returns this number.
