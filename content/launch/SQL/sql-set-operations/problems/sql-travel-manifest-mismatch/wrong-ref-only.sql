SELECT DISTINCT 'agency_only' AS source, booking_ref, seat
FROM agency_list
WHERE booking_ref NOT IN (SELECT booking_ref FROM airline_list)
UNION ALL
SELECT DISTINCT 'airline_only', booking_ref, seat
FROM airline_list
WHERE booking_ref NOT IN (SELECT booking_ref FROM agency_list)
ORDER BY booking_ref, seat, source;
