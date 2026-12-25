WITH owed AS (
  SELECT meter_no, bill_month, amount,
         SUM(amount) OVER (PARTITION BY meter_no ORDER BY bill_month) - amount AS lo,
         SUM(amount) OVER (PARTITION BY meter_no ORDER BY bill_month) AS hi
  FROM bills
),
received AS (
  SELECT meter_no, paid_on,
         SUM(amount) OVER (PARTITION BY meter_no ORDER BY paid_on, pay_id) - amount AS lo,
         SUM(amount) OVER (PARTITION BY meter_no ORDER BY paid_on, pay_id) AS hi
  FROM payments
)
SELECT o.meter_no, o.bill_month, o.amount,
       COALESCE(SUM(MIN(o.hi, r.hi) - MAX(o.lo, r.lo)), 0) AS paid,
       o.amount - COALESCE(SUM(MIN(o.hi, r.hi) - MAX(o.lo, r.lo)), 0) AS due,
       CASE WHEN SUM(MIN(o.hi, r.hi) - MAX(o.lo, r.lo)) = o.amount THEN MAX(r.paid_on) END AS cleared_on
FROM owed AS o
LEFT JOIN received AS r
  ON r.meter_no = o.meter_no
 AND r.lo < o.hi
 AND r.hi > o.lo
GROUP BY o.meter_no, o.bill_month, o.amount
ORDER BY o.meter_no, o.bill_month;
