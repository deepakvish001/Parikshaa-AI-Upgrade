A new hospital has `n` rooms, numbered `1` to `n`. You must join them with exactly `n - 1` intercom cables so that every room can reach every other room.

A call travels along cables. The **length of a call** between two rooms is the number of cables on its way. An **end room** is a room with exactly one cable.

**Build a network in which the longest call has length exactly `d` and there are exactly `l` end rooms.** If no such network exists, print `-1`.

Write the function `buildNetwork(n, d, l)` (in Python and C: `build_network`) that returns the list of cables, or an empty list if it cannot be done. Any correct network is accepted.
