## Problem

**For each block, count all complaints, the pending ones, and the pending water ones.**

In the sample block A shows 3, 2, 1 and block B shows 3, 1, 1.

## Understand The Problem

> **Note:** Three numbers, but not the same rows behind them. `total` needs every row; the other two need only some.

- **Pending:** anything that is not `'closed'`, including a NULL status.
- **No match:** show 0.
- **Blocks:** every block with a complaint, even if nothing is pending.

## Coming Up With The Solution

Take a block with one closed fan complaint and one unseen water complaint.

**Why this example?** `WHERE status <> 'closed'` would drop the closed row, so `total` would say 1. It would also drop the unseen row, because `NULL <> 'closed'` is not true.

So keep every row and move the condition into the count. A `CASE` turns each row into 1 or 0, and `SUM` adds them:

`SUM(CASE WHEN condition THEN 1 ELSE 0 END)`

> **Note:** Leave out `ELSE 0` and a block with no match gets NULL instead of 0.

## Writing The Solution

Group by `block` and write one expression per number. The pending test has an `OR`, so put it in brackets before adding the water condition. The second tab counts closed rows and subtracts, using `COUNT`, which gives 0 when nothing matches.

[[code-tabs]]

## Testing / Reflection

Check a block where everything is closed (pending 0), a block with no water complaint (0) and a block with unseen complaints.

**Time complexity:** one scan and a grouping, about `O(n log n)`; an index on `block` would avoid the sort.

**Common mistakes:** filtering status in `WHERE`; forgetting NULL; counting closed water complaints; leaving out `ELSE`.
