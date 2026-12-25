SELECT roll_no, student_name, SUM(entry_time > '22:00') AS late_entries
FROM gate_entries
GROUP BY roll_no, student_name
HAVING SUM(entry_time > '22:00') >= 3
ORDER BY late_entries DESC, roll_no;
