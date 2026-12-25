`n` kho-kho players stand in a line at places `1` to `n`. The coach blows the whistle once every second.

- At seconds `1, 3, 5, ...` the players at places `1` and `2` change places, so do those at `3` and `4`, and so on.
- At seconds `2, 4, 6, ...` the players at places `2` and `3` change places, so do those at `4` and `5`, and so on.

**A player who has no partner in a second stands still for that second.**

You get `q` questions. Each one names a player by his starting place `p` and gives a time `t`. **Find the place of this player after `t` seconds, and in how many of those `t` seconds he stood still.**

Write the function `drillSpot(n, p, t)` (in Python and C: `drill_spot`) that returns these two numbers for one question. In C, write them into `out[0]` and `out[1]`.
