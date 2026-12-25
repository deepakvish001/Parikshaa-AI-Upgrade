WITH drops AS (
  SELECT t.rider_id, date(t.attempted_at) AS work_day, a.city, COUNT(*) AS n
  FROM attempts AS t
  JOIN addresses AS a ON a.address_id = t.address_id
  WHERE t.status = 'delivered'
  GROUP BY t.rider_id, date(t.attempted_at), a.city
)
SELECT r.rider_id, r.rider_name, d.work_day, COUNT(*) AS cities, SUM(d.n) AS drops
FROM drops AS d
JOIN riders AS r ON r.rider_id = d.rider_id
GROUP BY r.rider_id, r.rider_name, d.work_day
HAVING COUNT(*) >= 2
ORDER BY d.work_day, r.rider_id;
