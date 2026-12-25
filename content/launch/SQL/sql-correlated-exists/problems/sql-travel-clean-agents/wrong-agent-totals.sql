SELECT a.agent_id, a.name, COUNT(*) AS confirmed_bookings
FROM agents a
JOIN bookings b ON b.agent_id = a.agent_id AND b.status = 'confirmed'
GROUP BY a.agent_id, a.name
HAVING SUM(COALESCE((SELECT SUM(p.amount) FROM payments p
                     WHERE p.booking_id = b.booking_id AND p.cleared_on IS NOT NULL), 0))
       >= SUM(b.price)
ORDER BY a.agent_id;
