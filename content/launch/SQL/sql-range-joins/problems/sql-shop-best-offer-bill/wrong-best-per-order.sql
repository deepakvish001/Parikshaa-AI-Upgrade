WITH order_best AS (
  SELECT o.order_id, COALESCE(MAX(f.percent), 0) AS percent
  FROM orders AS o
  JOIN order_lines AS l ON l.order_id = o.order_id
  LEFT JOIN offers AS f
    ON f.category = l.category
   AND o.ordered_on >= f.starts_on
   AND (f.ends_on IS NULL OR o.ordered_on <= f.ends_on)
  GROUP BY o.order_id
)
SELECT l.order_id,
       SUM(l.amount) AS gross,
       SUM(l.amount * b.percent / 100) AS discount,
       SUM(l.amount - l.amount * b.percent / 100) AS payable
FROM order_lines AS l
JOIN order_best AS b ON b.order_id = l.order_id
GROUP BY l.order_id
ORDER BY discount DESC, l.order_id;
