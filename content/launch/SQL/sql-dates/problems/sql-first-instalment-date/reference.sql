SELECT loan_id, customer,
       MIN(date(paid_out_on, '+1 month'),
           date(paid_out_on, 'start of month', '+2 months', '-1 day')) AS first_due_on
FROM loans
WHERE paid_out_on IS NOT NULL
ORDER BY first_due_on, loan_id;
