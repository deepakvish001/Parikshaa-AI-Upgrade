WITH sales AS (
  SELECT merchant_id, txn_date AS day, SUM(amount) AS total
  FROM transactions WHERE status = 'success'
  GROUP BY merchant_id, txn_date
),
returned AS (
  SELECT t.merchant_id, r.refund_date AS day, SUM(r.amount) AS total
  FROM refunds AS r JOIN transactions AS t ON t.txn_id = r.txn_id
  GROUP BY t.merchant_id, r.refund_date
),
paid AS (
  SELECT merchant_id, for_date AS day, SUM(amount) AS total
  FROM settlements
  GROUP BY merchant_id, for_date
),
days AS (
  SELECT merchant_id, day FROM sales
  UNION SELECT merchant_id, day FROM returned
  UNION SELECT merchant_id, day FROM paid
),
compared AS (
  SELECT COALESCE(s.total, 0) - COALESCE(r.total, 0) AS expected, COALESCE(p.total, 0) AS settled
  FROM days AS d
  LEFT JOIN sales AS s ON s.merchant_id = d.merchant_id AND s.day = d.day
  LEFT JOIN returned AS r ON r.merchant_id = d.merchant_id AND r.day = d.day
  LEFT JOIN paid AS p ON p.merchant_id = d.merchant_id AND p.day = d.day
),
statuses(status) AS (
  VALUES ('matched'), ('mismatched')
)
SELECT st.status, COUNT(c.expected) AS merchant_days,
       COALESCE(SUM(c.expected), 0) AS expected_total,
       COALESCE(SUM(c.settled), 0) AS settled_total,
       COALESCE(SUM(ABS(c.settled - c.expected)), 0) AS gap
FROM statuses AS st
LEFT JOIN compared AS c
  ON st.status = CASE WHEN c.settled = c.expected THEN 'matched' ELSE 'mismatched' END
GROUP BY st.status
ORDER BY st.status;
