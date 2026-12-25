SELECT roll_no,
       COUNT(CASE WHEN status = 'skipped' THEN 1 END) AS skipped,
       COUNT(CASE WHEN status = 'ate' THEN 1 END) AS eaten
FROM mess_log
WHERE meal_date >= '2026-11-01' AND meal_date < '2026-12-01'
GROUP BY roll_no
HAVING skipped >= 3 AND skipped >= eaten
ORDER BY skipped DESC, roll_no;
