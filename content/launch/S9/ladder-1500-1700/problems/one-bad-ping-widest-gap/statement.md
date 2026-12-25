An ambulance tracker sends a ping only at moments of the form `start + m * d` minutes, where `d` is its fixed gap and `m` is a whole number. It may skip many moments, so two pings can be far apart. Two pings may also share a minute.

The control room has `n` ping times `t`, in the order they arrived, not always sorted. **At most one** of them is wrong: a network fault gave it any random time. Nobody knows `start`.

**Find the largest gap `d` that fits all pings except at most one.** If there is no largest one (after ignoring at most one ping, all the rest show the same minute), answer `0`.

Write the function `widestGap(n, t)` (in Python and C: `widest_gap`) that returns this number.
