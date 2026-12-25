SELECT supplier_id, part_code, revision
FROM receipts
EXCEPT
SELECT supplier_id, part_code, revision
FROM approved_list
WHERE status = 'approved'
ORDER BY supplier_id, part_code, revision;
