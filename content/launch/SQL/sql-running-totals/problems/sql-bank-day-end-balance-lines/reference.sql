SELECT account_no, txn_id, txn_date, CASE WHEN kind = 'credit' THEN amount ELSE -amount END AS change,
       SUM(CASE WHEN kind = 'credit' THEN amount ELSE -amount END) OVER (
         PARTITION BY account_no
         ORDER BY txn_date
         RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS closing_balance
FROM entries
ORDER BY account_no, txn_date, txn_id;
