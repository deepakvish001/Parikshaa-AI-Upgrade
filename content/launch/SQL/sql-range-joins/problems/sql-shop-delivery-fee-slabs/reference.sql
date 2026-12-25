WITH order_totals AS (
  SELECT o.order_id, o.zone, SUM(i.price * i.quantity) AS total
  FROM orders AS o
  JOIN order_items AS i ON i.order_id = o.order_id
  WHERE o.status = 'placed'
  GROUP BY o.order_id, o.zone
)
SELECT s.zone,
       s.slab_id,
       COUNT(t.order_id) AS orders_count,
       COUNT(t.order_id) * s.fee AS fee_total
FROM fee_slabs AS s
LEFT JOIN order_totals AS t
  ON t.zone = s.zone
 AND t.total >= s.min_value
 AND (s.max_value IS NULL OR t.total < s.max_value)
GROUP BY s.slab_id, s.zone, s.min_value, s.fee
ORDER BY s.zone, s.min_value;
