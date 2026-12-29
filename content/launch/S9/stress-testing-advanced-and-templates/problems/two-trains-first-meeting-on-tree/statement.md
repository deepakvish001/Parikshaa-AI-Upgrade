For each question, find when two trains moving on a tree first meet.

- The tree has `n` stations joined by `n - 1` tracks. One track takes exactly 1 minute.
- In each question, at minute `0` train A leaves station `a` for station `b`, and train B leaves station `c` for station `d`.
- Each train follows the only route, never stops, and leaves the line once it arrives.

They **meet** if at some moment they are at the same point: at a station, or halfway along a track as they pass each other. At its start and final station a train is on the line.

**For each question print twice the minute of the first meeting, or `-1` if they never meet.** Doubling keeps the answer whole.

Write the function `meetings(n, edges, queries)` that returns one answer for each question `(a, b, c, d)`.
