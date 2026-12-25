## Problem

**Give every arrived delivery the penalty rate of the slab its delay falls in.**

## Understand The Problem

- Delay is a count of calendar days, so month ends and leap years matter.
- Both ends of a slab are included.
- `max_days` can be NULL for the open last slab.
- Early, on time and gap delays still need a row with 0.

## Coming Up With The Solution

First compute `days_late` with `julianday()`, which turns a date into a day number. Subtracting 2 of them gives the days between.

Then join to `slabs` on a range instead of equality: `days_late >= min_days` and either no upper limit or `days_late <= max_days`.

**A range join needs `LEFT JOIN` when some values fit no range.**

In sample 1, delivery 3 is 3 days late, exactly on the border of the first slab, so its rate is 2.

**Why this example?** It checks that the upper end is included.

> **Note:** `x BETWEEN a AND NULL` is never true, so a plain `BETWEEN` silently loses the open slab.

## Writing The Solution

The reference handles the NULL limit with `OR`. The other tab looks up the rate with a subquery and `COALESCE`.

[[code-tabs]]

## Testing / Reflection

Test delays of 0, a border day, a day in a gap, a very long delay and dates on both sides of a month end.

> **Note:** Slabs that overlap would give 2 rows per delivery. The task promises they do not, so check real data for it.

**Time complexity:** with n deliveries and s slabs the join checks up to `n·s` pairs, fine for a small slab table. Sorting costs `O(n log n)`.

**Common mistakes:** subtracting day-of-month numbers, using an inner join, and excluding `max_days`.
