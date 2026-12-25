SELECT roll_no, student_name, COUNT(*) AS late_entries
FROM gate_entries
WHERE entry_time >= '22:00'
GROUP BY roll_no, student_name
HAVING COUNT(*) >= 3
ORDER BY late_entries DESC, roll_no;
