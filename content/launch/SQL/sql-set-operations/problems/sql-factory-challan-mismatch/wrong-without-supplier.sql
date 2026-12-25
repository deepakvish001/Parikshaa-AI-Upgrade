WITH both_sides AS (
  SELECT supplier_id, challan_no, qty, 1 AS side FROM store_register
  UNION ALL
  SELECT supplier_id, challan_no, qty, -1 FROM supplier_statement
)
SELECT MIN(supplier_id) AS supplier_id, challan_no, qty,
       CASE WHEN SUM(side) > 0 THEN 'store' ELSE 'statement' END AS found_only_in,
       ABS(SUM(side)) AS copies
FROM both_sides
GROUP BY challan_no, qty
HAVING SUM(side) <> 0
ORDER BY supplier_id, challan_no, qty;
