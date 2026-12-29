There are `k` tracks and `n` wagons numbered `1` to `n`. At the start, wagon `i` stands on track `at[i]`. On each track the wagons stand **in increasing order of number, front first**.

Then you get `q` commands:

- `1 a b` : join all wagons of track `a` behind the last wagon of track `b`, keeping their order. Track `a` becomes empty. Here `a` and `b` are different.
- `2 a` : turn the whole line on track `a` around. The last wagon becomes the front.
- `3 a` : the front wagon of track `a` leaves. Report its number, or `0` if the track is empty.

Either track may be empty in a command. **Give the answer to every command of type 3, in order.**

Write the function `runYard(n, k, at, q, cmds)` (in Python and C: `run_yard`) that returns these answers. Each command is `(type, a, b)` with `b = 0` for types 2 and 3.
