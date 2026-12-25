WITH totals AS (
  SELECT s.supplier_id, s.name,
         COALESCE((SELECT SUM(amount) FROM material_bills AS m WHERE m.supplier_id = s.supplier_id), 0)
       + COALESCE((SELECT SUM(amount) FROM job_work_bills AS j WHERE j.supplier_id = s.supplier_id), 0) AS billed,
         COALESCE((SELECT SUM(amount) FROM payments AS p WHERE p.supplier_id = s.supplier_id), 0) AS paid
  FROM suppliers AS s
)
SELECT supplier_id, name, billed, paid, billed - paid AS balance
FROM totals
ORDER BY balance DESC, supplier_id;
