WITH ranked AS (
  SELECT p.sub_id, p.plan, p.effective_date, p.action,
         ROW_NUMBER() OVER (PARTITION BY p.sub_id ORDER BY p.effective_date DESC, p.record_id DESC) AS rn
  FROM plan_records AS p
  JOIN report AS r ON p.effective_date <= r.report_date
)
SELECT s.sub_id, s.name, k.plan, k.effective_date
FROM ranked AS k
JOIN subscribers AS s ON s.sub_id = k.sub_id
WHERE k.rn = 1 AND k.action = 'set'
ORDER BY s.sub_id;
