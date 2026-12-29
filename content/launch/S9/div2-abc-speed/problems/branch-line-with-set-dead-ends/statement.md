Join `n` stations, numbered `1` to `n`, with exactly `n - 1` tracks, so that every station is reachable from every other one.

A **dead end** is a station with exactly one track. The **longest ride** is the largest number of tracks on the shortest route between any two stations.

**Plan the tracks so that there are exactly `L` dead ends and the longest ride is exactly `D` tracks.** Find any such plan, or say that none exists.

Write the function `buildLine(n, D, L)` (in Python and C: `build_line`) that gives the `n - 1` tracks, or nothing when there is no plan.
