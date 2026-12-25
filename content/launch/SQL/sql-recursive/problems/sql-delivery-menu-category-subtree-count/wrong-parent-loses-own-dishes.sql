WITH RECURSIVE under(top_id, category_id) AS (
  SELECT parent_id, category_id FROM categories WHERE parent_id IS NOT NULL
  UNION ALL
  SELECT u.top_id, c.category_id
  FROM under AS u
  JOIN categories AS c ON c.parent_id = u.category_id
),
rows_under(top_id, category_id) AS (
  SELECT top_id, category_id FROM under
  UNION ALL
  SELECT category_id, category_id FROM categories AS leaf
  WHERE NOT EXISTS (SELECT 1 FROM categories AS k WHERE k.parent_id = leaf.category_id)
)
SELECT t.category_id,
       t.name,
       COUNT(i.item_id) AS items_count,
       MIN(i.price) AS cheapest_price
FROM categories AS t
JOIN rows_under AS u ON u.top_id = t.category_id
LEFT JOIN items AS i
  ON i.category_id = u.category_id
 AND i.is_available = 1
GROUP BY t.category_id, t.name
ORDER BY items_count DESC, t.category_id;
