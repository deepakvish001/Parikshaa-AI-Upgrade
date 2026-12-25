WITH entries AS (
  SELECT supplier_id, amount AS billed, 0 AS paid FROM material_bills
  UNION ALL
  SELECT supplier_id, amount, 0 FROM job_work_bills
  UNION ALL
  SELECT supplier_id, 0, amount FROM payments
)
SELECT s.supplier_id, s.name,
       COALESCE(SUM(e.billed), 0) AS billed,
       COALESCE(SUM(e.paid), 0) AS paid,
       COALESCE(SUM(e.billed), 0) - COALESCE(SUM(e.paid), 0) AS balance
FROM suppliers AS s
LEFT JOIN entries AS e ON e.supplier_id = s.supplier_id
GROUP BY s.supplier_id, s.name
ORDER BY balance DESC, s.supplier_id;
