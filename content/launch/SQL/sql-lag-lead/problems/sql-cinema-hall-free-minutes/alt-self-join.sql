WITH live AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY screen_no, date(starts_at) ORDER BY starts_at, show_id) AS slot
  FROM shows
  WHERE status = 'on'
)
SELECT a.screen_no, a.show_id, a.starts_at,
       (CAST(strftime('%s', b.starts_at) AS INTEGER) - CAST(strftime('%s', a.starts_at) AS INTEGER)) / 60
         - a.runtime_min AS free_minutes
FROM live a
LEFT JOIN live b
  ON b.screen_no = a.screen_no AND date(b.starts_at) = date(a.starts_at) AND b.slot = a.slot + 1
ORDER BY a.screen_no, a.starts_at, a.show_id;
