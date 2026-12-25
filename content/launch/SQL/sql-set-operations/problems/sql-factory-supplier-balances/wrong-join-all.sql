SELECT s.supplier_id, s.name,
       COALESCE(SUM(m.amount), 0) + COALESCE(SUM(j.amount), 0) AS billed,
       COALESCE(SUM(p.amount), 0) AS paid,
       COALESCE(SUM(m.amount), 0) + COALESCE(SUM(j.amount), 0) - COALESCE(SUM(p.amount), 0) AS balance
FROM suppliers AS s
LEFT JOIN material_bills AS m ON m.supplier_id = s.supplier_id
LEFT JOIN job_work_bills AS j ON j.supplier_id = s.supplier_id
LEFT JOIN payments AS p ON p.supplier_id = s.supplier_id
GROUP BY s.supplier_id, s.name
ORDER BY balance DESC, s.supplier_id;
