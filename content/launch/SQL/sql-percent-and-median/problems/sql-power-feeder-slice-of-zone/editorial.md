## Problem

**List the feeders that carry at least a quarter of their zone's November units, with their share of the zone and of the whole city.**

## Understand The Problem

Each feeder needs three numbers: its own units, its zone's total and the city's total. A plain `GROUP BY zone` would lose the feeder rows.

> **Note:** A share is only as right as its denominator. Say out loud which rows the total covers before you divide.

## Coming Up With The Solution

**Why this example?** In sample 1 North delivers 1000 units and the city 2000. Canal Road's 400 is 40% of North but 20% of the city. Spare Line is left out of the list. A small feeder with some units would be left out too, yet its units would still belong to both totals.

So work in three steps. First add the entries up to one row per feeder. Then attach the totals with a window: `SUM(units) OVER (PARTITION BY zone)` for the zone and `SUM(units) OVER ()` for the city. Only then filter.

A `WHERE` runs before window functions in the same query, so filtering early would shrink the city total.

## Writing The Solution

Divide with `100.0`, because integer division cuts `37.5` down to `37`. Test the quarter rule with whole numbers, `4 * units >= zone_units`, which avoids rounding trouble. The second tab builds the totals with grouped subqueries and joins.

[[code-tabs]]

## Testing / Reflection

Check a feeder at exactly 25% (it stays), a zone with total 0, unread meters and entries dated 31 October or 1 December.

**Time complexity:** one join and grouping, then a sort for the zone window: `O(E + F log F)` for `E` entries and `F` feeders.

**Common mistakes:** filtering before the city total, integer division, and forgetting the month.
