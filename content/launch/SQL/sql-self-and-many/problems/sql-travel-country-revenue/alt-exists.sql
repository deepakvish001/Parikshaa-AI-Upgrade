WITH countries AS (SELECT DISTINCT country FROM cities)
SELECT k.country,
       COUNT(b.booking_id) AS bookings,
       COALESCE(SUM(b.amount), 0) AS revenue
FROM countries k
JOIN bookings b
  ON b.status = 'confirmed'
 AND EXISTS (
   SELECT 1
   FROM package_stops s
   JOIN cities c ON c.city_id = s.city_id
   WHERE s.package_id = b.package_id AND c.country = k.country
 )
GROUP BY k.country
ORDER BY revenue DESC, k.country;
