At a camp, one physio treats `n` wrestlers and `m` runners, one athlete at a time, without a break, from minute `0`. The `i`-th wrestler needs `a[i]` minutes and the `j`-th runner needs `b[j]` minutes.

The head coach has one rule: **the two squads must take turns**. Two wrestlers may never be treated one after the other, and neither may two runners.

The finishing minute of an athlete is the minute when their treatment ends. **Choose an order that follows the rule and makes the sum of all finishing minutes as small as possible.**

Write the function `totalFinish(a, b)` (in Python and C: `total_finish`) that returns this sum, or `-1` if no order follows the rule.
