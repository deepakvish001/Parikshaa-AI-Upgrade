SELECT roll_no, student, COUNT(marks) AS tests_written, MIN(marks) AS lowest_mark
FROM results
GROUP BY roll_no, student
HAVING COUNT(marks) >= 3 AND MIN(marks) >= 60
ORDER BY lowest_mark DESC, roll_no;
