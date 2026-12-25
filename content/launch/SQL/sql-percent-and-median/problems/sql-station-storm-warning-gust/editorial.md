## Problem

**Find each station's 90th percentile gust by the nearest-rank rule.**

## Understand The Problem

Percentiles have several definitions, so the stem fixes one: sort, take rank "0.9 times `n`, rounded up", read that value.

> **Note:** Never guess a percentile rule. Ask which one is wanted, because different rules give different answers on small groups.

## Coming Up With The Solution

**Why this example?** With 10 readings the rank is exactly 9, so you can count along the sorted list by hand. Kovalam's 9th value is 52.

Now take 7 readings. 0.9 × 7 is 6.3, so the rank is 7: the largest value. Cutting 6.3 down to 6 would give another answer.

To round up without decimals, use `(9 * n + 9) / 10`. Integer division cuts the fraction, and adding 9 first turns that into rounding up.

## Writing The Solution

Drop NULLs, number the rows with `ROW_NUMBER()`, count them with `COUNT(*) OVER`, and keep the row at the rank. The second tab takes the smallest value that has at least 90% of readings at or below it.

[[code-tabs]]

## Testing / Reflection

Test 1, 2, 7, 10 and 11 readings, many equal values, and a station with only NULLs.

**Time complexity:** one sort per station, `O(N log N)` overall.

**Common mistakes:** rounding the rank down, ranking only distinct values, or using `PERCENT_RANK() <= 0.9`, which is a different rule.
