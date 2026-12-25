SELECT a.agent_id, a.name,
       (SELECT COUNT(*) FROM bookings c
        WHERE c.agent_id = a.agent_id AND c.status = 'confirmed') AS confirmed_bookings
FROM agents a
WHERE EXISTS (
        SELECT 1 FROM bookings b
        WHERE b.agent_id = a.agent_id AND b.status = 'confirmed')
  AND NOT EXISTS (
        SELECT 1 FROM bookings b
        WHERE b.agent_id = a.agent_id AND b.status = 'confirmed'
          AND b.price > COALESCE((SELECT SUM(p.amount) FROM payments p
                                  WHERE p.booking_id = b.booking_id
                                    AND p.cleared_on IS NOT NULL), 0))
ORDER BY a.agent_id;
