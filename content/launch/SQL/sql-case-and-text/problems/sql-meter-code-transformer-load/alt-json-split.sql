WITH parts AS (
  SELECT json_extract('["' || replace(meter_code, '-', '","') || '"]', '$[0]') AS town,
         json_extract('["' || replace(meter_code, '-', '","') || '"]', '$[1]') AS transformer,
         units
  FROM meters
)
SELECT town, transformer, COUNT(*) AS meters, IFNULL(SUM(units), 0) AS total_units
FROM parts
GROUP BY town, transformer
ORDER BY 4 DESC, 1, 2;
