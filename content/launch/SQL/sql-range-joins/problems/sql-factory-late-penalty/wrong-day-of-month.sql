WITH arrived AS (
  SELECT delivery_id, supplier_id, amount,
         CAST(strftime('%d', received_on) AS INTEGER) - CAST(strftime('%d', due_on) AS INTEGER) AS days_late
  FROM deliveries
  WHERE received_on IS NOT NULL
)
SELECT a.delivery_id, a.supplier_id, a.days_late,
       COALESCE(s.percent, 0) AS percent,
       a.amount * COALESCE(s.percent, 0) / 100 AS penalty
FROM arrived AS a
LEFT JOIN slabs AS s
  ON a.days_late >= s.min_days
 AND (s.max_days IS NULL OR a.days_late <= s.max_days)
ORDER BY penalty DESC, a.delivery_id;
