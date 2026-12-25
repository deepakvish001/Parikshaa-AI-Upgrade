WITH ranked AS (
  SELECT balance,
         ROW_NUMBER() OVER (ORDER BY balance) AS pos,
         COUNT(*) OVER () AS n
  FROM accounts
  WHERE balance IS NOT NULL
),
medians AS (
  SELECT AVG(balance) AS median
  FROM ranked
  WHERE pos IN ((n + 1) / 2, (n + 2) / 2)
)
SELECT a.branch, a.account_no, a.balance, ROUND(m.median, 1) AS branch_median
FROM accounts AS a
CROSS JOIN medians AS m
WHERE a.balance > m.median
ORDER BY a.branch, a.balance DESC, a.account_no;
