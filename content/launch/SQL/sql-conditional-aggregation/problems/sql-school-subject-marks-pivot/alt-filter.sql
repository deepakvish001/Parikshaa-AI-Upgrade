SELECT roll_no,
       student_name,
       MAX(score) FILTER (WHERE subject = 'Maths') AS maths,
       MAX(score) FILTER (WHERE subject = 'Science') AS science,
       MAX(score) FILTER (WHERE subject = 'English') AS english,
       3 - COUNT(DISTINCT CASE WHEN subject IN ('Maths', 'Science', 'English') AND score IS NOT NULL THEN subject END) AS missing
FROM marks
GROUP BY roll_no, student_name
ORDER BY roll_no;
