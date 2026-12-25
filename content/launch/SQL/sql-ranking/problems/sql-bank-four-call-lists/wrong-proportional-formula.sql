WITH line AS (
  SELECT account_no, holder, balance,
         ROW_NUMBER() OVER (ORDER BY balance DESC, account_no) AS pos,
         COUNT(*) OVER () AS total
  FROM accounts
  WHERE status = 'open' AND balance IS NOT NULL
)
SELECT (pos - 1) * 4 / total + 1 AS call_list, account_no, holder, balance
FROM line
ORDER BY call_list, balance DESC, account_no;
