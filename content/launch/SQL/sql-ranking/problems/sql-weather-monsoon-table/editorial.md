## Problem

**Total each station's monsoon rain and place the stations inside their district.**

## Understand The Problem

There are two steps: many daily rows become one total per station, then those totals are compared within a district. A silent station still belongs in the table, with 0.

> **Note:** "Every station" means `stations` is the table we start from.

## Coming Up With The Solution

**Why this example?** A May reading of 300 mm sits next to the season's rows. If the date condition is wrong, that station jumps to first place.

Join with `LEFT JOIN`, and put the date condition in `ON`. In `WHERE` it would remove stations whose readings are all outside the season. `SUM` of nothing is NULL, so wrap it in `COALESCE`.

## Writing The Solution

Build the totals in a CTE with `GROUP BY` station. Then `RANK()` over each district, ordered by the total descending. The second tab counts the larger totals in the district.

[[code-tabs]]

## Testing / Reflection

In the first sample, Ghat totals 180 and is first; Fort and Lake share second place with 90. The May reading is not added.

**Time complexity:** the join and grouping are about `O(N log S)` with the primary key on `readings`; ranking sorts only the `S` station totals, `O(S log S)`.

> **Note:** Window functions run after `GROUP BY`, so they rank totals, never daily rows.

**Common mistakes:** date filter in `WHERE`; leaving NULL instead of 0; `DENSE_RANK`, which gives 3 where the rule says 4 after a three-way tie for first.

**Follow-up:** to show only the district leaders, keep `district_place = 1`, and every joint leader stays.
