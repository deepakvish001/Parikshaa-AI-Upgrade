SELECT student, CAST(ROUND(scored * 100.0 / max_marks) AS INTEGER) AS percent
FROM marks;
