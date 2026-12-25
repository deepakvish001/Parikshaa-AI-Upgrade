SELECT screen_no, show_id, starts_at, free_minutes FROM (
  SELECT *, CAST(ROUND((julianday(LEAD(starts_at) OVER (PARTITION BY screen_no, date(starts_at) ORDER BY starts_at, show_id))
                   - julianday(starts_at)) * 1440) AS INTEGER) - runtime_min AS free_minutes
  FROM shows
)
WHERE status = 'on'
ORDER BY screen_no, starts_at, show_id;
