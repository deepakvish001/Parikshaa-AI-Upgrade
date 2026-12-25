## Problem

For every running show, find the empty minutes before the next show in that hall that day. In sample 1 the 10:00 show ends at 12:30 and the next starts at 13:00, so the answer is 30.

## Understand The Problem

This time each row looks **forward**. The next show must be on the same screen, on the same date, and not cancelled.

> **Note:** Cancelled rows must leave before the window runs. If you filter them afterwards, one of them can still be picked as the next show.

## Coming Up With The Solution

**Why this example?** Picture shows at 09:00, 12:00 (cancelled) and 15:00, then one next morning. Both traps show up at once.

- `WHERE status = 'on'` removes cancelled shows.
- `PARTITION BY screen_no, date(starts_at)` gives one timeline per hall per day.
- `ORDER BY starts_at, show_id` fixes the order, even for equal start times.
- `LEAD(starts_at)` reads the following row. On the last row it is NULL, so the whole expression is NULL.

For minutes, take the difference of two `julianday()` values, multiply by 1440 and round, because the raw result is a decimal. Then subtract `runtime_min`.

## Writing The Solution

The tabs show `LEAD`, and a version that numbers the shows and left joins each number to the next one.

[[code-tabs]]

Keep the join a `LEFT JOIN`, or the last show of every day disappears.

## Testing / Reflection

Try a show starting after midnight, two shows at one time, an overlap (negative) and an unknown runtime.

**Time complexity:** one sort, `O(N log N)`, then a single pass. The numbered join sorts too, and then matches rows.

**Takeaway:** the partition says where "next" must stop.
