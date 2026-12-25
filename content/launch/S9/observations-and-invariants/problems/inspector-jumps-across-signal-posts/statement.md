A straight railway line has `n` signal posts at positions `p[1], ..., p[n]`. An inspector stands at position `x`. In one **jump** she picks a post at position `p` and lands on the other side of it at the same distance: from position `v` she goes to `2p − v`. She can jump as many times as she likes, with any posts, also none.

**For each of `q` positions `y`, decide whether she can ever stand exactly at `y`.**

Write the function `canStop(p, x, targets)` (in Python and C: `can_stop`) that returns a string with one letter per target: `Y` or `N`.
