SELECT member_id, COUNT(*) AS books
FROM loans
WHERE category <> 'Textbook'
  AND issued_on > '2026-01-01'
  AND issued_on < '2026-12-31'
GROUP BY member_id
HAVING COUNT(*) >= 3
ORDER BY books DESC, member_id;
