A station has `n` ticket counters. Counter `i` has `a[i]` paper rolls. The storekeeper wants **all counters to have the same number of rolls**.

His cart can only work in one way. In one **trip** it gives exactly one roll each to exactly `k` **different** counters. He chooses the `k` counters afresh on every trip. Rolls are never taken back, and the store never runs out.

**Find the smallest number of trips after which all counters are equal.** If that can never happen, the answer is `-1`. There are `t` stations to answer for.

Write the function `minTrips(a, k)` (in Python and C: `min_trips`) that returns this number.
