## Problem

List the days that end two rises in a row at a station. In sample 1, 03 May qualifies because the temperature went 38.0, 39.5, 41.0.

## Understand The Problem

Three rows of one station are involved: today, one back and two back. Both steps must go **up**: today beats yesterday, and yesterday beats the day before.

> **Note:** "Higher than both earlier days" is a different rule. For 40.0 after 38.0 and 39.0 the two agree, but 39.0, 38.0, 40.0 passes only the wrong one.

## Coming Up With The Solution

**Why this example?** Sample 1 has a dip on 04 May, so the count of rises has to start again after it.

`LAG(max_temp, 1)` gives the value one row back and `LAG(max_temp, 2)` gives it two rows back. Both use `PARTITION BY station ORDER BY reading_date`. A window result cannot be tested in the same `WHERE`, so compute the two values in a CTE and filter outside.

NULL needs no extra code. Any comparison with NULL is unknown, and `WHERE` drops unknown rows. Removing NULL rows earlier would glue distant days together.

## Writing The Solution

The tabs show the two look-backs, and a version that numbers the rows and joins each to the two before it.

[[code-tabs]]

The inner joins are safe here, because a row without two predecessors can never qualify.

## Testing / Reflection

Test equal temperatures, a failed sensor, a station with only two rows and a missing date.

**Time complexity:** the rows are sorted once per window definition, `O(N log N)`, then filtered in one pass. Both look-backs share the same order.

**Takeaway:** write each step of the rule as its own comparison.
