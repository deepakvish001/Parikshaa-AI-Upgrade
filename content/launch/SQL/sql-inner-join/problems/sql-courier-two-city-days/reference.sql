SELECT r.rider_id,
       r.rider_name,
       date(t.attempted_at) AS work_day,
       COUNT(DISTINCT a.city) AS cities,
       COUNT(*) AS drops
FROM attempts AS t
JOIN addresses AS a ON a.address_id = t.address_id
JOIN riders AS r ON r.rider_id = t.rider_id
WHERE t.status = 'delivered'
GROUP BY r.rider_id, r.rider_name, date(t.attempted_at)
HAVING COUNT(DISTINCT a.city) >= 2
ORDER BY work_day, r.rider_id;
