WITH line_returns AS (
  SELECT line_id, SUM(quantity) AS units_back
  FROM returns
  GROUP BY line_id
)
SELECT MIN(s.sale_id) AS sale_id,
       s.product_id,
       COALESCE(SUM(l.quantity), 0) AS units_sold,
       COALESCE(SUM(r.units_back), 0) AS units_returned
FROM sales AS s
LEFT JOIN order_lines AS l
  ON l.product_id = s.product_id
 AND l.ordered_at >= s.starts_on
 AND (s.ends_on IS NULL OR l.ordered_at < date(s.ends_on, '+1 day'))
LEFT JOIN line_returns AS r ON r.line_id = l.line_id
GROUP BY s.product_id
ORDER BY units_sold DESC, sale_id;
