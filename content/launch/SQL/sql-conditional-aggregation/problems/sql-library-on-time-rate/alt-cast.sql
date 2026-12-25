SELECT section,
       COUNT(returned_on) AS returned,
       COUNT(CASE WHEN returned_on <= due_on THEN 1 END) AS on_time,
       CAST(100.0 * COUNT(CASE WHEN returned_on <= due_on THEN 1 END) / NULLIF(COUNT(returned_on), 0) AS INTEGER) AS on_time_pct
FROM loans
GROUP BY section
ORDER BY section;
