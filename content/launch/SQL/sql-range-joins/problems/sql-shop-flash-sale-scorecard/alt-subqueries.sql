WITH sale_lines AS (
  SELECT s.sale_id, l.line_id, l.quantity
  FROM sales AS s
  JOIN order_lines AS l
    ON l.product_id = s.product_id
   AND date(l.ordered_at) >= s.starts_on
   AND date(l.ordered_at) <= COALESCE(s.ends_on, '9999-12-31')
)
SELECT s.sale_id,
       s.product_id,
       (SELECT COALESCE(SUM(x.quantity), 0) FROM sale_lines AS x WHERE x.sale_id = s.sale_id) AS units_sold,
       (SELECT COALESCE(SUM(r.quantity), 0)
        FROM sale_lines AS x
        JOIN returns AS r ON r.line_id = x.line_id
        WHERE x.sale_id = s.sale_id) AS units_returned
FROM sales AS s
ORDER BY units_sold DESC, s.sale_id;
