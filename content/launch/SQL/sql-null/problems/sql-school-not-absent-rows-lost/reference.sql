SELECT roll_no, student_name, status
FROM attendance
WHERE att_date = '2026-11-16'
  AND (status <> 'A' OR status IS NULL)
ORDER BY roll_no;
