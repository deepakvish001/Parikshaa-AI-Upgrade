WITH s AS (
  SELECT supplier_id, challan_no, qty,
         ROW_NUMBER() OVER (PARTITION BY supplier_id, challan_no, qty) AS copy_no
  FROM store_register
),
t AS (
  SELECT supplier_id, challan_no, qty,
         ROW_NUMBER() OVER (PARTITION BY supplier_id, challan_no, qty) AS copy_no
  FROM supplier_statement
),
left_over AS (
  SELECT *, 'store' AS found_only_in FROM (SELECT * FROM s EXCEPT SELECT * FROM t)
  UNION ALL
  SELECT *, 'statement' FROM (SELECT * FROM t EXCEPT SELECT * FROM s)
)
SELECT supplier_id, challan_no, qty, found_only_in, COUNT(*) AS copies
FROM left_over
GROUP BY supplier_id, challan_no, qty, found_only_in
ORDER BY supplier_id, challan_no, qty;
