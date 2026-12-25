A goods division has `n` yards joined by `n - 1` tracks, so there is exactly one way between any two yards. Yard `i` has `extra[i]` wagons more than it needs. A negative value means the yard is short of wagons. All the values add up to `0`.

An engine pulls at most `k` wagons in one trip along one track. Running a loaded trip over a track of length `w` costs `w` loaded kilometres. Empty returns cost nothing. Wagons may wait at any yard and continue with a later trip.

**Find the smallest total of loaded kilometres that leaves every yard with exactly what it needs.**

Write the function `loadedKm(n, k, extra, tracks)` (in Python and C: `loaded_km`) that returns it. Each track is `(u, v, w)`.
