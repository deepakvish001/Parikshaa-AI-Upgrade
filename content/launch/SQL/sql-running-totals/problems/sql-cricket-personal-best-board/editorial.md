## Problem

**Beside each innings, show the batter's best score so far and say whether this innings broke it.**

## Understand The Problem

Rows with NULL `runs` mean the player did not bat, so they leave the board. Order is by date, then `match_no`. Equalling your best is **not** a new best.

> **Note:** A first innings of 0 is still `'yes'`: there is nothing earlier to beat.

## Coming Up With The Solution

**Why this example?** A batter scores 34, 12, 34 and then 51. `runs = best_so_far` is true both times, but only the first is new.

So the maximum that includes the current row cannot answer the question. We need the maximum of the rows **before** it. A frame that ends at `1 PRECEDING` gives exactly that. For the first innings the frame is empty and the result is NULL, which `COALESCE(best_before, -1)` turns into a score anyone beats.

> **Note:** `LAG` looks at one earlier innings only. A record must beat all of them.

## Writing The Solution

The first tab computes both maximums in a `WITH` step. The second left joins each innings to the earlier ones, so that a first innings keeps its row.

[[code-tabs]]

## Testing / Reflection

The scores 34, 12, 34, 51 give best values 34, 34, 34, 51 and answers yes, no, no, yes.

**Time complexity:** the windows need one sort per order, `O(N log N)`. The join compares each innings with all earlier ones, which grows with the square of one player's innings.

Common mistakes: using `>=`, ordering by match number although fixtures moved, and filtering NULL only after the comparison. Keep "before" and "up to now" apart in your head.
