You reach the platform at minute `t`. There are `m` local train services to the junction, numbered `1` to `m`.

Service `i` sends its first train at minute `f`, then another one every `p` minutes: at `f`, `f + p`, `f + 2p` and so on, for ever. Each of its trains takes `r` minutes to reach the junction. You may board a train that leaves at the very minute you are on the platform.

**Find the earliest minute at which you can reach the junction, and the service you take.** You take one train only. If several services give the same earliest minute, take the one with the smallest number.

Write the function `firstArrival(t, trains)` (in Python and C: `first_arrival`), where each entry of `trains` is `f, p, r`. It returns the arrival minute and the service number.
