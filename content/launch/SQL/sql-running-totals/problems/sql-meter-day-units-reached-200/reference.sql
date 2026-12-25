WITH running AS (
  SELECT meter_no, entry_id, used_on,
         strftime('%Y-%m', used_on) AS month,
         SUM(units) OVER (
           PARTITION BY meter_no, strftime('%Y-%m', used_on)
           ORDER BY used_on, entry_id
         ) AS total
  FROM usage_log
), hits AS (
  SELECT meter_no, month, used_on, total,
         ROW_NUMBER() OVER (
           PARTITION BY meter_no, month
           ORDER BY used_on, entry_id
         ) AS rn
  FROM running
  WHERE total >= 200
)
SELECT meter_no, month, used_on AS crossed_on, total AS total_units
FROM hits
WHERE rn = 1
ORDER BY meter_no, month;
