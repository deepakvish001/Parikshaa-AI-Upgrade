SELECT loan_id, customer,
       CASE
         WHEN strftime('%d', date(paid_out_on, '+1 month')) = strftime('%d', paid_out_on)
           THEN date(paid_out_on, '+1 month')
         ELSE date(paid_out_on, '+1 month', 'start of month', '-1 day')
       END AS first_due_on
FROM loans
WHERE paid_out_on IS NOT NULL
ORDER BY first_due_on, loan_id;
