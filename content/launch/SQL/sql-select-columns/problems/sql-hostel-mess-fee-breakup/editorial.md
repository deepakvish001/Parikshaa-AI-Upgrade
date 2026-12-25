## Problem

**List the different fee slips: food charge, total with the fixed Rs 150, and a third of the total.**

In the first sample, rolls 1 and 2 both ate 30 days at Rs 90, so one row (2700, 2850, 950.0) stands for both.

## Understand The Problem

All three columns are computed. Repeats are removed on the results, not on the students.

> **Note:** `DISTINCT` looks at the whole selected row. It is not tied to the first column.

## Coming Up With The Solution

The first two columns are plain arithmetic. The third divides by 3. **Why this example?** A total of 2425 split in 3 is 808.33. Writing `/ 3` divides two whole numbers and gives 808, so the paise are lost before `ROUND` can keep them. Writing `/ 3.0` keeps the fraction.

Now think about repeats. 20 days at Rs 90 and 30 days at Rs 60 are different inputs, but both make a food charge of 1800. The slips are equal, so only one may appear.

## Writing The Solution

Put `DISTINCT` right after `SELECT`. The second query picks the distinct food charges first and builds the rest from them.

[[code-tabs]]

## Testing / Reflection

Dry run on roll 4: 0 days gives 0, total 150, instalment 50.0. The fixed charge still applies.

**Time complexity:** one scan of `n` rows, plus removing repeats, which SQLite does with a temporary sorted structure in `O(n log n)`.

**Common mistakes:** dividing by 3 instead of 3.0; calling `ROUND` without the 2; removing repeats from the input columns only.
