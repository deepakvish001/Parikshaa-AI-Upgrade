SELECT NTILE(4) OVER (ORDER BY balance DESC, account_no) AS call_list,
       account_no, holder, balance
FROM accounts
WHERE status = 'open' AND balance IS NOT NULL
ORDER BY call_list, balance DESC, account_no;
