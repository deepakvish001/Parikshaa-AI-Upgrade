WITH received AS (
  SELECT sku, SUM(qty) AS total_in
  FROM inward
  GROUP BY sku
),
dispatched AS (
  SELECT sku, SUM(qty) AS total_out
  FROM outward
  GROUP BY sku
),
position AS (
  SELECT s.sku, s.item, s.reorder_level,
         COALESCE(r.total_in, 0) AS total_in,
         COALESCE(d.total_out, 0) AS total_out,
         COALESCE(r.total_in, 0) - COALESCE(d.total_out, 0) AS stock
  FROM skus AS s
  LEFT JOIN received AS r ON r.sku = s.sku
  LEFT JOIN dispatched AS d ON d.sku = s.sku
)
SELECT sku, item, total_in, total_out, stock,
       reorder_level - stock AS shortfall
FROM position
WHERE stock <= reorder_level
ORDER BY shortfall DESC, sku;
