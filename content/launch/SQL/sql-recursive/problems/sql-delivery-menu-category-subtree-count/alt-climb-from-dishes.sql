WITH RECURSIVE chain(item_id, price, category_id) AS (
  SELECT item_id, price, category_id FROM items WHERE is_available = 1 AND category_id IS NOT NULL
  UNION ALL
  SELECT ch.item_id, ch.price, c.parent_id
  FROM chain AS ch
  JOIN categories AS c ON c.category_id = ch.category_id
  WHERE c.parent_id IS NOT NULL
)
SELECT t.category_id, t.name, COUNT(ch.item_id) AS items_count, MIN(ch.price) AS cheapest_price
FROM categories AS t
LEFT JOIN chain AS ch ON ch.category_id = t.category_id
GROUP BY t.category_id, t.name
ORDER BY items_count DESC, t.category_id;
