SELECT van_no, log_id, log_date, odometer_km
FROM fuel_logs
WHERE is_void = 0
  AND log_date = (
    SELECT MAX(log_date)
    FROM fuel_logs
    WHERE is_void = 0
  )
ORDER BY van_no, log_id;
