There are `n` junctions and `m` two-way roads. Road `j` joins `u` and `v` and takes `w` minutes. You drive from junction `1` to junction `n`.

**At most once** in the trip you may open a green corridor. It covers two roads that you drive **one right after the other**. Those two roads together then take only as long as the **longer** of the two.

You may use a road or a junction more than once.

**Find the smallest time from junction `1` to junction `n`.** Print `-1` if there is no way.

Write the function `fastestRun(n, roads)` (in Python and C: `fastest_run`) that returns it.
