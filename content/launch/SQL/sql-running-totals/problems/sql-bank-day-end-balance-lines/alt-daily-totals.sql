WITH daily AS (
  SELECT account_no, txn_date,
         SUM(CASE WHEN kind = 'credit' THEN amount ELSE -amount END) AS net
  FROM entries
  GROUP BY account_no, txn_date
), closing AS (
  SELECT account_no, txn_date,
         SUM(net) OVER (PARTITION BY account_no ORDER BY txn_date) AS closing_balance
  FROM daily
)
SELECT e.account_no, e.txn_id, e.txn_date,
       CASE WHEN e.kind = 'credit' THEN e.amount ELSE -e.amount END AS change,
       c.closing_balance
FROM entries AS e
JOIN closing AS c ON c.account_no = e.account_no AND c.txn_date = e.txn_date
ORDER BY e.account_no, e.txn_date, e.txn_id;
