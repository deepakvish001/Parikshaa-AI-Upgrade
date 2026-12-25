SELECT entry_id, student_name, entry_date, entry_time
FROM entries
WHERE entry_date BETWEEN '2026-11-01' AND '2026-11-30'
  AND (entry_time BETWEEN '22:30' AND '23:59'
       OR entry_time BETWEEN '00:00' AND '04:00')
ORDER BY entry_date, entry_time, entry_id;
