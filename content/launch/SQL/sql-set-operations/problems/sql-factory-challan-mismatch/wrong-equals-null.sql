SELECT supplier_id, challan_no, qty, 'store' AS found_only_in, COUNT(*) AS copies
FROM store_register AS s
WHERE NOT EXISTS (SELECT 1 FROM supplier_statement AS t
                  WHERE t.supplier_id = s.supplier_id AND t.challan_no = s.challan_no AND t.qty = s.qty)
GROUP BY supplier_id, challan_no, qty
UNION ALL
SELECT supplier_id, challan_no, qty, 'statement', COUNT(*)
FROM supplier_statement AS t
WHERE NOT EXISTS (SELECT 1 FROM store_register AS s
                  WHERE s.supplier_id = t.supplier_id AND s.challan_no = t.challan_no AND s.qty = t.qty)
GROUP BY supplier_id, challan_no, qty
ORDER BY supplier_id, challan_no, qty;
