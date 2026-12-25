SELECT c.country,
       COUNT(DISTINCT b.booking_id) AS bookings,
       COALESCE(SUM(DISTINCT b.amount), 0) AS revenue
FROM bookings b
JOIN package_stops s ON s.package_id = b.package_id
JOIN cities c ON c.city_id = s.city_id
WHERE b.status = 'confirmed'
GROUP BY c.country
ORDER BY revenue DESC, c.country;
