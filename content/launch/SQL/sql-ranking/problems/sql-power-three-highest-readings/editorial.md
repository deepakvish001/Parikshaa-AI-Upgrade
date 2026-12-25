## Problem

**Find every meter whose October reading is among the three highest distinct values.**

## Understand The Problem

The limit is on values, not on meters. If eight homes used the top value, all eight are level 1, and two more values still follow.

> **Note:** Ask "top three what?" early. Three rows, three positions and three different values are three different questions.

## Coming Up With The Solution

**Why this example?** Two homes share the third value, 390. `LIMIT 3` on rows would drop one of them for no reason.

We need a number that rises by one each time the value changes, with no holes. That is `DENSE_RANK`. `RANK` jumps after a tie: with two homes on top, the next value gets 3, and a real third value is lost.

## Writing The Solution

Keep October rows with a reading, rank them by units descending, then keep levels up to 3 and join the consumer. The filter must be inside the CTE, otherwise other months take up levels. The second tab picks three distinct values first and counts how many of them are larger.

[[code-tabs]]

## Testing / Reflection

In the first sample, 610 is level 1, 455 is level 2 and both homes on 390 are level 3. The September reading of 200 plays no part.

**Time complexity:** one scan of `bills`, a sort of October's readings, `O(N log N)`, and a primary-key lookup for each listed meter.

> **Note:** A zero reading is a real value and can be in the top three when October is quiet.

**Common mistakes:** `RANK` in place of `DENSE_RANK`; ranking all months and filtering later; `LIMIT 3` without `DISTINCT` inside a subquery, which returns repeated values and so fewer levels.
