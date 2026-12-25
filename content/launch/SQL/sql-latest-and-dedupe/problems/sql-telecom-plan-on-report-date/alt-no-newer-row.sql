SELECT s.sub_id, s.name, p.plan, p.effective_date
FROM report AS r
CROSS JOIN subscribers AS s
JOIN plan_records AS p ON p.sub_id = s.sub_id
WHERE p.record_id = (
        SELECT q.record_id
        FROM plan_records AS q
        WHERE q.sub_id = s.sub_id AND q.effective_date <= r.report_date
        ORDER BY q.effective_date DESC, q.record_id DESC
        LIMIT 1
      )
  AND p.action = 'set'
ORDER BY s.sub_id;
