WITH RECURSIVE days(day, last_day) AS (
  SELECT MIN(show_date), MAX(show_date) FROM shows, festival
  WHERE show_date BETWEEN first_day AND last_day HAVING COUNT(*) > 0
  UNION ALL
  SELECT date(day, '+1 day'), last_day FROM days WHERE day < last_day
)
SELECT d.day, COUNT(s.show_id) AS shows_run, COALESCE(SUM(s.tickets), 0) AS tickets_sold
FROM days d
LEFT JOIN shows s ON s.show_date = d.day AND s.cancelled = 0
GROUP BY d.day
ORDER BY d.day;
