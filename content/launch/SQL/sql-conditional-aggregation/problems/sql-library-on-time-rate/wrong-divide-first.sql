SELECT section,
       COUNT(returned_on) AS returned,
       SUM(CASE WHEN returned_on <= due_on THEN 1 ELSE 0 END) AS on_time,
       SUM(CASE WHEN returned_on <= due_on THEN 1 ELSE 0 END) / COUNT(returned_on) * 100 AS on_time_pct
FROM loans
GROUP BY section
ORDER BY section;
