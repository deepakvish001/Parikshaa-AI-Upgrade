WITH RECURSIVE sched(loan_id, rate, emi, month_no, balance, interest, payment) AS (
  SELECT loan_id, monthly_rate_bp, emi, 0, principal, 0, 0
  FROM loans
  WHERE first_due IS NOT NULL
    AND (principal = 0 OR emi > (principal * monthly_rate_bp + 5000) / 10000)
  UNION ALL
  SELECT loan_id, rate, emi, month_no + 1,
         balance + (balance * rate + 5000) / 10000
                 - MIN(emi, balance + (balance * rate + 5000) / 10000),
         (balance * rate + 5000) / 10000,
         MIN(emi, balance + (balance * rate + 5000) / 10000)
  FROM sched
  WHERE balance > 0
),
summary AS (
  SELECT loan_id,
         MAX(month_no) AS months,
         SUM(interest) AS total_interest,
         SUM(CASE WHEN balance = 0 THEN payment ELSE 0 END) AS final_payment
  FROM sched
  GROUP BY loan_id
),
done AS (
  SELECT l.loan_id, l.borrower, s.months, s.total_interest, s.final_payment,
         CASE WHEN s.months > 0
              THEN date(l.first_due, 'start of month', '+' || (s.months - 1) || ' months')
         END AS last_month,
         CAST(strftime('%d', l.first_due) AS INTEGER) AS due_day
  FROM loans l
  LEFT JOIN summary s ON s.loan_id = l.loan_id
  WHERE l.first_due IS NOT NULL
)
SELECT loan_id, borrower, months, total_interest, final_payment,
       MIN(date(last_month, '+' || (due_day - 1) || ' days'),
           date(last_month, '+1 month', '-1 day')) AS closed_on
FROM done
ORDER BY loan_id;
