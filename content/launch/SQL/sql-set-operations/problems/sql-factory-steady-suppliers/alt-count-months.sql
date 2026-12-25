SELECT s.supplier_id, s.name
FROM suppliers AS s
JOIN deliveries AS d ON d.supplier_id = s.supplier_id
WHERE d.accepted_qty > 0
  AND d.delivered_on BETWEEN '2028-01-01' AND '2028-03-31'
GROUP BY s.supplier_id, s.name
HAVING COUNT(DISTINCT strftime('%m', d.delivered_on)) = 3
ORDER BY s.name, s.supplier_id;
