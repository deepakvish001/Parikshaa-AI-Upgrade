WITH received AS (
  SELECT po_id, SUM(accepted_qty) AS qty
  FROM receipts
  GROUP BY po_id
),
billed AS (
  SELECT po_id, SUM(billed_qty) AS qty
  FROM invoices
  GROUP BY po_id
)
SELECT p.po_id, p.supplier_id,
       COALESCE(r.qty, 0) AS received_qty,
       COALESCE(b.qty, 0) AS billed_qty,
       COALESCE(b.qty, 0) - COALESCE(r.qty, 0) AS excess
FROM purchase_orders AS p
LEFT JOIN received AS r ON r.po_id = p.po_id
LEFT JOIN billed AS b ON b.po_id = p.po_id
WHERE COALESCE(b.qty, 0) > COALESCE(r.qty, 0)
ORDER BY excess DESC, p.po_id;
