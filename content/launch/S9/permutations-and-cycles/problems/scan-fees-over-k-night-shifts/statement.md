A courier hub has `n` shelves, each with one parcel. Every night all parcels move at once: the parcel on shelf `u` goes to shelf `p[u]`. The numbers `p[1..n]` are all different. When a parcel **arrives** on a shelf `v`, its account is charged the scan fee `f[v]` of that shelf, even if it arrives on the same shelf it left.

The shift runs for `k` nights.

**For every shelf `i`, find the total fee charged to the parcel that starts on shelf `i`.** The starting shelf is charged only when the parcel arrives there again.

Write the function `totalFees(n, k, p, f)` (in Python and C: `total_fees`) that returns the `n` totals.
