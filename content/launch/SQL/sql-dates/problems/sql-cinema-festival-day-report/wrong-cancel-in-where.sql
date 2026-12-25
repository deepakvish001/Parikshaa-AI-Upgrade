WITH RECURSIVE days(day, last_day) AS (
  SELECT first_day, last_day FROM festival
  UNION ALL
  SELECT date(day, '+1 day'), last_day FROM days WHERE day < last_day
)
SELECT d.day, COUNT(s.show_id) AS shows_run, COALESCE(SUM(s.tickets), 0) AS tickets_sold
FROM days d
LEFT JOIN shows s ON s.show_date = d.day
WHERE s.cancelled = 0 OR s.show_id IS NULL
GROUP BY d.day
ORDER BY d.day;
