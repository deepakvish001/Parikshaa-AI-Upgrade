SELECT roll_no, student, COUNT(marks) AS tests_written, MIN(marks) AS lowest_mark
FROM results
WHERE marks IS NOT NULL
GROUP BY roll_no, student
HAVING COUNT(*) >= 3 AND SUM(CASE WHEN marks < 60 THEN 1 ELSE 0 END) = 0
ORDER BY lowest_mark DESC, roll_no;
