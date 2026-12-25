SELECT class, section, COUNT(section) AS strength
FROM students
GROUP BY class, section
ORDER BY class, section;
