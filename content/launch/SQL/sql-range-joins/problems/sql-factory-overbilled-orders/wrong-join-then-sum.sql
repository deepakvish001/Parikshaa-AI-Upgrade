SELECT p.po_id, p.supplier_id,
       COALESCE(SUM(r.accepted_qty), 0) AS received_qty,
       COALESCE(SUM(i.billed_qty), 0) AS billed_qty,
       COALESCE(SUM(i.billed_qty), 0) - COALESCE(SUM(r.accepted_qty), 0) AS excess
FROM purchase_orders AS p
LEFT JOIN receipts AS r ON r.po_id = p.po_id
LEFT JOIN invoices AS i ON i.po_id = p.po_id
GROUP BY p.po_id, p.supplier_id
HAVING COALESCE(SUM(i.billed_qty), 0) > COALESCE(SUM(r.accepted_qty), 0)
ORDER BY excess DESC, p.po_id;
