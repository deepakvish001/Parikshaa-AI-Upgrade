WITH ranked AS (
  SELECT meter_no, units,
         DENSE_RANK() OVER (ORDER BY units DESC) AS level
  FROM bills
  WHERE bill_month = '2026-10'
    AND units IN (SELECT units FROM bills WHERE bill_month = '2026-10' ORDER BY units DESC LIMIT 3)
)
SELECT r.level, r.meter_no, m.consumer, r.units
FROM ranked AS r
JOIN meters AS m ON m.meter_no = r.meter_no
WHERE r.level <= 3
ORDER BY r.level, r.meter_no;
