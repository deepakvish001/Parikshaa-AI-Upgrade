SELECT a.city, a.hotel_id, a.price, a.rating
FROM hotels a
WHERE NOT EXISTS (
  SELECT 1
  FROM hotels b
  WHERE b.city = a.city
    AND b.price <= a.price
    AND COALESCE(b.rating, 0) >= COALESCE(a.rating, 0)
    AND (b.price < a.price OR COALESCE(b.rating, 0) > COALESCE(a.rating, 0))
)
ORDER BY a.city, a.price, a.hotel_id;
