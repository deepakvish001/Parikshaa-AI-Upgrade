WITH RECURSIVE run(loan_id, month_no, balance, total_interest, last_pay, due) AS (
  SELECT loan_id, 0, principal, 0, 0, CAST(NULL AS TEXT)
  FROM loans
  WHERE first_due IS NOT NULL
    AND (principal = 0 OR emi * 1 > (principal * monthly_rate_bp + 5000) / 10000)
  UNION ALL
  SELECT r.loan_id, r.month_no + 1,
         MAX(0, r.balance + (r.balance * l.monthly_rate_bp + 5000) / 10000 - l.emi),
         r.total_interest + (r.balance * l.monthly_rate_bp + 5000) / 10000,
         MIN(l.emi, r.balance + (r.balance * l.monthly_rate_bp + 5000) / 10000),
         CASE WHEN strftime('%d', l.first_due) <=
                   strftime('%d', l.first_due, 'start of month', '+' || (r.month_no + 1) || ' months', '-1 day')
              THEN strftime('%Y-%m-', l.first_due, 'start of month', '+' || r.month_no || ' months') || strftime('%d', l.first_due)
              ELSE date(l.first_due, 'start of month', '+' || (r.month_no + 1) || ' months', '-1 day')
         END
  FROM run r
  JOIN loans l ON l.loan_id = r.loan_id
  WHERE r.balance > 0
)
SELECT l.loan_id, l.borrower, r.month_no AS months, r.total_interest, r.last_pay AS final_payment, r.due AS closed_on
FROM loans l
LEFT JOIN run r ON r.loan_id = l.loan_id AND r.balance = 0
WHERE l.first_due IS NOT NULL
ORDER BY l.loan_id;
