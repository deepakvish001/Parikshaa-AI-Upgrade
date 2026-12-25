WITH line AS (
  SELECT NTILE(4) OVER (ORDER BY balance DESC, account_no) AS call_list,
         account_no, holder, balance, status
  FROM accounts
)
SELECT call_list, account_no, holder, balance
FROM line
WHERE status = 'open' AND balance IS NOT NULL
ORDER BY call_list, balance DESC, account_no;
