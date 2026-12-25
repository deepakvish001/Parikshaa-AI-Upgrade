SELECT roll_no, student, COUNT(marks) AS tests_written, MIN(marks) AS lowest_mark
FROM results
WHERE marks >= 60
GROUP BY roll_no, student
HAVING COUNT(marks) >= 3
ORDER BY lowest_mark DESC, roll_no;
