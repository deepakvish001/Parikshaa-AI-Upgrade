SELECT DISTINCT 'agency_only' AS source, booking_ref, seat
FROM agency_list a
WHERE NOT EXISTS (SELECT 1 FROM airline_list b
                  WHERE b.booking_ref = a.booking_ref AND b.seat = a.seat)
UNION ALL
SELECT DISTINCT 'airline_only', booking_ref, seat
FROM airline_list b
WHERE NOT EXISTS (SELECT 1 FROM agency_list a
                  WHERE a.booking_ref = b.booking_ref AND a.seat = b.seat)
ORDER BY booking_ref, seat, source;
