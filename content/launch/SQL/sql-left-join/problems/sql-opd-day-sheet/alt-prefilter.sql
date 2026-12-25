WITH day AS (
  SELECT doctor_id, status, fee
  FROM appointments
  WHERE appt_date = '2026-03-31'
),
totals AS (
  SELECT doctor_id,
         SUM(status <> 'cancelled') AS booked,
         SUM(status = 'seen') AS seen,
         SUM(CASE WHEN status = 'seen' THEN fee END) AS collected
  FROM day
  GROUP BY doctor_id
)
SELECT d.doctor_id, d.name,
       COALESCE(t.booked, 0) AS booked,
       COALESCE(t.seen, 0) AS seen,
       COALESCE(t.collected, 0) AS collected
FROM doctors AS d
LEFT JOIN totals AS t ON t.doctor_id = d.doctor_id
ORDER BY collected DESC, d.doctor_id;
