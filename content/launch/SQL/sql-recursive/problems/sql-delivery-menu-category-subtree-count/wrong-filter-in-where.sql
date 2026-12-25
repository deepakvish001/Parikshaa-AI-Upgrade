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
WHERE i.is_available = 1 OR i.item_id IS NULL
GROUP BY t.category_id, t.name
ORDER BY items_count DESC, t.category_id;
