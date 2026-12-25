## Problem

**Find users whose successful spend rose in every calendar month from signup to their latest payment.**

## Understand The Problem

The trap is the missing month. `GROUP BY` creates rows only for months with payments, so the row "before" May may be March.

> **Note:** `LAG` means the previous row, not the previous month. Check for gaps separately.

## Coming Up With The Solution

Take January 100, February 200, nothing in March, April 300. **Why this example?** Every `LAG` comparison rises, yet the run is broken.

Turn each month into a number, `year * 12 + month`, so that December and January are neighbours. A run has no gaps exactly when the count of paying months equals latest month number minus signup month number plus 1. This one test also catches an empty signup month.

The rest is a `LAG` comparison that must never find a month less than or equal to the one before.

## Writing The Solution

Aggregate successful payments per month, add the previous total, then put all the rules in `HAVING`. Since each total is higher than the last, `MAX(total)` is the latest total.

If you prefer to see the gaps, build a recursive calendar from the signup month to the latest payment month for each user and `LEFT JOIN` the totals to it. A missing month then appears as an empty row that fails the rule. It is longer, but easier to debug.

[[code-tabs]]

## Testing / Reflection

Check an equal month, a month with only failed payments, a late first payment, a run across the new year and a single month. **Time complexity:** grouping and sorting the payments, about `O(N log N)` for `N` rows.
