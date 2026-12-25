SELECT DISTINCT account,
       substr(made_on, 1, 7) AS month,
       FIRST_VALUE(balance - amount) OVER w AS opening_balance,
       LAST_VALUE(balance) OVER w AS closing_balance
FROM passbook
WINDOW w AS (PARTITION BY account, strftime('%m', made_on)
             ORDER BY made_on, made_at
             ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)
ORDER BY account, month;
