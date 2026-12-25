## Problem

**Print every bank entry, and beside it the account's balance when that day closed.**

## Understand The Problem

This is not the balance just after the entry. If an account has three entries on one day, all three lines show one number.

> **Note:** A debit is stored as a positive `amount`. Change its sign with `CASE` before adding anything.

## Coming Up With The Solution

**Why this example?** An account holds 5000 and has debits of 1200 and 500 on one day. Both lines must show 3300, not 3800 and then 3300.

We need a sum per account that stops at the **last row of the current date**. `ROWS` counts lines one by one, so it cannot look at lines below. `RANGE` counts by value: with `ORDER BY txn_date`, all rows of one date are peers, and the frame up to `CURRENT ROW` includes all of them.

> **Note:** Adding `txn_id` to the window order looks tidy but makes every row unique. Then there are no peers, and you get the wrong number.

## Writing The Solution

The first tab uses that frame directly. The second totals each day first, keeps a sum over the days, and joins it back to the entries.

[[code-tabs]]

## Testing / Reflection

If the daily changes of an account are 5000, -1700 and -4000, its balances are 5000, 3300 and -700. Another account keeps its own numbers.

**Time complexity:** sorting for the window costs `O(N log N)`. The second approach also scans once to group and joins on account and date.

Common mistakes: using `ROWS`, starting again each month, and forgetting `PARTITION BY account_no`.

Tied rows are not always a bug. Decide whether the question asks about a **line** or a **day**, then pick the frame.
