WITH movements AS (
  SELECT sku, qty AS q_in, 0 AS q_out FROM inward
  UNION ALL
  SELECT sku, 0, qty FROM outward
  UNION ALL
  SELECT sku, 0, 0 FROM skus
),
totals AS (
  SELECT sku,
         COALESCE(SUM(q_in), 0) AS total_in,
         COALESCE(SUM(q_out), 0) AS total_out
  FROM movements
  GROUP BY sku
)
SELECT s.sku, s.item, t.total_in, t.total_out,
       t.total_in - t.total_out AS stock,
       s.reorder_level - (t.total_in - t.total_out) AS shortfall
FROM skus AS s
JOIN totals AS t ON t.sku = s.sku
WHERE t.total_in - t.total_out < s.reorder_level
ORDER BY shortfall DESC, s.sku;
