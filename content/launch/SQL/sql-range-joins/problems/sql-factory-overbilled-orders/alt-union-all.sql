WITH moves AS (
  SELECT po_id, accepted_qty AS received, 0 AS billed FROM receipts
  UNION ALL
  SELECT po_id, 0, COALESCE(billed_qty, 0) FROM invoices
)
SELECT p.po_id, p.supplier_id,
       SUM(m.received) AS received_qty,
       SUM(m.billed) AS billed_qty,
       SUM(m.billed) - SUM(m.received) AS excess
FROM moves AS m
JOIN purchase_orders AS p ON p.po_id = m.po_id
GROUP BY p.po_id, p.supplier_id
HAVING SUM(m.billed) > SUM(m.received)
ORDER BY excess DESC, p.po_id;
