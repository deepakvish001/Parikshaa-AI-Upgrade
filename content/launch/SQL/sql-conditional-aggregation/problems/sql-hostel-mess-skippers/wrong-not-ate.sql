SELECT roll_no,
       SUM(CASE WHEN status = 'ate' THEN 0 ELSE 1 END) AS skipped,
       SUM(CASE WHEN status = 'ate' THEN 1 ELSE 0 END) AS eaten
FROM mess_log
WHERE meal_date BETWEEN '2026-11-01' AND '2026-11-30'
GROUP BY roll_no
HAVING skipped >= 3 AND skipped > eaten
ORDER BY skipped DESC, roll_no;
