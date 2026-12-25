SELECT loan_id, customer,
       date(paid_out_on, 'start of month', '+1 month',
            '+' || (MIN(CAST(strftime('%d', paid_out_on) AS INTEGER), 28) - 1) || ' days') AS first_due_on
FROM loans
WHERE paid_out_on IS NOT NULL
ORDER BY first_due_on, loan_id;
