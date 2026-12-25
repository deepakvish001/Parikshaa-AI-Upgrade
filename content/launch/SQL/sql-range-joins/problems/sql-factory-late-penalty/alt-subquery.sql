WITH arrived AS (
  SELECT delivery_id, supplier_id, amount,
         CAST(julianday(received_on) - julianday(due_on) AS INTEGER) AS days_late
  FROM deliveries
  WHERE received_on IS NOT NULL
),
rated AS (
  SELECT a.*,
         COALESCE((SELECT s.percent FROM slabs AS s
                   WHERE a.days_late BETWEEN s.min_days AND COALESCE(s.max_days, a.days_late)), 0) AS percent
  FROM arrived AS a
)
SELECT delivery_id, supplier_id, days_late, percent, amount * percent / 100 AS penalty
FROM rated
ORDER BY penalty DESC, delivery_id;
