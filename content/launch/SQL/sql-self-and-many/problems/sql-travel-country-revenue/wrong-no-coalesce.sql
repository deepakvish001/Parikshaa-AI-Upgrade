SELECT v.country,
       COUNT(*) AS bookings,
       SUM(b.amount) AS revenue
FROM (
  SELECT DISTINCT s.package_id, c.country
  FROM package_stops s
  JOIN cities c ON c.city_id = s.city_id
) v
JOIN bookings b ON b.package_id = v.package_id
WHERE b.status = 'confirmed'
GROUP BY v.country
ORDER BY revenue DESC, v.country;
