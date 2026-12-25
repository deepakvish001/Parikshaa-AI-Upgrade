## Problem

For one report date, find the plan of every subscriber from a log in which rows are only ever added.

## Understand The Problem

3 things decide the answer. Future rows do not count yet. Among the rest, the newest `effective_date` wins, and on equal dates the larger `record_id` wins. Finally, a winning `'cancel'` means the person has no plan.

**Why this example?** Asha changes plan exactly on the report date, Bilal comes back after a cancellation, and Charu and Dev have rows that are still in the future.

> **Note:** The order of data entry is not the order of time. A back-dated row has a large `record_id` but an old date.

## Coming Up With The Solution

The question "latest row per subscriber" is the classic top-1-per-group:

1. Join `plan_records` to `report` and keep dates up to the report date. An empty `report` then gives 0 rows by itself.
2. Number each subscriber's rows with `ROW_NUMBER()`, newest first, using both sort keys.
3. Keep number 1.
4. Only now require `action = 'set'`.

If step 4 is done first, the cancel row disappears and the plan before it looks like the latest one.

## Writing The Solution

The first tab ranks with a window function. The second asks, for each subscriber, for the single `record_id` in force.

[[code-tabs]]

## Testing / Reflection

Test a row dated on the report date, 2 rows on one date in both entry orders, a cancel after a plan, a plan after a cancel, and a subscriber with no rows.

**Time complexity:** ranking `N` records is `O(N log N)` for the sort; the join to subscribers uses the primary key.

> **Note:** `MAX(effective_date)` joined back to the table returns every row of that date, so it is not a tie-break.
