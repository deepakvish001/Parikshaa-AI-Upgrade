SELECT loan_id, customer, date(paid_out_on, '+1 month') AS first_due_on
FROM loans
WHERE paid_out_on IS NOT NULL
ORDER BY first_due_on, loan_id;
