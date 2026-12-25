A pharmacy keeps a log of `n` deliveries in the order they came. There are `20` kinds of medicine, numbered `0` to `19`. Each delivery is one number: bit `b` of it is `1` when that delivery brought medicine `b`.

The auditor has a list of urgent medicines, also written as one number `need`. He wants a run of **deliveries next to each other** in which **every urgent medicine arrives at least twice**, that is, in two different deliveries.

**Find the shortest such run.** Return its start (the number of its first delivery, counted from `1`) and its length. If several shortest runs exist, take the one that starts first. If no run works, return `-1 -1`.

Write the function `shortestRun(n, need, a)` (in Python and C: `shortest_run`).
