## Problem

**Explode every build order down to base parts and add up how many of each are needed.**

## Understand The Problem

Quantities **multiply** along a path and **add** across paths. Three desks, two drawers per desk and six screws per drawer is 36 screws; the frame's screws come on top.

> **Note:** Two different paths can carry exactly the same numbers. They are still two separate demands.

**Why this example?** Screws reach the desk through both the frame and the drawers.

## Coming Up With The Solution

Start a recursive CTE with the orders themselves: `(part_id, units)`. Each step looks up the children of a part in `bom` and multiplies the quantity. Nothing is totalled during the walk; every path keeps its own row.

Use `UNION ALL`. Plain `UNION` removes identical rows, so a left leg and a right leg that both need 4 bolts would contribute only 4.

Because the anchor is the orders, a direct order for a screw is already a row. No part contains itself, so the walk ends.

Finally keep only rows whose part has no children, group by `part_id` (not name), sum, and drop totals of 0.

## Writing The Solution

[[code-tabs]]

```sql
WITH RECURSIVE need(part_id, qty) AS (
  SELECT part_id, units FROM build_orders
  UNION ALL
  SELECT b.child_id, n.qty * b.qty
  FROM need AS n
  JOIN bom AS b ON b.parent_id = n.part_id
)
SELECT p.part_id, p.name, SUM(n.qty) AS total_qty
FROM need AS n
JOIN parts AS p ON p.part_id = n.part_id
WHERE NOT EXISTS (SELECT 1 FROM bom AS b WHERE b.parent_id = n.part_id)
GROUP BY p.part_id, p.name
HAVING SUM(n.qty) > 0
ORDER BY total_qty DESC, p.part_id;
```

## Testing / Reflection

Test two equal paths, two identical orders, a spare-part order, a 0-unit order and a kit five levels deep, and check each total by hand.

Time complexity: the walk makes one row per path from an ordered part, not per part. With heavily shared sub-assemblies that can grow quickly; grouping duplicate orders first reduces it. Each step is an index lookup on `bom` by `parent_id` (the primary key), then one sort for `GROUP BY` and `ORDER BY`, O(r log r) for `r` walk rows.

A recursive query cannot call `SUM` inside its own recursive step, which is another reason to add up only at the very end.
