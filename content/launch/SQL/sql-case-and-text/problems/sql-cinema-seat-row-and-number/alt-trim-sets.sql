SELECT ticket_id,
       rtrim(seat_code, '-0123456789') AS row_label,
       CAST(ltrim(seat_code, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ-') AS INTEGER) AS seat_no
FROM tickets
WHERE seat_code IS NOT NULL
ORDER BY row_label, seat_no, ticket_id;
