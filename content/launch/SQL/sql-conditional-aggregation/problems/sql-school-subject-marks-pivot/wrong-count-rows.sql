SELECT roll_no,
       student_name,
       MAX(CASE WHEN subject = 'Maths' THEN score END) AS maths,
       MAX(CASE WHEN subject = 'Science' THEN score END) AS science,
       MAX(CASE WHEN subject = 'English' THEN score END) AS english,
       3 - COUNT(CASE WHEN subject IN ('Maths', 'Science', 'English') THEN 1 END) AS missing
FROM marks
GROUP BY roll_no, student_name
ORDER BY roll_no;
