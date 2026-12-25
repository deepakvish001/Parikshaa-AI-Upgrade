A godown keeps a list of courier visits. Courier `i` is inside from minute `l_i` up to minute `r_i`, so the visit lasts `r_i - l_i` minutes. One courier who leaves at minute `t` and another who enters at minute `t` are never inside together.

The guard must watch only when a courier is **alone**: with two or more inside, they watch each other, and with nobody inside there is nothing to watch.

**Find the total number of minutes during which exactly one courier is inside.**

Write the function `watchMinutes(visits)` (in Python and C: `watch_minutes`).
