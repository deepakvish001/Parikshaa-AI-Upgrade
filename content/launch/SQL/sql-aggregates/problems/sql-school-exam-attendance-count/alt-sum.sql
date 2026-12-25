SELECT COUNT(roll_no) AS enrolled,
       COUNT(marks) AS appeared,
       COALESCE(SUM(marks IS NULL), 0) AS absent
FROM exam_sheet;
