WITH n AS (
  SELECT account, substr(made_on, 1, 7) AS month, amount, balance,
         ROW_NUMBER() OVER (PARTITION BY account, substr(made_on, 1, 7)
                            ORDER BY made_on, made_at) AS from_start,
         ROW_NUMBER() OVER (PARTITION BY account, substr(made_on, 1, 7)
                            ORDER BY made_on DESC, made_at DESC) AS from_end
  FROM passbook
)
SELECT account, month,
       MAX(CASE WHEN from_start = 1 THEN balance - amount END) AS opening_balance,
       MAX(CASE WHEN from_end = 1 THEN balance END) AS closing_balance
FROM n
GROUP BY account, month
ORDER BY account, month;
