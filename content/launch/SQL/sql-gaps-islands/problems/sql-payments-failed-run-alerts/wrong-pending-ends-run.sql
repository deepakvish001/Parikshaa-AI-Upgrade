WITH marked AS (
  SELECT txn_id, merchant_id, created_at, amount, status,
         SUM(status IS NOT 'success' AND status IS NOT 'failed' OR status = 'success') OVER (PARTITION BY merchant_id ORDER BY created_at, txn_id) AS successes,
         ROW_NUMBER() OVER (PARTITION BY merchant_id ORDER BY created_at, txn_id) AS pos
  FROM transactions
),
runs AS (
  SELECT merchant_id, successes, COUNT(*) AS failed_count, SUM(amount) AS failed_amount,
         MIN(pos) AS first_pos, MAX(pos) AS last_pos
  FROM marked
  WHERE status = 'failed'
  GROUP BY merchant_id, successes
  HAVING COUNT(*) >= 3
)
SELECT r.merchant_id, m.name, a.txn_id AS first_txn_id, b.txn_id AS last_txn_id, r.failed_count, r.failed_amount
FROM runs r
JOIN merchants m ON m.merchant_id = r.merchant_id
JOIN marked a ON a.merchant_id = r.merchant_id AND a.pos = r.first_pos
JOIN marked b ON b.merchant_id = r.merchant_id AND b.pos = r.last_pos
ORDER BY r.merchant_id, r.first_pos;
