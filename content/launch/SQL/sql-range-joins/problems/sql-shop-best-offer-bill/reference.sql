WITH line_best AS (
  SELECT l.line_id, l.order_id, l.amount,
         COALESCE(MAX(f.percent), 0) AS percent
  FROM order_lines AS l
  JOIN orders AS o ON o.order_id = l.order_id
  LEFT JOIN offers AS f
    ON f.category = l.category
   AND o.ordered_on >= f.starts_on
   AND (f.ends_on IS NULL OR o.ordered_on <= f.ends_on)
  GROUP BY l.line_id, l.order_id, l.amount
)
SELECT order_id,
       SUM(amount) AS gross,
       SUM(amount * percent / 100) AS discount,
       SUM(amount - amount * percent / 100) AS payable
FROM line_best
GROUP BY order_id
ORDER BY discount DESC, order_id;
