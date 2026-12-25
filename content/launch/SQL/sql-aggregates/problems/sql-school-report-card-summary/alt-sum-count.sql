SELECT COUNT(roll_no) AS students,
       COUNT(marks) AS appeared,
       MAX(marks) AS highest,
       MIN(marks) AS lowest,
       ROUND(SUM(marks) * 1.0 / COUNT(marks), 1) AS average,
       COUNT(DISTINCT marks) AS different_marks
FROM maths_test;
