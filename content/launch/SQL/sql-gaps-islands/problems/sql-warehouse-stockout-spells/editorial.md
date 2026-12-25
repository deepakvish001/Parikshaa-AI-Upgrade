## Problem

**From sparse stock counts, list every period in which an item was out of stock, as known on the report date.**

## Understand The Problem

Days with no count keep the previous state, so you never need a calendar of all days. The dates of the changes are enough.

> **Note:** "As of a date" means later rows do not exist yet. Filter them before any window function, or a future restock closes an open spell.

## Coming Up With The Solution

Take counts 0, 0, NULL, 25, 0. **Why this example?** It has a repeated zero, a skipped count and a spell that never closes.

The second zero changes nothing, and the NULL row is not information. Compare every remaining count with the one before it and keep only the flips. What is left alternates: out, in, out, in. So the row after an "out" flip is exactly its restock, and `LEAD` reads it. No next row means the spell is open.

The two lengths differ. A closed spell is `restocked_on - out_from`, because the restock day is not an out day. An open one includes the report date, so add 1.

## Writing The Solution

`seen` filters and flags, `changes` keeps the flips and looks ahead. The second tab labels spells by a running count of in-stock rows.

[[code-tabs]]

## Testing / Reflection

In the first sample, Toor Dal goes out on 5 December and is never counted again. So on the report date of the 10th it is open with 6 days.

**Time complexity:** sorting each item's counts, `O(N log N)`, then one pass.

**Common mistakes:** reading NULL as zero, counting zero rows instead of days, using future counts, and missing the extra day of an open spell or ending it anywhere but the report date.
