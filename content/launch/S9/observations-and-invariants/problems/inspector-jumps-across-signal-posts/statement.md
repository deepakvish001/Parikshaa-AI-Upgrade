A straight line has `n` posts at positions `p[1], ..., p[n]`. You stand at position `x`. In one **jump** you pick a post at position `p` and land on the other side of it at the same distance: from position `v` you go to `2p − v`. You can jump as many times as you like, with any posts, also none.

**For each of `q` positions `y`, decide whether you can ever stand exactly at `y`.**

Write the function `canStop(p, x, targets)` (in Python and C: `can_stop`) that returns a string with one letter per target: `Y` or `N`.
