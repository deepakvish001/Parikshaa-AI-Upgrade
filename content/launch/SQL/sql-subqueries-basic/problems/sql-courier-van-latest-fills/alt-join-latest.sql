SELECT f.van_no, f.log_id, f.log_date, f.odometer_km
FROM fuel_logs AS f
JOIN (
  SELECT van_no, MAX(log_date) AS last_date
  FROM fuel_logs
  WHERE is_void = 0
  GROUP BY van_no
) AS l
  ON l.van_no = f.van_no AND l.last_date = f.log_date
WHERE f.is_void = 0
ORDER BY f.van_no, f.log_id;
