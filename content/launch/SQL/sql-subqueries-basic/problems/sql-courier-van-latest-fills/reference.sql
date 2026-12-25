SELECT van_no, log_id, log_date, odometer_km
FROM fuel_logs
WHERE is_void = 0
  AND (van_no, log_date) IN (
    SELECT van_no, MAX(log_date)
    FROM fuel_logs
    WHERE is_void = 0
    GROUP BY van_no
  )
ORDER BY van_no, log_id;
