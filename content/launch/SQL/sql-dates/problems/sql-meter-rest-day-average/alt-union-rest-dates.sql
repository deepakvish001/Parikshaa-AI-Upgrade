WITH rest_dates AS (
  SELECT holiday_date AS day FROM holidays
  UNION
  SELECT read_date FROM readings
  WHERE (CAST(julianday(read_date) + 1.5 AS INTEGER)) % 7 IN (0, 6)
)
SELECT r.meter_no,
       ROUND(1.0 * SUM(CASE WHEN d.day IS NULL THEN r.units END)
             / COUNT(CASE WHEN d.day IS NULL THEN r.units END), 2) AS working_avg,
       ROUND(1.0 * SUM(CASE WHEN d.day IS NOT NULL THEN r.units END)
             / COUNT(CASE WHEN d.day IS NOT NULL THEN r.units END), 2) AS rest_avg
FROM readings r
LEFT JOIN rest_dates d ON d.day = r.read_date
GROUP BY r.meter_no
ORDER BY r.meter_no;
