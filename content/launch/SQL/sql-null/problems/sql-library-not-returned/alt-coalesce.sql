SELECT loan_id, member_name, book_title, due_on
FROM loans
WHERE COALESCE(returned_on, 'out') = 'out'
  AND due_on <= '2026-11-30'
ORDER BY due_on, loan_id;
