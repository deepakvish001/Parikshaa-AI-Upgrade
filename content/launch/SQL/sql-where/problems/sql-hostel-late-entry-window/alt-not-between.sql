SELECT entry_id, student_name, entry_date, entry_time
FROM entries
WHERE entry_date >= '2026-11-01'
  AND entry_date < '2026-12-01'
  AND (entry_time >= '22:30' OR entry_time <= '04:00')
ORDER BY entry_date, entry_time, entry_id;
