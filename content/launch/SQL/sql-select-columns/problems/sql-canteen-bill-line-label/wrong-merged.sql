SELECT SUM(qty) || ' x ' || item || ' = Rs ' || SUM(qty * unit_price) AS bill_line
FROM bill_lines
GROUP BY item;
