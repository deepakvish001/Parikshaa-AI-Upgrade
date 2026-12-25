WITH seen AS (
  SELECT account,
         substr(made_on, 1, 7) AS month,
         FIRST_VALUE(balance - amount) OVER w AS opening_balance,
         LAST_VALUE(balance) OVER w AS closing_balance
  FROM passbook
  WINDOW w AS (PARTITION BY account, substr(made_on, 1, 7) ORDER BY made_on, made_at)
)
SELECT account, month, MAX(opening_balance) AS opening_balance, MAX(closing_balance) AS closing_balance
FROM seen
GROUP BY account, month
ORDER BY account, month;
