A railway is a tree of `n` stations joined by `n - 1` tracks. Running one track takes exactly 1 minute. For each question, at minute `0` train A leaves station `a` for station `b`, and train B leaves station `c` for station `d`. Each train runs along the only route, without stopping, and leaves the line when it has arrived.

The trains **meet** if at some moment they are at the same point: at a station, or halfway along a track when they pass each other. At its starting and final station a train is on the line.

**For each question print twice the minute of their first meeting, or `-1` if they never meet.** Doubling keeps the answer a whole number.

Write the function `meetings(n, edges, queries)` that returns one answer for each question `(a, b, c, d)`.
