WITH ranked AS (
  SELECT meter_no, units, bill_month,
         DENSE_RANK() OVER (ORDER BY units DESC) AS level
  FROM bills
  WHERE units IS NOT NULL
)
SELECT r.level, r.meter_no, m.consumer, r.units
FROM ranked AS r
JOIN meters AS m ON m.meter_no = r.meter_no
WHERE r.level <= 3 AND r.bill_month = '2026-10'
ORDER BY r.level, r.meter_no;
