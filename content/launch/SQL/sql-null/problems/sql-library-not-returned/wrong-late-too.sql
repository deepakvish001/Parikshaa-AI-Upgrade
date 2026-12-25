SELECT loan_id, member_name, book_title, due_on
FROM loans
WHERE (returned_on IS NULL OR returned_on > due_on)
  AND due_on < '2026-12-01'
ORDER BY due_on, loan_id;
