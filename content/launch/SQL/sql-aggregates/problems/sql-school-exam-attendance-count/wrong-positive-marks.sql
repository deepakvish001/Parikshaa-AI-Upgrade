SELECT COUNT(*) AS enrolled,
       SUM(marks > 0) AS appeared,
       COUNT(*) - SUM(marks > 0) AS absent
FROM exam_sheet;
