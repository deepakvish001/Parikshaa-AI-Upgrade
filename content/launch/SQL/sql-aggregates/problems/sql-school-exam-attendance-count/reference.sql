SELECT COUNT(*) AS enrolled,
       COUNT(marks) AS appeared,
       COUNT(*) - COUNT(marks) AS absent
FROM exam_sheet;
