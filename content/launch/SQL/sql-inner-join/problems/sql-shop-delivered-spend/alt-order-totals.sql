WITH totals AS (
  SELECT o.customer_id, SUM(i.quantity * i.unit_price) AS amount
  FROM order_items AS i
  JOIN orders AS o ON o.order_id = i.order_id
  WHERE o.delivered_on IS NOT NULL
  GROUP BY o.customer_id
)
SELECT c.customer_id, c.name, t.amount AS spent
FROM totals AS t
JOIN customers AS c ON c.customer_id = t.customer_id
ORDER BY spent DESC, c.customer_id;
