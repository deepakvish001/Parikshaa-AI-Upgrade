SELECT l.order_id,
       SUM(l.amount) AS gross,
       SUM(l.amount * COALESCE(f.percent, 0) / 100) AS discount,
       SUM(l.amount - l.amount * COALESCE(f.percent, 0) / 100) AS payable
FROM order_lines AS l
JOIN orders AS o ON o.order_id = l.order_id
LEFT JOIN offers AS f
  ON f.category = l.category
 AND o.ordered_on >= f.starts_on
 AND (f.ends_on IS NULL OR o.ordered_on <= f.ends_on)
GROUP BY l.order_id
ORDER BY discount DESC, l.order_id;
