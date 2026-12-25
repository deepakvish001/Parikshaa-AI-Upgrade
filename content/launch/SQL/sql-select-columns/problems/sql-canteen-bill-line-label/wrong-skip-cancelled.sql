SELECT qty || ' x ' || item || ' = Rs ' || (qty * unit_price) AS bill_line
FROM bill_lines
WHERE qty > 0;
