WITH order_totals AS (
  SELECT o.zone, SUM(i.price * i.quantity) AS total
  FROM orders AS o
  JOIN order_items AS i ON i.order_id = o.order_id
  WHERE o.status = 'placed'
  GROUP BY o.order_id, o.zone
),
counted AS (
  SELECT s.zone, s.slab_id, s.min_value, s.fee,
         (SELECT COUNT(*)
          FROM order_totals AS t
          WHERE t.zone = s.zone
            AND t.total >= s.min_value
            AND t.total < COALESCE(s.max_value, t.total + 1)) AS orders_count
  FROM fee_slabs AS s
)
SELECT zone, slab_id, orders_count, orders_count * fee AS fee_total
FROM counted
ORDER BY zone, min_value;
