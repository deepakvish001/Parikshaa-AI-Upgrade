There are `n` shelves with one parcel each. The parcel on shelf `i` belongs on shelf `p[i]`, and no two parcels belong on the same shelf. Some entries are unknown and written as `0`. They may be any shelf numbers that keep all `n` numbers different.

A swap exchanges the parcels of **two different shelves**. You must make **exactly** `m` swaps, and after the last one every parcel must be on its own shelf.

**For each of `q` values `m[j]`, say whether it is possible for at least one way of filling the unknown entries.** Each value is a separate question.

Write the function `canFinish(n, p, ms)` (in Python and C: `can_finish`) that returns `1` or `0` for each value.
