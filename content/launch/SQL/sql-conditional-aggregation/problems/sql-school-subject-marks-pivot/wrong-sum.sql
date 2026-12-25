SELECT roll_no,
       student_name,
       SUM(CASE WHEN subject = 'Maths' THEN score END) AS maths,
       SUM(CASE WHEN subject = 'Science' THEN score END) AS science,
       SUM(CASE WHEN subject = 'English' THEN score END) AS english,
       (SUM(CASE WHEN subject = 'Maths' THEN score END) IS NULL)
     + (SUM(CASE WHEN subject = 'Science' THEN score END) IS NULL)
     + (SUM(CASE WHEN subject = 'English' THEN score END) IS NULL) AS missing
FROM marks
GROUP BY roll_no, student_name
ORDER BY roll_no;
