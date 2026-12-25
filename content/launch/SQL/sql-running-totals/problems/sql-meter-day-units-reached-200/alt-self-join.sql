WITH totals AS (
  SELECT a.meter_no, a.entry_id, a.used_on,
         substr(a.used_on, 1, 7) AS month,
         SUM(b.units) AS total
  FROM usage_log AS a
  JOIN usage_log AS b
    ON b.meter_no = a.meter_no
   AND substr(b.used_on, 1, 7) = substr(a.used_on, 1, 7)
   AND (b.used_on, b.entry_id) <= (a.used_on, a.entry_id)
  GROUP BY a.entry_id, a.meter_no, a.used_on
)
SELECT t.meter_no, t.month, t.used_on AS crossed_on, t.total AS total_units
FROM totals AS t
WHERE t.total >= 200
  AND NOT EXISTS (
    SELECT 1 FROM totals AS e
    WHERE e.meter_no = t.meter_no AND e.month = t.month AND e.total >= 200
      AND (e.used_on, e.entry_id) < (t.used_on, t.entry_id)
  )
ORDER BY t.meter_no, t.month;
