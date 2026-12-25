SELECT member_id, COUNT(*) AS books
FROM loans
WHERE substr(issued_on, 1, 4) = '2026'
  AND category != 'Textbook'
GROUP BY member_id
HAVING COUNT(*) >= 3
ORDER BY books DESC, member_id;
