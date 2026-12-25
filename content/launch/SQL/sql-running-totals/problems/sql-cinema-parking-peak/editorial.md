## Problem

For each cinema, find the most cars that were inside together and the first moment this happened.

## Understand The Problem

The count inside changes only when a car comes or goes.

> **Note:** Overlapping one long stay is not the same as being inside together. 2 short visits can both overlap it and never meet each other.

## Coming Up With The Solution

**Why this example?** One car leaves at 18:00 while another arrives at 18:00. The rules say they never meet, so the order of equal times matters.

Break each slip into events: `+1` at `in_at` and `-1` at `out_at`. A NULL `out_at` gives no leaving event. Stack the 2 lists with `UNION ALL`, which keeps equal rows.

A running `SUM(step)` per cinema, ordered by time, is the number of cars inside. Order by `at, step`: at the same minute `-1` comes first, so the car leaves before the new one is counted.

Then rank the rows of each cinema by cars, highest first, and by time. Row number 1 is the answer.

The other way: the count can rise only when a car arrives. So at each `in_at`, join the cars that are inside then and count them.

## Writing The Solution

[[code-tabs]]

Keep the `ROWS` frame, so each event adds 1 step.

## Testing / Reflection

Try a car that never left, a swap at the same minute, a stay past midnight and 2 equal peaks.

**Time complexity:** the event method sorts 2N rows, `O(N log N)`. Counting at arrivals compares pairs of cars and can reach `O(N^2)`.

**Takeaway:** turn intervals into +1 and -1, and settle ties before you write the `ORDER BY`.
