## Problem

**For every user, give the root of their referral chain, their depth and the names along the way.**

## Understand The Problem

This is a walk down a forest: several trees, each starting at a root. The catch is deciding who the roots are. NULL is only one of three ways.

> **Note:** A recursive query only returns rows it can reach from the anchor. A user missed by the anchor, and everyone below them, disappears without any error.

**Why this example?** Chetan is two links from Asha, so one self-join is not enough to find his root.

## Coming Up With The Solution

The anchor selects all roots: NULL referrer, self-referral, or a referrer that `NOT EXISTS` in the table. Each root carries its own id, depth 0 and its name.

The recursive step joins users whose `referred_by` equals a user already in the chain. It copies `root_id`, adds 1 to `depth` and appends the name to `path`.

The self-referral bug is a one-step loop. A self-referrer is a root, and the step would find them again as their own child forever. `u.user_id <> c.user_id` blocks that. No longer loop exists, so the query ends.

## Writing The Solution

[[code-tabs]]

```sql
WITH RECURSIVE chain(user_id, root_id, depth, path) AS (
  SELECT u.user_id, u.user_id, 0, u.name
  FROM users AS u
  WHERE u.referred_by IS NULL
     OR u.referred_by = u.user_id
     OR NOT EXISTS (SELECT 1 FROM users AS r WHERE r.user_id = u.referred_by)
  UNION ALL
  SELECT u.user_id, c.root_id, c.depth + 1, c.path || ' > ' || u.name
  FROM chain AS c
  JOIN users AS u
    ON u.referred_by = c.user_id
   AND u.user_id <> c.user_id
)
SELECT user_id, root_id, depth, path
FROM chain
ORDER BY depth, user_id;
```

Do not assume a referrer has a smaller id than the people they bring; ids here are not in joining order.

## Testing / Reflection

Test a deleted referrer with followers, a self-referrer with followers, a chain of seven, and repeated names.

Time complexity: every user is produced once. With an index on `referred_by` the walk is about O(n log n); without one SQLite builds a temporary index. Path strings grow with depth, so text work is O(n * h). The final sort is O(n log n).

If longer loops were possible, we would also keep the visited ids in a column and refuse to step onto one of them again.
