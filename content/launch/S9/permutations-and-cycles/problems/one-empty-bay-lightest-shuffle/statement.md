A godown rack has `n` shelves in a row. `n - 1` shelves hold one parcel each and one shelf is empty. The parcel on shelf `i` has the label `p[i]`, the shelf it must finally reach, and it weighs `w[i]`. The empty shelf is written as `p[i] = 0` with `w[i] = 0`. All labels are different. So exactly one shelf number is in no label: that shelf must be empty at the end.

There is one worker. In one move he carries one parcel to the shelf that is empty right now. The effort of a move is the weight of that parcel.

**Find the smallest total effort to put every parcel on the shelf of its label.**

Write the function `leastEffort(n, p, w)` (in Python and C: `least_effort`) that returns this total.
