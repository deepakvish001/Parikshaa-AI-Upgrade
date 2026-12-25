SELECT DISTINCT r.supplier_id, r.part_code, r.revision
FROM receipts AS r
WHERE NOT EXISTS (
  SELECT 1
  FROM approved_list AS a
  WHERE a.status = 'approved'
    AND a.supplier_id = r.supplier_id
    AND a.part_code = r.part_code
    AND a.revision IS r.revision
)
ORDER BY r.supplier_id, r.part_code, r.revision;
