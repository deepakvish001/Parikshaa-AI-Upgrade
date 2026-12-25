A train has stopped along a platform. Think of the platform as a number line, in centimetres. The train has `n` coaches, numbered `1` to `n`. Every coach is `L` long, and there is a gap of `g` between two neighbouring coaches.

Coach `1` starts at position `s`. So coach `i` covers every position from `s + (i - 1) * (L + g)` to `s + (i - 1) * (L + g) + L`, both ends included.

Meena stands at position `x`. Her distance to a coach is how far she must walk to reach any position of that coach. It is `0` if she is already there.

**Find the coach nearest to Meena and the distance to it.** If two coaches are equally near, take the one with the smaller number.

Write the function `nearestCoach(n, L, g, s, x)` (in Python and C: `nearest_coach`) that returns the coach and the distance.
