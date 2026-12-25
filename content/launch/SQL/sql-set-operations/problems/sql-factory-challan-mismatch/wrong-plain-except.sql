SELECT supplier_id, challan_no, qty, 'store' AS found_only_in, 1 AS copies
FROM (SELECT supplier_id, challan_no, qty FROM store_register
      EXCEPT SELECT supplier_id, challan_no, qty FROM supplier_statement)
UNION ALL
SELECT supplier_id, challan_no, qty, 'statement', 1
FROM (SELECT supplier_id, challan_no, qty FROM supplier_statement
      EXCEPT SELECT supplier_id, challan_no, qty FROM store_register)
ORDER BY supplier_id, challan_no, qty;
