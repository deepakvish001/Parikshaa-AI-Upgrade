A godown has `n` shelves with one parcel on each. The parcel on shelf `i` belongs on shelf `p[i]`, and the numbers `p[1..n]` are all different.

Workers have exactly two nights. On one night they choose some pairs of shelves so that no shelf is in two pairs, and swap the two parcels of every pair at the same time. A night with no pair at all is allowed. After the second night every parcel must be on its own shelf.

**Count the different plans.** A plan is the set of pairs of the first night together with the set of pairs of the second night. Two plans differ if the first nights differ or the second nights differ. The order of pairs inside a night, and of the two shelves in a pair, does not matter. Return the count modulo `1000000007`.

Write the function `countPlans(n, p)` (in Python and C: `count_plans`) that returns it.
