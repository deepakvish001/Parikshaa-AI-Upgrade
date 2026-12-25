A godown has `n` shelves with one parcel on each. The parcel on shelf `i` belongs on shelf `p[i]`, and the numbers `p[1..n]` are all different.

The only machine there is a turntable arm. In one **turn** you choose three different shelves `a`, `b`, `c`, in any order. At the same moment the parcel on `a` goes to `b`, the parcel on `b` goes to `c`, and the parcel on `c` goes to `a`. All three parcels must move. Two parcels cannot be swapped by themselves.

**Find the smallest number of turns that puts every parcel on its own shelf. If it cannot be done, return `-1`.**

Write the function `fewestTurns(n, p)` (in Python and C: `fewest_turns`) that returns this number.
