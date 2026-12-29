Find the total minutes during which exactly one courier is inside a godown.

- There are `n` visits. Courier `i` is inside from minute `l_i` up to minute `r_i`, so the visit lasts `r_i - l_i` minutes.
- A courier who leaves at minute `t` and one who enters at minute `t` are never inside together.

The guard watches only when a courier is **alone**. With two or more inside, or nobody, the guard does not watch.

**Print the total minutes with exactly one courier inside.**

Write the function `watchMinutes(visits)` (in Python and C: `watch_minutes`).
