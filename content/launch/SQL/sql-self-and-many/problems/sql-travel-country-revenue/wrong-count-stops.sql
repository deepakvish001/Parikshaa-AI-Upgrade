SELECT c.country,
       COUNT(*) AS bookings,
       COALESCE(SUM(b.amount), 0) AS revenue
FROM bookings b
JOIN package_stops s ON s.package_id = b.package_id
JOIN cities c ON c.city_id = s.city_id
WHERE b.status = 'confirmed'
GROUP BY c.country
ORDER BY revenue DESC, c.country;
