SELECT (SELECT COUNT(*) FROM loans
        WHERE loaned_on >= '2028-02-01' AND loaned_on < '2028-03-01') AS loans,
       (SELECT COUNT(*) FROM
          (SELECT DISTINCT member_id FROM loans
           WHERE member_id IS NOT NULL
             AND loaned_on >= '2028-02-01' AND loaned_on < '2028-03-01')) AS borrowers;
