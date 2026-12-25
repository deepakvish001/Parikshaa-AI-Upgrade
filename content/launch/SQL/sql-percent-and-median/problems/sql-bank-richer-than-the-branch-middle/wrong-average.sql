WITH typical AS (
  SELECT branch, AVG(balance) AS median
  FROM accounts
  GROUP BY branch
)
SELECT a.branch, a.account_no, a.balance, ROUND(m.median, 1) AS branch_median
FROM accounts AS a
JOIN typical AS m ON m.branch = a.branch
WHERE a.balance > m.median
ORDER BY a.branch, a.balance DESC, a.account_no;
