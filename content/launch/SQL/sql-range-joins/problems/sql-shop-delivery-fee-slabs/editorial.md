## Problem

**Put every placed order into the slab that matches its total value, then count orders and fees per slab.**

## Understand The Problem

The slab depends on the order, not on a line. So the lines must become 1 total per order **before** the range join.

- The lower limit is included and the upper one is not.
- A NULL `max_value` is the open top slab.
- Every slab must appear, even an empty one.

## Coming Up With The Solution

Take an order with lines worth 300 and 300, and slabs 0 to 500 and 500 to 2000. Line by line, both lines fall in the first slab. The real total, 600, belongs to the second.

**Why this example?** It shows that joining too early gives a wrong slab and also counts 1 order twice.

**First make the row you want to match, then range join it.**

A total of exactly 500 must go to 1 slab only. `BETWEEN` includes both ends, so it would pick 2 slabs.

> **Note:** Half-open ranges, `>=` and `<`, let neighbouring slabs share a number safely.

## Writing The Solution

The reference builds `order_totals`, then does a `LEFT JOIN` from the slabs. The second tab counts with a subquery.

[[code-tabs]]

## Testing / Reflection

`COUNT(t.order_id)` gives 0 for an empty slab, because it skips NULL. `COUNT(*)` would give 1.

> **Note:** `t.total < s.max_value` is unknown when `max_value` is NULL, so test for NULL first.

**Time complexity:** totalling is one pass with grouping. The range join checks each slab against the orders of its zone, about `O(S × n)` for `S` slabs per zone without a helpful index.

**Common mistakes:** matching single lines, using `BETWEEN`, forgetting the open slab, and an inner join that hides empty slabs.
