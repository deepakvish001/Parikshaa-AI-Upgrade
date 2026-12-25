A city has `n` junctions and `m` two-way roads. Road `j` joins `u` and `v` and takes `w` minutes. An ambulance must drive from junction `1` to junction `n`.

The police can open a green corridor **at most once** in the trip. It covers two roads that the ambulance drives **one right after the other**. Those two roads together then take only as long as the **longer** of the two.

The ambulance may use a road or a junction more than once.

**Find the smallest time from junction `1` to junction `n`.** Print `-1` if there is no way.

Write the function `fastestRun(n, roads)` (in Python and C: `fastest_run`) that returns it.
