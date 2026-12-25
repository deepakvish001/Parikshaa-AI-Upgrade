A parcel counter runs its express service only while **at least `k` riders** are present. Rider `i` is present from minute `l_i` up to minute `r_i`, so the shift lasts `r_i - l_i` minutes. One rider leaving at the minute another arrives does not break the service.

The manager can call **one spare rider** for exactly `d` minutes in a row. The spare may start at any whole minute, even before the first shift or after the last one. The other shifts cannot be changed.

**Choose the start of the spare rider so that the longest unbroken express service is as long as possible, and find that length.**

Write the function `longestRun(shifts, k, d)` (in Python and C: `longest_run`) that returns this length in minutes.
