A branch railway is a tree of `n` stations joined by `n - 1` tracks. The distance between two stations is the number of tracks between them. Some stations already have a drinking water booth.

Station `i` asks for a booth **at distance at most `d_i`**. So `d_i = 0` means the station needs a booth of its own. One booth can serve any number of stations.

**Find the fewest new booths that must be built so that every station is satisfied.**

Write the function `fewestBooths(n, d, built, edges)` (in Python and C: `fewest_booths`).
