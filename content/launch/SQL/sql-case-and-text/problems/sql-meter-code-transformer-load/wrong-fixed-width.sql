SELECT substr(meter_code, 1, 4) AS town, substr(meter_code, 6, 3) AS transformer,
       COUNT(*) AS meters, COALESCE(SUM(units), 0) AS total_units
FROM meters
GROUP BY 1, 2
ORDER BY total_units DESC, town, transformer;
