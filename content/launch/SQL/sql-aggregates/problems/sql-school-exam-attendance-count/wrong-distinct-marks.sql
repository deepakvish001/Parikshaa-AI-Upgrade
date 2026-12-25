SELECT COUNT(*) AS enrolled,
       COUNT(DISTINCT marks) AS appeared,
       COUNT(*) - COUNT(DISTINCT marks) AS absent
FROM exam_sheet;
