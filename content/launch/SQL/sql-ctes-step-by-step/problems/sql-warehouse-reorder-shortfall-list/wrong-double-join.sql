WITH position AS (
  SELECT s.sku, s.item, s.reorder_level,
         COALESCE(SUM(i.qty), 0) AS total_in,
         COALESCE(SUM(o.qty), 0) AS total_out,
         COALESCE(SUM(i.qty), 0) - COALESCE(SUM(o.qty), 0) AS stock
  FROM skus AS s
  LEFT JOIN inward AS i ON i.sku = s.sku
  LEFT JOIN outward AS o ON o.sku = s.sku
  GROUP BY s.sku, s.item, s.reorder_level
)
SELECT sku, item, total_in, total_out, stock, reorder_level - stock AS shortfall
FROM position
WHERE stock < reorder_level
ORDER BY shortfall DESC, sku;
