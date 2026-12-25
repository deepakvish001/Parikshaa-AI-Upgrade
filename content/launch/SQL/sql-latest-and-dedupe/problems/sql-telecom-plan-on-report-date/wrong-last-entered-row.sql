WITH latest AS (
  SELECT p.sub_id, MAX(p.record_id) AS id
  FROM plan_records AS p
  JOIN report AS r ON p.effective_date <= r.report_date
  GROUP BY p.sub_id
)
SELECT s.sub_id, s.name, p.plan, p.effective_date
FROM latest AS l
JOIN plan_records AS p ON p.record_id = l.id
JOIN subscribers AS s ON s.sub_id = l.sub_id
WHERE p.action = 'set'
ORDER BY s.sub_id;
