## Problem

Bill every subscriber for November 2026: the fee plus slab-wise charges for extra data.

## Understand The Problem

The answer needs a total, then an allowance check, then 2 prices. Writing all this in 1 `SELECT` repeats the same long expression again and again.

**Why this example?** It has 1 user just over the limit, 1 inside it and 1 with a few extra GB.

> **Note:** "Round up a started GB" is applied to the monthly extra. Rounding each session gives a different bill.

## Coming Up With The Solution

Give each step a name:

1. `used`: MB per subscriber. Start from `subscribers`, `LEFT JOIN` the log, and keep the date filter in `ON`. A `WHERE` filter would remove people with no usage.
2. `extra`: started GB over the allowance, `(MB + 1023) / 1024` with integer division.
3. `priced`: `MIN(extra_gb, slab_gb)` at the low rate and `MAX(extra_gb - slab_gb, 0)` at the high rate.

The end of the month is written as `used_at < '2026-12-01'`. A text such as `'2026-11-30 10:00:00'` is greater than `'2026-11-30'`, so `BETWEEN` loses the last day.

## Writing The Solution

The first tab follows these steps. The second adds 0 MB rows instead of a `LEFT JOIN` and prices with `CASE`.

[[code-tabs]]

## Testing / Reflection

Test exactly the allowance, 1 MB over it, exactly the end of the slab, a NULL meter reading and a subscriber with no sessions.

**Time complexity:** joining and grouping `N` sessions is `O(N log N)`; pricing and sorting `S` subscribers is `O(S log S)`.

> **Note:** Each CTE can be checked on its own: select from it and read the rows. That is the main gain of working one step at a time: a wrong bill can be traced to the exact step that made it.
