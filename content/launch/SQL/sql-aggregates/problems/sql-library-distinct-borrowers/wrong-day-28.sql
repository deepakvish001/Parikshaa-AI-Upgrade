SELECT COUNT(*) AS loans,
       COUNT(DISTINCT member_id) AS borrowers
FROM loans
WHERE loaned_on BETWEEN '2028-02-01' AND '2028-02-28';
