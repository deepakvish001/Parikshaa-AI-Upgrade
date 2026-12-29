You get `n` cash entries in order. Entry `a[i]` is positive when money goes in and negative when money comes out.

A **stretch** of entries next to each other is liked if it has **at least `L` entries** and its sum is divisible by `m`. A sum of `0` or a negative multiple of `m` also counts.

**Count the liked stretches.**

Write the function `bundleStretches(n, L, m, a)` (in Python and C: `bundle_stretches`) that returns the count.
