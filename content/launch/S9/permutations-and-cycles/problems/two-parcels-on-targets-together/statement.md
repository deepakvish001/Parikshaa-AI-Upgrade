A sorting hub has `n` shelves with one parcel on each. Every night all parcels move at the same time: the parcel on shelf `u` goes to shelf `p[u]`. The numbers `p[1..n]` are all different. Call the first evening night `0`.

A courier asks `q` questions. A question is four numbers `a x b y`. It is about the parcel that starts on shelf `a` and the parcel that starts on shelf `b` (it may be that `a = b`).

**For each question, find the smallest night `t ≥ 0` on which the first parcel stands on shelf `x` and, on the same night, the second parcel stands on shelf `y`. If there is no such night, the answer is `-1`.**

Write the function `meetingNights(n, p, asks)` (in Python and C: `meeting_nights`) that returns the answers in the order of the questions.
