SELECT class, section, COUNT(*) AS strength
FROM students
GROUP BY section
ORDER BY class, section;
