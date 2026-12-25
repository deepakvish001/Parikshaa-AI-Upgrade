SELECT class, section, COUNT(*) AS strength
FROM students
GROUP BY class, section
ORDER BY class, section;
