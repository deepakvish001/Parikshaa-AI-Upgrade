WITH seen AS (
  SELECT txn_id, merchant_id, amount, status,
         ROW_NUMBER() OVER (PARTITION BY merchant_id ORDER BY created_at, txn_id) AS pos,
         ROW_NUMBER() OVER (PARTITION BY merchant_id, status ORDER BY created_at, txn_id) AS pos_in_status
  FROM transactions
  WHERE status IN ('success', 'failed')
),
edged AS (
  SELECT merchant_id, pos, pos - pos_in_status AS island,
         FIRST_VALUE(txn_id) OVER w AS first_txn_id,
         LAST_VALUE(txn_id) OVER w AS last_txn_id,
         COUNT(*) OVER w AS failed_count,
         SUM(amount) OVER w AS failed_amount,
         ROW_NUMBER() OVER w AS k
  FROM seen
  WHERE status = 'failed'
  WINDOW w AS (PARTITION BY merchant_id, pos - pos_in_status ORDER BY pos
               ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)
)
SELECT e.merchant_id, m.name, first_txn_id, last_txn_id, failed_count, failed_amount
FROM edged e
JOIN merchants m ON m.merchant_id = e.merchant_id
WHERE k = 1 AND failed_count >= 3
ORDER BY e.merchant_id, e.pos;
