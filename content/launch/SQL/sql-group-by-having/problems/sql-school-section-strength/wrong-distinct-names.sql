SELECT class, section, COUNT(DISTINCT student_name) AS strength
FROM students
GROUP BY class, section
ORDER BY class, section;
