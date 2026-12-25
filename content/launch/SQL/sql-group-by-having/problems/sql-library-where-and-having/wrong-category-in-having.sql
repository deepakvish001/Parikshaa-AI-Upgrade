SELECT member_id, COUNT(*) AS books
FROM loans
WHERE issued_on BETWEEN '2026-01-01' AND '2026-12-31'
GROUP BY member_id
HAVING COUNT(*) >= 3 AND category <> 'Textbook'
ORDER BY books DESC, member_id;
