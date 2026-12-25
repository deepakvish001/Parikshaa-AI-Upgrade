SELECT s.sale_id, s.product_id,
       COALESCE(SUM(l.quantity), 0) AS units_sold,
       COALESCE(SUM(r.quantity), 0) AS units_returned
FROM sales AS s
LEFT JOIN order_lines AS l
  ON l.product_id = s.product_id
 AND l.ordered_at >= s.starts_on
 AND (s.ends_on IS NULL OR l.ordered_at < date(s.ends_on, '+1 day'))
LEFT JOIN returns AS r ON r.line_id = l.line_id
GROUP BY s.sale_id, s.product_id
ORDER BY units_sold DESC, s.sale_id;
