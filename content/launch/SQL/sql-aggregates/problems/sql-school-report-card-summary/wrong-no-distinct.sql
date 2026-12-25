SELECT COUNT(*) AS students, COUNT(marks) AS appeared,
       MAX(marks) AS highest, MIN(marks) AS lowest,
       ROUND(AVG(marks), 1) AS average,
       COUNT(marks) AS different_marks
FROM maths_test;
