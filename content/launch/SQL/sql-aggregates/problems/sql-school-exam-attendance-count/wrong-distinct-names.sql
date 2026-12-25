SELECT COUNT(DISTINCT student) AS enrolled,
       COUNT(marks) AS appeared,
       COUNT(DISTINCT student) - COUNT(marks) AS absent
FROM exam_sheet;
