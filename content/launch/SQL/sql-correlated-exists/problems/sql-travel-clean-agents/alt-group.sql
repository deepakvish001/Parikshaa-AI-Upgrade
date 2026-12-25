WITH collected AS (
  SELECT b.booking_id, b.agent_id, b.price,
         COALESCE(SUM(p.amount), 0) AS got
  FROM bookings b
  LEFT JOIN payments p
    ON p.booking_id = b.booking_id AND p.cleared_on IS NOT NULL
  WHERE b.status = 'confirmed'
  GROUP BY b.booking_id, b.agent_id, b.price
)
SELECT a.agent_id, a.name, COUNT(*) AS confirmed_bookings
FROM agents a
JOIN collected c ON c.agent_id = a.agent_id
GROUP BY a.agent_id, a.name
HAVING SUM(c.got < c.price) = 0
ORDER BY a.agent_id;
