WITH owed AS (
  SELECT meter_no, bill_month, amount,
         SUM(amount) OVER (PARTITION BY meter_no ORDER BY bill_month) AS owed_upto
  FROM bills
),
received AS (
  SELECT meter_no, paid_on,
         SUM(amount) OVER (PARTITION BY meter_no ORDER BY paid_on, pay_id) AS got_upto
  FROM payments
),
total AS (
  SELECT meter_no, SUM(amount) AS got
  FROM payments
  GROUP BY meter_no
),
split AS (
  SELECT o.meter_no, o.bill_month, o.amount, o.owed_upto,
         MAX(0, MIN(o.amount, COALESCE(t.got, 0) - (o.owed_upto - o.amount))) AS paid
  FROM owed AS o
  LEFT JOIN total AS t ON t.meter_no = o.meter_no
)
SELECT s.meter_no, s.bill_month, s.amount, s.paid,
       s.amount - s.paid AS due,
       (SELECT MIN(r.paid_on)
        FROM received AS r
        WHERE r.meter_no = s.meter_no AND r.got_upto >= s.owed_upto) AS cleared_on
FROM split AS s
ORDER BY s.meter_no, s.bill_month;
