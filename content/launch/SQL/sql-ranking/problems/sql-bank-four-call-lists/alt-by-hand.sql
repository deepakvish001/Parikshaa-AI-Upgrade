WITH line AS (
  SELECT account_no, holder, balance,
         ROW_NUMBER() OVER (ORDER BY balance DESC, account_no) AS pos,
         COUNT(*) OVER () AS total
  FROM accounts
  WHERE status = 'open' AND balance IS NOT NULL
)
SELECT CASE
         WHEN pos <= (total % 4) * (total / 4 + 1) THEN (pos - 1) / (total / 4 + 1) + 1
         ELSE total % 4 + (pos - (total % 4) * (total / 4 + 1) - 1) / (total / 4) + 1
       END AS call_list,
       account_no, holder, balance
FROM line
ORDER BY call_list, balance DESC, account_no;
