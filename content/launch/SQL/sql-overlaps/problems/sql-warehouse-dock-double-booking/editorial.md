## Problem

**List each pair of live bookings on one dock whose time ranges share at least a moment, with the shared minutes.**

## Understand The Problem

Intervals here are half-open: the start belongs to the booking, the end does not.

> **Note:** Two half-open intervals overlap exactly when each one starts before the other ends.

- A NULL `status` is pending and still counts.
- Ids say nothing about time order.
- Each pair appears once.

## Coming Up With The Solution

**Why this example?** In sample 2, booking 12 clashes with both 11 and 13, yet 11 and 13 do not clash, so we must test pairs, not chains. Also imagine the ids swapped: the higher id would start first, and "does the second start inside the first" would miss it.

Listing every way two ranges can cross (left, right, inside, around) is long and error prone. Think about the opposite: they do **not** overlap when one ends before the other starts. Negating that gives just two comparisons, `a.starts_at < b.ends_at` and `b.starts_at < a.ends_at`.

Join the table to itself on the dock, keep `b.booking_id > a.booking_id` for one copy of each pair, and drop cancelled rows on both sides. The shared part runs from the later start, `MAX(...)`, to the earlier end, `MIN(...)`.

## Writing The Solution

`status IS NOT 'cancelled'` keeps NULL rows, while `<>` would silently lose them. The text format sorts like time, so plain comparison is safe.

[[code-tabs]]

## Testing / Reflection

In sample 1, only bookings 1 and 2 clash, for 30 minutes. A booking starting at 10:30, when 2 ends, would not be listed.

**Time complexity:** the self join compares pairs within a dock, so about `O(N^2 / D)` for `D` docks; an index on `(dock, starts_at)` narrows it. Sorting the output costs `O(P log P)` for `P` pairs.
