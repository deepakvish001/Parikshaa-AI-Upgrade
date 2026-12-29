Find the fewest new water booths needed on a tree so that every station has one close enough.

- The tree has `n` stations joined by `n - 1` tracks. Distance is the number of tracks between two stations.
- Some stations already have a booth.
- Station `i` needs a booth **at distance at most `d_i`**. So `d_i = 0` means it needs its own booth.

One booth can serve any number of stations.

**Print the fewest new booths that satisfy every station.**

Write the function `fewestBooths(n, d, built, edges)` (in Python and C: `fewest_booths`).
