## Problem

**For every row, show the student and the marks as a whole-number percentage.**

In the first sample Asha scored 50 out of 50, so her percentage is 100. Ravi scored 0 out of 25, so his is 0. Meena scored 13 out of 30, which is 43.33, so we show 43.

## Understand The Problem

We need one new column worked out from two others, `scored` and `max_marks`. The number of rows stays the same, and the order does not matter. The part after the point is dropped, not rounded.

> **Note:** In SQLite, a whole number divided by a whole number gives a whole number. So `33 / 40` is 0, not 0.825.

## Coming Up With The Solution

The school formula is marks divided by full marks, times 100. **Why this example?** Try 33 out of 40. Writing `33 / 40 * 100` gives 0, because the division runs first and throws the fraction away. Writing `33 * 100 / 40` divides 3300 by 40 and gives 82, which is what we want.

So the order of the two steps matters: multiply first, divide last.

## Writing The Solution

Select `student`, then the expression, and name it `percent` with `AS`. The second query divides with decimals and then uses `CAST` to drop the fraction.

[[code-tabs]]

## Testing / Reflection

Dry run: 50 out of 50 gives 5000 / 50 = 100, and 0 out of 25 gives 0. For Meena, 1300 / 30 = 43. Also try 2 out of 3, which must give 66, not 67.

**Time complexity:** one scan of the table, so `O(n)` for `n` rows. Nothing is sorted and no index is needed.

**Common mistakes:** dividing first; writing `100 / max_marks * scored`, which fails when the full marks are 30 or 150; rounding with `ROUND` when the task says to drop.
