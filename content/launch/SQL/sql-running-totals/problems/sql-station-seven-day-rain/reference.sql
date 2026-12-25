WITH daily AS (
  SELECT station, log_day, COALESCE(SUM(rain_mm), 0) AS day_rain
  FROM gauge_log
  GROUP BY station, log_day
)
SELECT station, log_day, day_rain,
       SUM(day_rain) OVER w AS rain_7d,
       COUNT(*) OVER w AS days_logged
FROM daily
WINDOW w AS (
  PARTITION BY station
  ORDER BY julianday(log_day)
  RANGE BETWEEN 6 PRECEDING AND CURRENT ROW
)
ORDER BY station, log_day;
