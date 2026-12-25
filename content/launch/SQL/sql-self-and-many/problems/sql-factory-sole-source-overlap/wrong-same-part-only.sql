WITH sole AS (
  SELECT part_id, MIN(supplier_id) AS supplier_id
  FROM offers
  WHERE ended_on IS NULL
  GROUP BY part_id
  HAVING COUNT(DISTINCT supplier_id) = 1
),
depends AS (
  SELECT DISTINCT b.product_id, s.supplier_id, s.part_id
  FROM bom AS b
  JOIN sole AS s ON s.part_id = b.part_id
)
SELECT x.product_id AS product_a, pa.name AS name_a, y.product_id AS product_b, pb.name AS name_b,
       COUNT(DISTINCT x.supplier_id) AS common_suppliers
FROM depends AS x
JOIN depends AS y ON y.part_id = x.part_id AND x.product_id < y.product_id
JOIN products AS pa ON pa.product_id = x.product_id
JOIN products AS pb ON pb.product_id = y.product_id
GROUP BY x.product_id, y.product_id
ORDER BY common_suppliers DESC, product_a, product_b;
