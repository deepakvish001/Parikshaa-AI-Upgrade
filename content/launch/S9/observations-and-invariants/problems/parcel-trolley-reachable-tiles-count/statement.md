The parcel yard is a floor of square tiles that goes on without end in every direction. A tile is named by two integers `(x, y)`. A trolley starts on tile `(0, 0)`.

In one move the trolley goes `a` tiles along one of the two directions and `b` tiles along the other. So from `(x, y)` it can go to any of `(x ± a, y ± b)` and `(x ± b, y ± a)`. It may make any number of moves.

The platform shed covers the tiles with `0 ≤ x ≤ W` and `0 ≤ y ≤ H`.

**Count the tiles of the shed where the trolley can stop.** The trolley may leave the shed on the way.

Answer `t` questions. Write the function `countTiles(a, b, W, H)` (in Python and C: `count_tiles`) that answers one of them.
