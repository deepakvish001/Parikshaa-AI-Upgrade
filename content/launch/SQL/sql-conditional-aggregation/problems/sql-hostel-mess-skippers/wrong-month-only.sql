SELECT roll_no,
       COUNT(CASE WHEN status = 'skipped' THEN 1 END) AS skipped,
       COUNT(CASE WHEN status = 'ate' THEN 1 END) AS eaten
FROM mess_log
WHERE strftime('%m', meal_date) = '11'
GROUP BY roll_no
HAVING skipped >= 3 AND skipped > eaten
ORDER BY skipped DESC, roll_no;
