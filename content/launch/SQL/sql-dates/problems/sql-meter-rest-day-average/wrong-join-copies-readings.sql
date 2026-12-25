SELECT r.meter_no,
       ROUND(AVG(CASE WHEN strftime('%w', r.read_date) NOT IN ('0', '6') AND h.holiday_date IS NULL THEN r.units END), 2) AS working_avg,
       ROUND(AVG(CASE WHEN strftime('%w', r.read_date) IN ('0', '6') OR h.holiday_date IS NOT NULL THEN r.units END), 2) AS rest_avg
FROM readings r
LEFT JOIN holidays h ON h.holiday_date = r.read_date
GROUP BY r.meter_no
ORDER BY r.meter_no;
