WITH line_best AS (
  SELECT l.order_id, l.amount,
         l.amount * COALESCE((
           SELECT MAX(f.percent)
           FROM offers AS f
           WHERE f.category = l.category
             AND o.ordered_on BETWEEN f.starts_on AND COALESCE(f.ends_on, '9999-12-31')
         ), 0) / 100 AS off
  FROM order_lines AS l
  JOIN orders AS o ON o.order_id = l.order_id
)
SELECT order_id,
       SUM(amount) AS gross,
       SUM(off) AS discount,
       SUM(amount) - SUM(off) AS payable
FROM line_best
GROUP BY order_id
ORDER BY discount DESC, order_id;
