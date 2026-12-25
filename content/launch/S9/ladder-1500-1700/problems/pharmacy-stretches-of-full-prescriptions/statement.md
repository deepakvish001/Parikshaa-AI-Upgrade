A pharmacy counter sells `k` kinds of tablets, numbered `1` to `k`. One full **prescription** is exactly `w[1]` tablets of kind 1, `w[2]` tablets of kind 2, and so on up to `w[k]` of kind `k`.

The counter log lists `n` tablets in the order they were sold, one kind for each.

A **stretch** is a run of tablets next to each other in the log. A stretch is **clean** if it holds exactly `t` full prescriptions for some whole number `t ≥ 1`: for every kind `j`, it has exactly `t · w[j]` tablets of kind `j`. The order inside the stretch does not matter.

**Count the clean stretches.** Two stretches are different if they start or end at different places.

Write the function `countStretches(n, k, w, a)` (in Python and C: `count_stretches`).
