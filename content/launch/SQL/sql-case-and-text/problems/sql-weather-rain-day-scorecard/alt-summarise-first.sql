WITH counts AS (
  SELECT station_id,
         COUNT(CASE WHEN rain_mm = 0 THEN 1 END) AS dry_days,
         COUNT(CASE WHEN rain_mm BETWEEN 1 AND 63 THEN 1 END) AS light_days,
         COUNT(CASE WHEN rain_mm >= 64 THEN 1 END) AS heavy_days,
         COUNT(*) - COUNT(rain_mm) AS failed_days
  FROM readings
  GROUP BY station_id
)
SELECT s.station_name,
       COALESCE(c.dry_days, 0) AS dry_days,
       COALESCE(c.light_days, 0) AS light_days,
       COALESCE(c.heavy_days, 0) AS heavy_days,
       COALESCE(c.failed_days, 0) AS failed_days
FROM stations AS s
LEFT JOIN counts AS c ON c.station_id = s.station_id
ORDER BY COALESCE(c.heavy_days, 0) DESC, s.station_name;
