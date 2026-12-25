SELECT a.city, a.hotel_id, a.price, a.rating
FROM hotels a
WHERE NOT EXISTS (
  SELECT 1 FROM hotels b
  WHERE b.city = a.city
    AND b.price <= a.price
    AND b.rating >= a.rating
    AND (b.price < a.price OR b.rating > a.rating))
ORDER BY a.city, a.price, a.hotel_id;
