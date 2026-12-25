SELECT roll_no, student_name, status
FROM attendance
WHERE att_date = '2026-11-16'
  AND COALESCE(status, '') <> 'A'
ORDER BY roll_no;
