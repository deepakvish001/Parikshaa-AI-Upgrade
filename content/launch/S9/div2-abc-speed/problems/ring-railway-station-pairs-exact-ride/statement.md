A ring railway has `n` stations, numbered `1` to `n` around a circle. The track from station `i` to station `i + 1` is `gap[i]` metres long, and `gap[n]` is the track from station `n` back to station `1`.

Trains run both ways, so the **ride** between two stations is the shorter of the two ways around the ring.

**Count the pairs of different stations whose ride is exactly `d` metres.** The pair `(x, y)` is the same as `(y, x)`.

Write the function `exactRidePairs(n, d, gap)` (in Python and C: `exact_ride_pairs`) that returns this count.
