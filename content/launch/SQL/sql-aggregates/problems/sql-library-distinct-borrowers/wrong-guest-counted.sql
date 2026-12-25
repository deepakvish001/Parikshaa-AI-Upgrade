SELECT COUNT(*) AS loans,
       COUNT(DISTINCT COALESCE(member_id, 0)) AS borrowers
FROM loans
WHERE loaned_on BETWEEN '2028-02-01' AND '2028-02-29';
