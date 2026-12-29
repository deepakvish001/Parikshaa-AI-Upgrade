Correct pings come only at moments of the form `start + m * d` minutes, where `d` is a fixed gap and `m` is a whole number. Many moments may be skipped, and two pings may share a minute.

You have `n` ping times `t`, not always sorted. **At most one** of them is wrong and can be any time. Nobody knows `start`.

**Find the largest gap `d` that fits all pings except at most one.** If there is no largest one (after ignoring at most one ping, all the rest show the same minute), answer `0`.

Write the function `widestGap(n, t)` (in Python and C: `widest_gap`) that returns this number.
