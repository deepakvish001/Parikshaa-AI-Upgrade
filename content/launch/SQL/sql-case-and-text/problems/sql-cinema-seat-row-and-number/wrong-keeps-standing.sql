SELECT ticket_id, substr(seat_code, 1, instr(seat_code, '-') - 1) AS row_label,
  CAST(substr(seat_code, instr(seat_code, '-') + 1) AS INTEGER) AS seat_no
FROM tickets
ORDER BY row_label, seat_no, ticket_id;
