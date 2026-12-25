WITH ranked AS (
  SELECT branch, balance,
         ROW_NUMBER() OVER (PARTITION BY branch ORDER BY balance) AS pos,
         COUNT(*) OVER (PARTITION BY branch) AS n
  FROM accounts
  WHERE balance IS NOT NULL
),
medians AS (
  SELECT branch, AVG(balance) AS median
  FROM ranked
  WHERE pos IN ((n + 1) / 2, (n + 2) / 2)
  GROUP BY branch
)
SELECT a.branch, a.account_no, a.balance, ROUND(m.median, 1) AS branch_median
FROM accounts AS a
JOIN medians AS m ON m.branch = a.branch
WHERE a.balance >= m.median
ORDER BY a.branch, a.balance DESC, a.account_no;
