## Problem

**Build the scoreboard: entries and total points for each house, best first.**

## Understand The Problem

"For each house" asks for `GROUP BY house`. After grouping, `COUNT` and `SUM` work separately inside every house.

> **Note:** `SUM` skips NULL values, but if a group has nothing else, the sum is NULL, not 0.

## Coming Up With The Solution

Picture Ganga with two undecided entries, and Yamuna with a penalty of -5.

**Why this example?** It tests a group with no numbers and a total below zero.

Ganga has 2 entries, so we count rows with `COUNT(*)`, not values with `COUNT(points)`. Its total must show 0, so wrap the sum in `COALESCE`. Then 0 ranks above -5, as it should.

Filtering with `WHERE points > 0` looks tidy but is wrong: it throws away entries that still have to be counted.

## Writing The Solution

Group by `house`, select the two aggregates, and order by the total, high to low. The name `total_points` can be used in `ORDER BY`. Adding `house` as the second sort key settles ties.

[[code-tabs]]

## Testing / Reflection

On the sample, Ganga leads with 9. Yamuna and Kaveri are level on 5, and Kaveri is listed first because K comes before Y. An empty table has no groups, so it returns no rows.

**Time complexity:** one scan, then sorting to form the groups, `O(n log n)`; the final sort of the few houses is tiny.

**Common mistakes:** a NULL total; `COUNT(points)` for entries; no tie-break; filtering rows that must be counted.
