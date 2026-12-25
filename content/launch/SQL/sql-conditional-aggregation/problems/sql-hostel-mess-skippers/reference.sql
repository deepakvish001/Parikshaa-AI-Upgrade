SELECT roll_no,
       SUM(CASE WHEN status = 'skipped' THEN 1 ELSE 0 END) AS skipped,
       SUM(CASE WHEN status = 'ate' THEN 1 ELSE 0 END) AS eaten
FROM mess_log
WHERE meal_date BETWEEN '2026-11-01' AND '2026-11-30'
GROUP BY roll_no
HAVING SUM(CASE WHEN status = 'skipped' THEN 1 ELSE 0 END) >= 3
   AND SUM(CASE WHEN status = 'skipped' THEN 1 ELSE 0 END)
     > SUM(CASE WHEN status = 'ate' THEN 1 ELSE 0 END)
ORDER BY skipped DESC, roll_no;
