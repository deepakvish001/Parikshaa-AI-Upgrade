WITH counted AS (
  SELECT branch, balance,
         COUNT(*) OVER (PARTITION BY branch ORDER BY balance) AS at_most,
         COUNT(*) OVER (PARTITION BY branch) AS n
  FROM accounts
  WHERE balance IS NOT NULL
),
medians AS (
  SELECT branch,
         (MIN(CASE WHEN 2 * at_most >= n THEN balance END)
          + MIN(CASE WHEN 2 * at_most > n THEN balance END)) / 2.0 AS median
  FROM counted
  GROUP BY branch
)
SELECT a.branch, a.account_no, a.balance, ROUND(m.median, 1) AS branch_median
FROM accounts AS a
JOIN medians AS m ON m.branch = a.branch
WHERE a.balance > m.median
ORDER BY a.branch, a.balance DESC, a.account_no;
