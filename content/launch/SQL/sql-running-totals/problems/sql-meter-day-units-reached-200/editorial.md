## Problem

**Find, for each meter and month, the entry that first took the total to 200 units.**

## Understand The Problem

The total restarts every month. `>= 200` counts, so landing exactly on 200 is enough. Corrections are negative, so a total can fall and rise again.

> **Note:** "First" means first in `(used_on, entry_id)` order. Two entries can share a date.

## Coming Up With The Solution

**Why this example?** A meter stands at 170 and has entries of 40 and 25 on one date. The limit is reached by the first of them, at 210, not at 235.

Work in two steps. Step one gives every entry its total so far. Step two keeps entries with a total of at least 200 and numbers them per meter and month; number 1 is the answer. A window result cannot be used in `WHERE` of the same query, so `WITH` separates the steps.

> **Note:** Looking for "was below, now at or above" can match twice after a correction. Taking the first hit cannot.

## Writing The Solution

The first tab follows the two steps. The second builds totals with a self-join and uses `NOT EXISTS` to reject later hits.

[[code-tabs]]

## Testing / Reflection

A meter's totals run 90, 170, 210, 235, 295. The first total of at least 200 is 210. A meter that ends at 180 never appears.

**Time complexity:** the window solution sorts twice, `O(N log N)`. The self-join grows with the square of the entries one meter has in a month.

Common mistakes: using `>`, leaving the month out of the partition, and ordering by date alone.
