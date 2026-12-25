## Problem

**For every category, count the available dishes in its whole subtree and find the cheapest one.**

## Understand The Problem

The tree has no fixed depth, so a chain of self-joins cannot be long enough. We need, for every category, the list of all categories inside it.

> **Note:** A subtree always includes its own root. Forgetting that loses dishes placed directly on a parent category.

**Why this example?** `Food` has no dish of its own, yet its count is 3 because of its two subcategories.

## Coming Up With The Solution

Build pairs `(top_id, category_id)` meaning "this category lies inside that one". The anchor pairs each category with itself. The recursive step takes a pair and replaces the second member by each of its children, keeping `top_id`. It stops by itself when it reaches leaves, because there are no cycles.

Each category now joins to every category it covers, and from there to dishes. Group by `category_id`, not by name, since names repeat.

The availability test belongs in the `ON` clause. That way a sold-out category still keeps its row with a count of 0.

## Writing The Solution

[[code-tabs]]

```sql
WITH RECURSIVE under(top_id, category_id) AS (
  SELECT category_id, category_id FROM categories
  UNION ALL
  SELECT u.top_id, c.category_id
  FROM under AS u
  JOIN categories AS c ON c.parent_id = u.category_id
)
SELECT t.category_id,
       t.name,
       COUNT(i.item_id) AS items_count,
       MIN(i.price) AS cheapest_price
FROM categories AS t
JOIN under AS u ON u.top_id = t.category_id
LEFT JOIN items AS i
  ON i.category_id = u.category_id
 AND i.is_available = 1
GROUP BY t.category_id, t.name
ORDER BY items_count DESC, t.category_id;
```

`COUNT(i.item_id)` ignores the NULL row that the `LEFT JOIN` makes for an empty category, and `MIN` of nothing is NULL.

## Testing / Reflection

Try five levels, a dish on a parent, two categories called "Rolls", everything sold out, and a child whose id is smaller than its parent's.

Time complexity: the closure has one row per (ancestor, descendant) pair, at most `c * h` rows for `c` categories and height `h`. Joining `n` dishes costs about O(n * h) rows, then a sort for the groups. An index on `parent_id` and on `items.category_id` helps.

The same closure also answers other subtree questions, such as total value or the deepest level, by changing only the final aggregate.
