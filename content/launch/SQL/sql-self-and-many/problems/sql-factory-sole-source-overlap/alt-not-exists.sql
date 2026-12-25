SELECT pa.product_id AS product_a, pa.name AS name_a, pb.product_id AS product_b, pb.name AS name_b,
       COUNT(DISTINCT o.supplier_id) AS common_suppliers
FROM offers AS o
JOIN bom AS x ON x.part_id = o.part_id
JOIN offers AS o2 ON o2.supplier_id = o.supplier_id AND o2.ended_on IS NULL
JOIN bom AS y ON y.part_id = o2.part_id AND x.product_id < y.product_id
JOIN products AS pa ON pa.product_id = x.product_id
JOIN products AS pb ON pb.product_id = y.product_id
WHERE o.ended_on IS NULL
  AND NOT EXISTS (SELECT 1 FROM offers AS r WHERE r.part_id = o.part_id AND r.ended_on IS NULL AND r.supplier_id <> o.supplier_id)
  AND NOT EXISTS (SELECT 1 FROM offers AS r WHERE r.part_id = o2.part_id AND r.ended_on IS NULL AND r.supplier_id <> o2.supplier_id)
GROUP BY pa.product_id, pb.product_id
ORDER BY common_suppliers DESC, product_a, product_b;
