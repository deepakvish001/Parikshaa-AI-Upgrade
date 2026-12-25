## Problem

Count the seats hidden inside comma-separated lists, add them per show, and subtract from the capacity.

## Understand The Problem

One booking row can hold many seats, so counting rows is wrong. A list with `k` commas has `k + 1` seats, except when there is no list at all. NULL and `''` mean zero seats. A show with no booking must still appear with all its seats free.

## Coming Up With The Solution

SQL has no "count the commas" function, but we can measure it. Remove every comma with `REPLACE` and compare the lengths: the difference is the number of commas.

1. `'A1,A2,A3'` has length 8, and 6 without commas, so 2 commas and 3 seats. **Why this example?** It shows the plus one.
2. `''` has 0 commas. The formula says 1 seat. **Why this example?** It is the trap: the empty list needs its own branch.
3. `'BOX12'`. **Why this example?** Dividing the length by 3 only works for two-character labels.

The condition `b.seats <> ''` is true only for a real list. For NULL it is unknown, so `CASE` also falls to `ELSE 0`.

> **Note:** The add-one belongs inside the `SUM`, once per booking. Outside it, you would add one per show.

## Writing The Solution

Use `LEFT JOIN` from `shows`, so unbooked shows survive with a NULL booking, and group by the show. `COALESCE` keeps the total at 0. Another way is a recursive CTE that cuts one seat at a time and counts the pieces; it also lets you inspect the labels, but it does more work.

[[code-tabs]]

## Testing / Reflection

On the first sample, `'A1,A2,A3'` gives 3, `'B4'` gives 1 and `'C7,C8'` gives 2.

**Time complexity:** one pass over the bookings with a hash or index lookup per show, then a sort of the shows: `O(B * L + S log S)`, where `L` is the list length. In a real system, one row per seat is the better design.

**Common mistakes:** forgetting the plus one, counting `''` as a seat, and using an inner join.
