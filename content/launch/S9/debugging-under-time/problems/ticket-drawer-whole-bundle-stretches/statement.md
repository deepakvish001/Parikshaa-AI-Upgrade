A ticket counter at Itwari writes down `n` cash entries of the day in order. Entry `a[i]` is positive when money goes into the drawer and negative when money comes out (a refund).

The auditor likes a **stretch** of entries next to each other if it has **at least `L` entries** and its sum is a whole number of bundles: the sum is divisible by `m`. A sum of `0` or a negative multiple of `m` also counts.

**Count the stretches the auditor likes.**

Write the function `bundleStretches(n, L, m, a)` (in Python and C: `bundle_stretches`) that returns the count.
