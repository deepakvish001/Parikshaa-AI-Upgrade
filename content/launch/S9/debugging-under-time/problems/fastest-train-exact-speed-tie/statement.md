The control room at Mughalsarai has a log of `n` train runs. Run `i` covered `dist[i]` metres in `secs[i]` seconds. Its speed is exactly `dist[i] / secs[i]`, with no rounding.

**Find the fastest run and count how many runs have exactly that speed.** If several runs share the top speed, name the one with the smallest number. Runs are numbered from `1`.

Write the function `fastestTrain(n, dist, secs)` (in Python and C: `fastest_train`) that returns the run number and the count.
