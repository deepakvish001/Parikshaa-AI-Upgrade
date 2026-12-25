SELECT d.doctor_id, d.name,
       COUNT(CASE WHEN a.status <> 'cancelled' THEN 1 END) AS booked,
       COUNT(CASE WHEN a.status = 'seen' THEN 1 END) AS seen,
       COALESCE(SUM(CASE WHEN a.status = 'seen' THEN a.fee END), 0) AS collected
FROM doctors AS d
LEFT JOIN appointments AS a
  ON a.doctor_id = d.doctor_id AND a.appt_date = '2026-03-31'
WHERE a.status <> 'cancelled' OR a.status IS NULL
GROUP BY d.doctor_id, d.name
ORDER BY collected DESC, d.doctor_id;
