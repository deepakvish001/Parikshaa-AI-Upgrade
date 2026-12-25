SELECT roll_no,
       student_name,
       MAX(CASE WHEN subject = 'Maths' THEN score END) AS maths,
       MAX(CASE WHEN subject = 'Science' THEN score END) AS science,
       MAX(CASE WHEN subject = 'English' THEN score END) AS english,
       (MAX(CASE WHEN subject = 'Maths' THEN score END) IS NULL)
     + (MAX(CASE WHEN subject = 'Science' THEN score END) IS NULL)
     + (MAX(CASE WHEN subject = 'English' THEN score END) IS NULL) AS missing
FROM marks
WHERE subject IN ('Maths', 'Science', 'English')
  AND score IS NOT NULL
GROUP BY roll_no, student_name
ORDER BY roll_no;
