SELECT COUNT(*) AS students, COUNT(*) AS appeared,
       MAX(marks) AS highest, MIN(marks) AS lowest,
       ROUND(AVG(marks), 1) AS average,
       COUNT(DISTINCT marks) AS different_marks
FROM maths_test;
