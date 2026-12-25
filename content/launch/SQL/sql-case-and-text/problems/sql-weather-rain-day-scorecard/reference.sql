SELECT s.station_name,
       SUM(CASE WHEN r.rain_mm = 0 THEN 1 ELSE 0 END) AS dry_days,
       SUM(CASE WHEN r.rain_mm BETWEEN 1 AND 63 THEN 1 ELSE 0 END) AS light_days,
       SUM(CASE WHEN r.rain_mm >= 64 THEN 1 ELSE 0 END) AS heavy_days,
       SUM(CASE WHEN r.station_id IS NOT NULL AND r.rain_mm IS NULL THEN 1 ELSE 0 END) AS failed_days
FROM stations AS s
LEFT JOIN readings AS r ON r.station_id = s.station_id
GROUP BY s.station_id, s.station_name
ORDER BY heavy_days DESC, s.station_name;
