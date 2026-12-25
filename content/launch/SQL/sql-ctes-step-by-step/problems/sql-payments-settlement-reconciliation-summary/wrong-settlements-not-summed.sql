WITH ledger AS (
  SELECT merchant_id, txn_date AS day, amount AS expected, 0 AS settled
  FROM transactions
  WHERE status = 'success'
  UNION ALL
  SELECT t.merchant_id, r.refund_date, -r.amount, 0
  FROM refunds AS r
  JOIN transactions AS t ON t.txn_id = r.txn_id
  UNION ALL
  SELECT merchant_id, for_date, 0, amount
  FROM settlements
),
activity AS (
  SELECT merchant_id, day, SUM(expected) AS expected FROM ledger
  WHERE settled = 0 GROUP BY merchant_id, day
),
merchant_days AS (
  SELECT a.merchant_id, a.day, a.expected, COALESCE(p.amount, 0) AS settled
  FROM activity AS a
  LEFT JOIN settlements AS p ON p.merchant_id = a.merchant_id AND p.for_date = a.day
  UNION ALL
  SELECT p.merchant_id, p.for_date, 0, p.amount
  FROM settlements AS p
  WHERE NOT EXISTS (SELECT 1 FROM activity AS a WHERE a.merchant_id = p.merchant_id AND a.day = p.for_date)
)
SELECT 'matched' AS status, COUNT(*) AS merchant_days,
       COALESCE(SUM(expected), 0) AS expected_total,
       COALESCE(SUM(settled), 0) AS settled_total,
       COALESCE(SUM(ABS(settled - expected)), 0) AS gap
FROM merchant_days
WHERE settled = expected
UNION ALL
SELECT 'mismatched', COUNT(*),
       COALESCE(SUM(expected), 0),
       COALESCE(SUM(settled), 0),
       COALESCE(SUM(ABS(settled - expected)), 0)
FROM merchant_days
WHERE settled <> expected
ORDER BY status;
