A godown has `n` shelves with one parcel each. A chart says that the parcel on shelf `i` belongs on shelf `p[i]`, and no two parcels belong on the same shelf. Rain has smudged some entries; they are written as `0`. The smudged entries may be any shelf numbers that keep all `n` numbers different.

A swap exchanges the parcels of **two different shelves**. A worker must make **exactly** `m` swaps, and after the last one every parcel must be on its own shelf.

**For each of `q` values `m[j]`, say whether it is possible for at least one way of filling the smudged entries.** Each value is a separate question.

Write the function `canFinish(n, p, ms)` (in Python and C: `can_finish`) that returns `1` or `0` for each value.
