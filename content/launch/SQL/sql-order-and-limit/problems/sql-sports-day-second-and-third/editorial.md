## Problem

**Return the 2nd and 3rd fastest rows of the race.**

In the sample, bib 12 is the fastest, so the answer is bib 8 and then bib 25.

## Understand The Problem

You need a sorted list, and then a slice of it: skip 1 row, take 2 rows.

> **Note:** `LIMIT 2 OFFSET 1` first skips 1 row and then returns at most 2. It only makes sense after an `ORDER BY` that fixes one order.

## Coming Up With The Solution

Imagine times 11000, 11000, 12000, with bibs 9, 4 and 1.

**Why this example?** The two winners tie. The list is bib 4, bib 9, bib 1, so the 2nd row is bib 9. Removing the fastest time would lose both tied runners, and sorting without `bib_no` leaves their order open.

So sort by `time_ms`, then by `bib_no`. Do not use the name as the tie-break, because the task asks for the bib number and names can repeat.

## Writing The Solution

Order, skip one, take two. The second tab writes the same slice in the short form `LIMIT 1, 2`, where the first number is the offset.

[[code-tabs]]

## Testing / Reflection

With 2 runners, skipping 1 leaves one row. With 1 runner, nothing is left, and an empty result is correct.

**Time complexity:** one scan and a sort of `n` rows, `O(n log n)`.

**Common mistakes:** `LIMIT 2` without the offset, a missing tie-break, and filtering out the best time instead of skipping one row.
