## Problem

Show conduct points after every entry. They restart each season and are never negative.

## Understand The Problem

This is a running total with a floor. When the floor stops a fall, the lost part never comes back.

> **Note:** `MAX(0, running_sum)` is not enough. The sum underneath stays negative and silently cancels later offences.

## Coming Up With The Solution

**Why this example?** Take the changes 3, -5, 2. The true points are 3, 0, 2. The plain running total is 3, -2, 0.

The plain total at the second entry is -2. That is exactly how much the floor threw away. So add it back: at the third entry, 0 - (-2) = 2.

In general, the amount thrown away so far is the lowest value the plain total has reached, if that value is below 0. So:

`points = total - MIN(0, lowest total so far)`

The lowest total so far is a running `MIN`, a second window over the first. A window cannot sit inside another window, so compute the total in a CTE.

The other way is to walk the rows 1 at a time with a recursive CTE and clamp after every step.

## Writing The Solution

Both windows use `PARTITION BY player, season`, the order `match_day, entry_id` and a `ROWS` frame.

[[code-tabs]]

Inside `MIN(0, ...)`, the 2 arguments make it the ordinary smaller-of-two function.

## Testing / Reflection

Try a negative first entry, a pending report and 2 entries on 1 day.

**Time complexity:** sorting costs `O(N log N)`; each window is 1 pass. The recursive walk takes N steps and needs a quick way to find the next row.

**Takeaway:** a floor equals the running total minus its deepest dip below 0.
