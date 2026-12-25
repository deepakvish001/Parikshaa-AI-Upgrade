SELECT class, section, COUNT(admission_no) AS strength
FROM students
GROUP BY section, class
ORDER BY class ASC, section ASC;
