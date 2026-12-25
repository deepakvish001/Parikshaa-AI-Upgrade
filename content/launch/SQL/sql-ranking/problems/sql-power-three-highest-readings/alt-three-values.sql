WITH top_values AS (
  SELECT DISTINCT units
  FROM bills
  WHERE bill_month = '2026-10' AND units IS NOT NULL
  ORDER BY units DESC
  LIMIT 3
)
SELECT 1 + (SELECT COUNT(*) FROM top_values AS h WHERE h.units > t.units) AS level,
       b.meter_no, m.consumer, b.units
FROM top_values AS t
JOIN bills AS b ON b.units = t.units AND b.bill_month = '2026-10'
JOIN meters AS m ON m.meter_no = b.meter_no
ORDER BY level, b.meter_no;
