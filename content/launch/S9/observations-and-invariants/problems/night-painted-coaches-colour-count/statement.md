On day zero a train is one **red** coach. Every night two copies of the whole train are made. In the first copy every coach is repainted one step forward in the cycle red → green → blue → red. In the second copy every coach is repainted two steps forward. The first copy and then the second copy are coupled behind the old train. So the lengths are 1, 3, 9, 27, ... and the front coaches never change.

The coaches are numbered `1, 2, 3, ...` from the front. After enough nights the train is longer than any number you need.

**For each query, count the coaches of colour `c` among coaches `L` to `R`.** The colour is `R` (red), `G` (green) or `B` (blue).

Write the function `coachCount(L, R, c)` (in Python and C: `coach_count`) that returns this count.
