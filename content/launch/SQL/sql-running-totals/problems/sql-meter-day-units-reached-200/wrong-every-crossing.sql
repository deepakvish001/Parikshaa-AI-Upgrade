WITH running AS (
  SELECT meter_no, used_on, units,
         strftime('%Y-%m', used_on) AS month,
         SUM(units) OVER (
           PARTITION BY meter_no, strftime('%Y-%m', used_on)
           ORDER BY used_on, entry_id
         ) AS total
  FROM usage_log
)
SELECT meter_no, month, used_on AS crossed_on, total AS total_units
FROM running
WHERE total >= 200 AND total - COALESCE(units, 0) < 200
ORDER BY meter_no, month, used_on;
