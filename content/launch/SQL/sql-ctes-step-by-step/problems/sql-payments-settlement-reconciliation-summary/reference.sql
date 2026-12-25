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
merchant_days AS (
  SELECT merchant_id, day, SUM(expected) AS expected, SUM(settled) AS settled
  FROM ledger
  GROUP BY merchant_id, day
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
