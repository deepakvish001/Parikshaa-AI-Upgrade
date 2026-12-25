WITH daily AS (
  SELECT station, log_day, COALESCE(SUM(rain_mm), 0) AS day_rain
  FROM gauge_log
  GROUP BY station, log_day
)
SELECT d.station, d.log_day, d.day_rain,
       SUM(p.day_rain) AS rain_7d,
       COUNT(*) AS days_logged
FROM daily AS d
JOIN daily AS p
  ON p.station = d.station
 AND p.log_day BETWEEN date(d.log_day, '-6 days') AND d.log_day
GROUP BY d.station, d.log_day, d.day_rain
ORDER BY d.station, d.log_day;
