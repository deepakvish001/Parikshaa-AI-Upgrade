## Problem

**Replay each learner's streak with its freezes and report the current streak, the longest one and the freezes left.**

## Understand The Problem

Whether a gap breaks a streak depends on the freezes held, which depend on the length, which depends on earlier gaps.

> **Note:** When each row's answer needs the previous row's answer, plain window sums are not enough. Carry a state with a recursive CTE.

## Coming Up With The Solution

Take 7 studied days, one miss, then 2 studied days. **Why this example?** The freeze earned on day 7 saves the miss, and the length is 9, not 10.

First reduce sessions to studied days: add minutes per day, keep sums of 10 or more. For each day note how many days were missed since the previous one.

The state is `(streak, freezes)`. If `missed <= freezes`, the streak grows by 1, the freezes drop by `missed`, and a multiple of 7 adds one, capped at 2. Otherwise a new streak starts with nothing.

Finally, only days strictly before the report date can be missed after the last studied day.

## Writing The Solution

The recursion moves from studied day `n` to `n + 1`, so it always ends. The second tab walks the calendar one date at a time, which is closer to the rules but makes more rows.

[[code-tabs]]

## Testing / Reflection

In the first sample, Ishita ends on 10 with no freeze left.

**Time complexity:** `O(N log N)` to group and number, then one indexed step per studied day.

**Common mistakes:** forgetting the cap, testing minutes per session, keeping freezes after a break, and counting the report date as missed.
