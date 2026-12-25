SELECT DISTINCT supplier_id, part_code, revision
FROM receipts
WHERE (supplier_id, part_code) NOT IN (
  SELECT supplier_id, part_code FROM approved_list WHERE status = 'approved'
)
ORDER BY supplier_id, part_code, revision;
